# Security Architecture — Kalaa.png

## 1. Enquiry Delivery & Protections
- Public enquiry form validates inputs client-side with shared Zod schemas (`src/lib/validation/enquiries.ts`) and submits over HTTPS via FormSubmit (`https://formsubmit.co/ajax/kalaa.png@gmail.com`) with honeypot (`website_url` / `_honey`) protection — requiring zero server-side email environment variables on Vercel.
- Optional `/api/enquiries` route retains strict Zod schema validation, hidden honeypot (`website_url`), sliding-window IP rate limiting using HMAC-SHA256 hashed IPs (`RATE_LIMIT_SALT`), 10-minute duplicate submission prevention, and TLS SMTP delivery (`mx.polpomail.com:465`).

## 2. Secret Management & HTTP Headers
- Optional server-only credentials (`SMTP_PASSWORD`, `RATE_LIMIT_SALT`) are never prefixed with `NEXT_PUBLIC_`.
- `.env.local` is excluded from Git via `.gitignore`.
- `next.config.ts` applies `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy` (`connect-src 'self' https://formsubmit.co`).
