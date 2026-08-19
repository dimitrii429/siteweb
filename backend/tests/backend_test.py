"""Backend tests for NXR Studio API — auth, quote anti-spam, quote admin endpoints.

Modules covered:
  - Root / health
  - Auth (POST /api/auth/login, GET /api/auth/me, POST /api/auth/logout, brute force)
  - Quote public (POST /api/quote + anti-spam honeypot / elapsed / rate limit)
  - Quote admin (GET /api/quote protected, PATCH /api/quote/{id})
"""
import os
import re
from pathlib import Path

import pytest
import requests
from dotenv import dotenv_values
from pymongo import MongoClient

frontend_env = dotenv_values("/app/frontend/.env")
base_url = os.environ.get("REACT_APP_BACKEND_URL") or frontend_env.get("REACT_APP_BACKEND_URL")
if not base_url:
    raise RuntimeError("REACT_APP_BACKEND_URL missing")
BASE_URL = base_url.rstrip("/")

backend_env = dotenv_values("/app/backend/.env")
MONGO_URL = os.environ.get("MONGO_URL") or backend_env.get("MONGO_URL")
DB_NAME = os.environ.get("DB_NAME") or backend_env.get("DB_NAME")


def _creds():
    p = Path("/app/memory/test_credentials.md")
    if not p.exists():
        pytest.skip("missing test_credentials.md")
    c = p.read_text(encoding="utf-8")
    e = re.search(r"(?im)^\s*[-*]?\s*Email\s*:\s*`?([^`\s]+)", c)
    pw = re.search(r"(?im)^\s*[-*]?\s*(?:Mot de passe|Password)\s*:\s*`?([^`\s]+)", c)
    if not e or not pw:
        pytest.skip("credentials not parseable")
    return {"email": e.group(1), "password": pw.group(1)}


@pytest.fixture(scope="module")
def credentials():
    return _creds()


@pytest.fixture(scope="module")
def mongo():
    cl = MongoClient(MONGO_URL)
    yield cl[DB_NAME]
    cl.close()


@pytest.fixture(scope="module")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def token(api, credentials, mongo):
    mongo.login_attempts.delete_many({})
    r = api.post(f"{BASE_URL}/api/auth/login", json=credentials)
    if r.status_code != 200:
        pytest.fail(f"login failed {r.status_code}: {r.text[:300]}")
    tk = r.json().get("token")
    assert tk
    return tk


@pytest.fixture(scope="module")
def admin(api, token):
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json", "Authorization": f"Bearer {token}"})
    return s


def _payload(tag, **kw):
    p = {
        "nom": f"TEST_{tag}", "prenom": "QA", "entreprise": "TEST_Corp",
        "email": f"test_{tag}@example.com", "telephone": "0788698912",
        "typeActivite": "SaaS", "typeProjet": "Site vitrine", "budget": "5-10k",
        "message": f"TEST_message {tag}", "elapsed": 10,
    }
    p.update(kw)
    return p


# ---------------------------------------------------------------- root
class TestRoot:
    def test_root(self, api):
        r = api.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        assert "NXR" in r.json().get("message", "")


# ---------------------------------------------------------------- auth
class TestAuth:
    def test_login_success_and_cookie(self, api, credentials, mongo):
        mongo.login_attempts.delete_many({})
        r = api.post(f"{BASE_URL}/api/auth/login", json=credentials)
        assert r.status_code == 200, r.text
        d = r.json()
        assert isinstance(d["token"], str) and len(d["token"]) > 20
        assert d["email"] == credentials["email"].lower()
        cookie_header = r.headers.get("set-cookie", "")
        assert "access_token" in cookie_header
        assert "HttpOnly" in cookie_header
        assert "Secure" in cookie_header

    def test_login_invalid_password(self, api, credentials, mongo):
        mongo.login_attempts.delete_many({})
        r = api.post(f"{BASE_URL}/api/auth/login",
                     json={"email": credentials["email"], "password": "wrong-pass-123"})
        assert r.status_code == 401
        assert "detail" in r.json()
        mongo.login_attempts.delete_many({})

    def test_bcrypt_hash_format(self, mongo, credentials):
        u = mongo.users.find_one({"email": credentials["email"].lower()})
        assert u is not None, "admin user not seeded"
        assert u["password_hash"].startswith("$2b$"), u["password_hash"][:7]

    def test_me_requires_auth(self, api):
        r = requests.get(f"{BASE_URL}/api/auth/me")
        assert r.status_code == 401

    def test_me_with_token(self, admin, credentials):
        r = admin.get(f"{BASE_URL}/api/auth/me")
        assert r.status_code == 200
        d = r.json()
        assert d["email"] == credentials["email"].lower()
        assert "_id" not in d
        assert "password_hash" not in d

    def test_brute_force_lockout(self, credentials, mongo):
        mongo.login_attempts.delete_many({})
        s = requests.Session()
        codes = []
        for _ in range(5):
            codes.append(s.post(f"{BASE_URL}/api/auth/login",
                                json={"email": credentials["email"], "password": "bad-pw"}).status_code)
        assert codes == [401] * 5, codes
        r = s.post(f"{BASE_URL}/api/auth/login", json=credentials)
        assert r.status_code == 429, f"expected lockout, got {r.status_code}"
        mongo.login_attempts.delete_many({})

    def test_logout(self, admin):
        r = admin.post(f"{BASE_URL}/api/auth/logout")
        assert r.status_code == 200
        assert r.json() == {"ok": True}

    def test_cors_credentials(self, api):
        # Simple (non-preflight) request: the edge proxy answers OPTIONS itself,
        # so we assert on the app-generated CORS headers of a real request.
        r = requests.get(f"{BASE_URL}/api/", headers={"Origin": BASE_URL})
        assert r.status_code == 200
        assert r.headers.get("access-control-allow-credentials") == "true", dict(r.headers)
        assert r.headers.get("access-control-allow-origin") in (BASE_URL, "*")


# ------------------------------------------------- quote protected endpoints
class TestQuoteAuthGuards:
    def test_get_quote_unauthenticated(self):
        r = requests.get(f"{BASE_URL}/api/quote")
        assert r.status_code == 401

    def test_patch_quote_unauthenticated(self):
        r = requests.patch(f"{BASE_URL}/api/quote/does-not-exist", json={"traite": True})
        assert r.status_code == 401

    def test_patch_unknown_id_authenticated(self, admin, token):
        admin.headers.update({"Authorization": f"Bearer {token}"})
        r = admin.patch(f"{BASE_URL}/api/quote/nonexistent-id-xyz", json={"traite": True})
        assert r.status_code == 404, r.text


# ------------------------------------------------- quote creation + anti-spam
class TestQuoteFlow:
    """Sequential: honeypot, elapsed, valid create+persist+patch, rate limit."""

    def test_honeypot_not_stored(self, api, admin, mongo):
        mongo.quote_rate.delete_many({})
        p = _payload("honeypot", website="http://spam.example")
        r = api.post(f"{BASE_URL}/api/quote", json=p)
        assert r.status_code == 200, r.text
        qid = r.json()["id"]
        lst = admin.get(f"{BASE_URL}/api/quote").json()
        assert qid not in [q["id"] for q in lst], "honeypot spam was stored"

    def test_elapsed_too_fast_not_stored(self, api, admin, mongo):
        mongo.quote_rate.delete_many({})
        r = api.post(f"{BASE_URL}/api/quote", json=_payload("fast", elapsed=1))
        assert r.status_code == 200, r.text
        qid = r.json()["id"]
        lst = admin.get(f"{BASE_URL}/api/quote").json()
        assert qid not in [q["id"] for q in lst], "fast submission was stored"

    def test_invalid_email_422(self, api):
        r = api.post(f"{BASE_URL}/api/quote", json=_payload("bademail", email="not-an-email"))
        assert r.status_code == 422

    def test_missing_required_422(self, api):
        r = api.post(f"{BASE_URL}/api/quote", json={"nom": "x"})
        assert r.status_code == 422

    def test_create_persist_and_toggle_traite(self, api, admin, mongo):
        mongo.quote_rate.delete_many({})
        p = _payload("valid")
        r = api.post(f"{BASE_URL}/api/quote", json=p)
        assert r.status_code == 200, r.text
        d = r.json()
        qid = d["id"]
        assert d["nom"] == p["nom"] and d["email"] == p["email"]
        assert d["traite"] is False

        lst = admin.get(f"{BASE_URL}/api/quote").json()
        found = [q for q in lst if q["id"] == qid]
        assert found, "quote not persisted"
        assert found[0]["message"] == p["message"]
        assert found[0]["traite"] is False

        # PATCH -> traite true, verify persistence
        pr = admin.patch(f"{BASE_URL}/api/quote/{qid}", json={"traite": True})
        assert pr.status_code == 200, pr.text
        assert pr.json()["ok"] is True
        lst = admin.get(f"{BASE_URL}/api/quote").json()
        assert [q for q in lst if q["id"] == qid][0]["traite"] is True

        # PATCH back -> false
        pr = admin.patch(f"{BASE_URL}/api/quote/{qid}", json={"traite": False})
        assert pr.status_code == 200
        lst = admin.get(f"{BASE_URL}/api/quote").json()
        assert [q for q in lst if q["id"] == qid][0]["traite"] is False

        mongo.quote_requests.delete_many({"id": qid})

    def test_rate_limit_429(self, api, mongo):
        mongo.quote_rate.delete_many({})
        codes = []
        ids = []
        for i in range(4):
            r = api.post(f"{BASE_URL}/api/quote", json=_payload(f"rate{i}"))
            codes.append(r.status_code)
            if r.status_code == 200:
                ids.append(r.json()["id"])
        rate_docs = list(mongo.quote_rate.find({}, {"_id": 0}))
        assert codes[:3] == [200, 200, 200], codes
        assert codes[3] == 429, f"expected 429 on 4th request, got {codes}, rate_docs={rate_docs}"
        mongo.quote_requests.delete_many({"id": {"$in": ids}})
        mongo.quote_rate.delete_many({})


@pytest.fixture(scope="module", autouse=True)
def cleanup(mongo):
    yield
    # NOTE: do not clear quote_rate here — with -n 2 the teardown of one worker
    # would wipe the rate-limit counters while the other worker is asserting on them.
    mongo.quote_requests.delete_many({"nom": {"$regex": "^TEST_"}})
    mongo.login_attempts.delete_many({})
