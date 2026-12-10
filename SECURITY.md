# Security Architecture — Kalaa.png

## 1. Enquiry Delivery & Protections
- Public enquiry form validates inputs client-side with shared Zod schemas (`src/lib/validation/enquiries.ts`), blocks honeypot (`website_url`) submissions, and submits over HTTPS via Web3Forms (`https://api.web3forms.com/submit`) with `botcheck: false` — requiring zero server-side email credentials or unused `/api/*` endpoints on Vercel.
- No database, admin interface, user accounts, tracking scripts, or authentication cookies exist in the application.

## 2. Privacy & HTTP Security Headers
- `.env.local` is excluded from Git via `.gitignore` and never exposed to client bundles.
- Public UI and JSON-LD metadata expose only general studio locality (`Peravoor, Kannur, Kerala — 670673`) and studio business contact (`vishnu@kalaa.systems`) without publishing residential street details or personal Gmail addresses.
- `next.config.ts` applies `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy` (`script-src 'self' 'unsafe-inline'` in production, `connect-src 'self' https://api.web3forms.com`, `frame-ancestors 'none'`).
