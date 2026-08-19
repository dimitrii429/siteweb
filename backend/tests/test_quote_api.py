"""Backend tests for NXR Studio API (POST/GET /api/quote)."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    # Fallback: read from frontend/.env
    from pathlib import Path
    envp = Path("/app/frontend/.env")
    for line in envp.read_text().splitlines():
        if line.startswith("REACT_APP_BACKEND_URL="):
            BASE_URL = line.split("=", 1)[1].strip().rstrip("/")


@pytest.fixture(scope="module")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


def test_root(api):
    r = api.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    assert "NXR" in r.json().get("message", "")


def test_create_quote_valid(api):
    payload = {
        "nom": "TEST_Durand",
        "prenom": "Jean",
        "entreprise": "TEST_Corp",
        "email": "test_jean@example.com",
        "telephone": "+33123456789",
        "typeActivite": "SaaS",
        "typeProjet": "Site vitrine",
        "budget": "5-10k",
        "message": "TEST_message body for automated test.",
    }
    r = api.post(f"{BASE_URL}/api/quote", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
    assert "created_at" in data
    assert data["email"] == payload["email"]
    assert data["nom"] == payload["nom"]
    assert data["message"] == payload["message"]

    # Persistence check via GET
    lr = api.get(f"{BASE_URL}/api/quote")
    assert lr.status_code == 200
    lst = lr.json()
    assert isinstance(lst, list)
    ids = [q.get("id") for q in lst]
    assert data["id"] in ids


def test_create_quote_minimal_required(api):
    payload = {
        "nom": "TEST_Solo",
        "prenom": "Ana",
        "email": "test_ana@example.com",
        "message": "TEST minimal fields",
    }
    r = api.post(f"{BASE_URL}/api/quote", json=payload)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["entreprise"] == "" or data["entreprise"] is None or data["entreprise"] == ""


def test_missing_email_returns_422(api):
    payload = {"nom": "X", "prenom": "Y", "message": "hi"}
    r = api.post(f"{BASE_URL}/api/quote", json=payload)
    assert r.status_code == 422


def test_missing_message_returns_422(api):
    payload = {"nom": "X", "prenom": "Y", "email": "a@b.com"}
    r = api.post(f"{BASE_URL}/api/quote", json=payload)
    assert r.status_code == 422


def test_invalid_email_returns_422(api):
    payload = {"nom": "X", "prenom": "Y", "email": "not-an-email", "message": "hi"}
    r = api.post(f"{BASE_URL}/api/quote", json=payload)
    assert r.status_code == 422


def test_list_quotes_sorted_desc(api):
    r = api.get(f"{BASE_URL}/api/quote")
    assert r.status_code == 200
    lst = r.json()
    assert isinstance(lst, list)
    if len(lst) >= 2:
        assert lst[0]["created_at"] >= lst[1]["created_at"]
