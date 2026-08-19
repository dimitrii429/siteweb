from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import re
import ipaddress
import logging
import httpx
import jwt
import bcrypt
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlparse
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Email (Emergent managed Resend integration)
# ---------------------------------------------------------------------------
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
EMAIL_REPLY_TO = os.environ.get("EMAIL_REPLY_TO")
OWNER_EMAIL = os.environ["OWNER_EMAIL"]

_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan()
    scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str, reply_to: Optional[str] = None) -> Optional[str]:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if reply_to or EMAIL_REPLY_TO:
        payload["contact_email"] = reply_to or EMAIL_REPLY_TO
    try:
        async with httpx.AsyncClient(timeout=30) as client_http:
            resp = await client_http.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=payload,
            )
        resp.raise_for_status()
        return resp.json().get("id")
    except httpx.HTTPStatusError as e:
        logger.error(f"Email send failed: {e.response.status_code} {e.response.text}")
        return None
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        return None


# ---------------------------------------------------------------------------
# Models
# ---------------------------------------------------------------------------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class QuoteFields(BaseModel):
    nom: str
    prenom: str
    entreprise: Optional[str] = ""
    email: EmailStr
    telephone: Optional[str] = ""
    typeActivite: Optional[str] = ""
    typeProjet: Optional[str] = ""
    budget: Optional[str] = ""
    message: str


class QuoteRequestCreate(QuoteFields):
    website: Optional[str] = ""
    elapsed: Optional[float] = None


class QuoteRequest(QuoteFields):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    traite: bool = False
    email_envoye: bool = True


class QuoteStatusUpdate(BaseModel):
    traite: bool


class LoginInput(BaseModel):
    email: EmailStr
    password: str


# ---------------------------------------------------------------------------
# Auth (admin only)
# ---------------------------------------------------------------------------
JWT_SECRET = os.environ["JWT_SECRET"]
JWT_ALGORITHM = "HS256"
from datetime import timedelta


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))


def create_access_token(user_id: str, email: str) -> str:
    payload = {"sub": user_id, "email": email,
               "exp": datetime.now(timezone.utc) + timedelta(hours=12), "type": "access"}
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


async def get_current_admin(request: Request) -> dict:
    token = request.cookies.get("access_token")
    if not token:
        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Non authentifié")
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Token invalide")
        user = await db.users.find_one({"id": payload["sub"]}, {"_id": 0, "password_hash": 0})
        if not user:
            raise HTTPException(status_code=401, detail="Utilisateur introuvable")
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Session expirée")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Token invalide")


def _client_ip(request: Request) -> str:
    fwd = request.headers.get("x-forwarded-for", "")
    if fwd:
        return fwd.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


@api_router.post("/auth/login")
async def login(input: LoginInput, request: Request, response: Response):
    ip = _client_ip(request)
    attempt = await db.login_attempts.find_one({"identifier": ip})
    now = datetime.now(timezone.utc)
    if attempt and attempt.get("locked_until") and datetime.fromisoformat(attempt["locked_until"]) > now:
        raise HTTPException(status_code=429, detail="Trop de tentatives. Réessayez dans 15 minutes.")
    email = input.email.lower()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(input.password, user["password_hash"]):
        fails = (attempt.get("fails", 0) if attempt else 0) + 1
        update = {"$set": {"identifier": ip, "fails": fails, "updated_at": now.isoformat()}}
        if fails >= 5:
            update["$set"]["locked_until"] = (now + timedelta(minutes=15)).isoformat()
            update["$set"]["fails"] = 0
        await db.login_attempts.update_one({"identifier": ip}, update, upsert=True)
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect")
    await db.login_attempts.delete_one({"identifier": ip})
    token = create_access_token(user["id"], user["email"])
    response.set_cookie(key="access_token", value=token, httponly=True, secure=True,
                        samesite="lax", max_age=43200, path="/")
    return {"token": token, "email": user["email"], "name": user.get("name", "Admin")}


@api_router.get("/auth/me")
async def me(user: dict = Depends(get_current_admin)):
    return user


@api_router.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    return {"ok": True}


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------
@api_router.get("/")
async def root():
    return {"message": "NXR Studio API"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


def _quote_email_html(q: QuoteRequest) -> str:
    def row(label, value):
        if not value:
            return ""
        return (f'<tr><td style="padding:6px 12px;color:#8B8895;font-size:13px;">{escape(label)}</td>'
                f'<td style="padding:6px 12px;color:#ffffff;font-size:14px;font-weight:600;">{escape(str(value))}</td></tr>')
    rows = "".join([
        row("Nom", f"{q.prenom} {q.nom}"),
        row("Entreprise", q.entreprise),
        row("Email", q.email),
        row("Téléphone", q.telephone),
        row("Type d'activité", q.typeActivite),
        row("Type de projet", q.typeProjet),
        row("Budget", q.budget),
    ])
    return (
        f'<table role="presentation" width="100%" style="background:#050505;padding:24px;'
        f'font-family:Arial,Helvetica,sans-serif;"><tr><td>'
        f'<p style="color:#2563FF;font-size:12px;letter-spacing:2px;margin:0 0 4px;">NXR STUDIO — NOUVELLE DEMANDE DE DEVIS</p>'
        f'<h2 style="color:#ffffff;margin:0 0 16px;">Demande de {escape(q.prenom)} {escape(q.nom)}</h2>'
        f'<table role="presentation" width="100%" style="background:#0D0D0F;border-radius:12px;">{rows}</table>'
        f'<p style="color:#8B8895;font-size:13px;margin:16px 0 4px;">Message</p>'
        f'<p style="color:#ffffff;font-size:14px;line-height:1.6;background:#0D0D0F;padding:12px 16px;border-radius:12px;">{escape(q.message)}</p>'
        f'<p style="font-size:12px;color:#8B8895;margin-top:24px;">Envoyé automatiquement par le site NXR Studio. '
        f'Nous ne demandons jamais de mot de passe ni de coordonnées bancaires par email.</p>'
        f'</td></tr></table>'
    )


def _confirmation_email_html(q: QuoteRequest) -> str:
    return (
        f'<table role="presentation" width="100%" style="background:#050505;padding:24px;'
        f'font-family:Arial,Helvetica,sans-serif;"><tr><td>'
        f'<p style="color:#2563FF;font-size:12px;letter-spacing:2px;margin:0 0 4px;">NXR STUDIO</p>'
        f'<h2 style="color:#ffffff;margin:0 0 16px;">Votre demande a bien été reçue ✔</h2>'
        f'<p style="color:#ffffff;font-size:14px;line-height:1.7;">Bonjour {escape(q.prenom)},</p>'
        f'<p style="color:#ffffff;font-size:14px;line-height:1.7;">Merci pour votre confiance. '
        f'Votre projet a bien été pris en compte par NXR Studio. '
        f'Nous étudions votre demande et nous vous recontacterons prochainement pour en discuter ensemble.</p>'
        f'<table role="presentation" width="100%" style="background:#0D0D0F;border-radius:12px;margin:16px 0;">'
        f'<tr><td style="padding:12px 16px;color:#8B8895;font-size:13px;">Récapitulatif de votre message</td></tr>'
        f'<tr><td style="padding:0 16px 12px;color:#ffffff;font-size:14px;line-height:1.6;">{escape(q.message)}</td></tr>'
        f'</table>'
        f'<p style="color:#ffffff;font-size:14px;line-height:1.7;">À très bientôt,<br/>'
        f'<strong>NXR Studio</strong><br/>'
        f'<span style="color:#8B8895;font-size:13px;">Web • Design • Performance</span></p>'
        f'<p style="font-size:12px;color:#8B8895;margin-top:24px;">Email automatique de confirmation. '
        f'Nous ne demandons jamais de mot de passe ni de coordonnées bancaires par email.</p>'
        f'</td></tr></table>'
    )


@api_router.post("/quote", response_model=QuoteRequest)
async def create_quote(input: QuoteRequestCreate, request: Request):
    quote = QuoteRequest(**input.model_dump(exclude={"website", "elapsed"}))
    # Anti-spam : honeypot + temps de remplissage minimum → succès silencieux
    if (input.website or "").strip() or input.elapsed is None or input.elapsed < 3:
        logger.warning(f"Spam bloqué (honeypot/temps) ip={_client_ip(request)}")
        return quote
    # Anti-spam : limite de fréquence par IP (3 demandes / 10 min)
    ip = _client_ip(request)
    window_start = datetime.now(timezone.utc) - timedelta(minutes=10)
    recent = await db.quote_rate.count_documents({"ip": ip, "ts": {"$gte": window_start}})
    if recent >= 3:
        raise HTTPException(status_code=429, detail="Trop de demandes envoyées. Réessayez dans quelques minutes.")
    await db.quote_rate.insert_one({"ip": ip, "ts": datetime.now(timezone.utc)})
    subject = f"Nouvelle demande de devis — {quote.prenom} {quote.nom}"
    email_id = await send_email(to=OWNER_EMAIL, subject=subject, html=_quote_email_html(quote),
                                reply_to=str(quote.email))
    quote.email_envoye = email_id is not None
    await send_email(to=str(quote.email),
                     subject="Votre demande a bien été reçue — NXR Studio",
                     html=_confirmation_email_html(quote), reply_to=OWNER_EMAIL)
    await db.quote_requests.insert_one(quote.model_dump())
    return quote


@api_router.get("/quote", response_model=List[QuoteRequest])
async def list_quotes(user: dict = Depends(get_current_admin)):
    quotes = await db.quote_requests.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return quotes


@api_router.patch("/quote/{quote_id}")
async def update_quote_status(quote_id: str, input: QuoteStatusUpdate,
                              user: dict = Depends(get_current_admin)):
    res = await db.quote_requests.update_one({"id": quote_id}, {"$set": {"traite": input.traite}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Demande introuvable")
    return {"ok": True, "traite": input.traite}


app.include_router(api_router)

_cors_origins = os.environ.get('CORS_ORIGINS', '*').split(',')
app.add_middleware(
    CORSMiddleware,
    allow_credentials=_cors_origins != ['*'],
    allow_origins=_cors_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO,
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')


@app.on_event("startup")
async def seed_and_index():
    admin_email = os.environ["ADMIN_EMAIL"].lower()
    admin_password = os.environ["ADMIN_PASSWORD"]
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        await db.users.insert_one({
            "id": str(uuid.uuid4()), "email": admin_email,
            "password_hash": hash_password(admin_password),
            "name": "Admin", "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one({"email": admin_email},
                                  {"$set": {"password_hash": hash_password(admin_password)}})
    await db.users.create_index("email", unique=True)
    await db.login_attempts.create_index("identifier")
    await db.quote_rate.create_index("ts", expireAfterSeconds=3600)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
