# NXR Studio — PRD

## Original problem statement
Build the official premium showcase website for "NXR Studio", a French web agency
that creates modern showcase sites (sites vitrines) for small businesses, shops,
artisans and independents. Positioning: "Web • Design • Performance". Slogan:
"Des sites qui donnent envie de devenir client." Must look like a real premium
French agency — dark theme, electric blue accents, elegant motion, no fake social proof.

## Architecture
- Frontend: React 19 (CRA/craco), Tailwind, framer-motion (reveals/parallax), lenis
  (smooth scroll), react-fast-marquee, shadcn/ui accordion, sonner toasts.
- Backend: FastAPI + MongoDB (motor). Contact/quote submissions stored in
  `quote_requests` collection + email notification via Emergent-managed Resend.
- All backend routes prefixed `/api`. Frontend uses `REACT_APP_BACKEND_URL`.

## User personas
- Small business owners / artisans / independents looking for a professional site.

## Core requirements (static)
- Strict palette (#050505, #0D0D0F, #171A20, #8B8895, #FFFFFF, #2563FF, #1D4ED8);
  blue only for accents.
- Fonts: Montserrat (headings) + Poppins (body).
- Sections: Header, Hero (laptop+mobile mockup, masked title reveal, parallax),
  Stats band, Services (5 cards), Why-us (numbered manifesto), Réalisations
  (3 PROJET DÉMO), brand marquee, Process (4 steps), Pricing (3 tiers), FAQ,
  Contact form, Footer.
- No invented clients/testimonials/reviews/stats. Demo projects labeled PROJET DÉMO.
- Editable contact/social variables in `/app/frontend/src/config.js`.
- SEO: title, meta description, OG tags, favicon, alt tags.

## Implemented (2026-06)
- Full single-page site with all 14+ sections, AI-generated demo mockups.
- Lenis smooth scroll + framer-motion reveals + hero parallax + marquee.
- Working quote form -> `POST /api/quote` (DB + email to OWNER_EMAIL).
- Mobile fullscreen nav, shrinking header, responsive layout.
- Logo: text logo confirmed by user (image PNG declined).
- React Router: `/`, `/politique-confidentialite`, `/mentions-legales`, `/admin`.
- Legal pages: cookies/privacy policy (full content, no cookie banner needed) +
  mentions légales template with [À COMPLÉTER] placeholders (user has no SIRET yet).
- Admin space `/admin`: JWT login (creds in test_credentials.md), lists all quote
  requests, logout, refresh. `GET /api/quote` now protected.
- Anti-spam on quote form: honeypot field `website`, min fill time 3s (silent
  success), rate limit 3/10min/IP (429), brute force lockout on admin login.

## Backlog / remaining
- P1: Owner to fill real coordinates in config.js + real OWNER_EMAIL (user did not
  provide them yet — variables stay empty).
- P2: Fill [À COMPLÉTER] placeholders in Mentions légales once business registered.
