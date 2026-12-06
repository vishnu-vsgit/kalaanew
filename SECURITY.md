# Security Architecture — Kalaa.png

## 1. Enquiry Endpoint Protections (`/api/enquiries`)
- Strict Zod schema validation (field lengths, email format, phone digit checks, confirmed service/programme whitelists).
- Hidden honeypot field (`website_url`).
- Sliding-window IP rate limiting using HMAC-SHA256 hashed IPs (`RATE_LIMIT_SALT`).
- In-memory 10-minute duplicate submission prevention via payload SHA-256 fingerprinting.
- Server-only authenticated SMTP delivery via TLS (`mx.polpomail.com:465`), with `Reply-To` set to the visitor's email and `From` using your authenticated mailbox.

## 2. Secret Management & HTTP Headers
- `SMTP_PASSWORD` and `RATE_LIMIT_SALT` remain strictly server-side and are never prefixed with `NEXT_PUBLIC_`.
- `.env.local` is excluded from Git via `.gitignore`.
- `next.config.ts` applies `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy` headers.
