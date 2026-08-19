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

## Implemented (2026-06) — v2 multi-pages
- Multi-page structure: `/` (condensed home: hero, stats, services/portfolio/about
  previews with "En savoir plus" links), `/services` (services+process+pricing+FAQ),
  `/realisations`, `/a-propos`, `/contact` (form+FAQ), plus legal pages, `/admin`, 404.
- Real coordinates active: email mxr.info033@gmail.com + phone 07 88 69 89 12 in
  config.js, shown in footer and contact page. Socials still empty.
- OWNER_EMAIL notifications now go to mxr.info033@gmail.com.
- Admin: "Marquer comme traité" toggle (PATCH /api/quote/{id}), NOUVEAU/TRAITÉ badges,
  new-count, email-failure warning badge (email_envoye flag stored per quote).
- Anti-spam hardened: missing `elapsed` now treated as spam; honeypot; 3/10min/IP.
- CORS: credentials disabled when CORS_ORIGINS='*' (same-origin app, Bearer auth).
- Prices: dedicated `/tarifs` page (299€/499€/sur devis) in header+footer nav;
  Pricing removed from /services to avoid duplication.
- Client confirmation email sent automatically on quote submission (project bien
  pris en compte, recontact prochainement), reply-to = owner email.
- Testing: iteration_2 — backend 18/18 pytest, frontend all flows pass.

## Backlog / remaining
- P2: Socials (Instagram/TikTok/LinkedIn) still empty in config.js.
- P2: Fill [À COMPLÉTER] placeholders in Mentions légales once business registered.
- Note: Emergent email integration hit a 429 rate limit during heavy testing; quotes
  are always stored, admin shows a warning if the email failed.
