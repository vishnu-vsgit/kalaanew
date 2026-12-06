# Deployment & Infrastructure Guide — Kalaa.png

This guide covers Polpo Mail SMTP configuration, hosting eligibility (₹0/month budget vs. Vercel commercial rules), private GitHub setup, and Name.com DNS configuration with strict email protection.

---

## 1. Hosting Eligibility & Recurring-Cost Assessment

Before deploying, review the verified hosting constraints for a **commercial business website** targeting **₹0/month** recurring costs:

### Preferred Provider: Vercel
- **Vercel Hobby Plan (₹0/month)**: **NOT permitted for commercial use.** Vercel's Terms of Service restrict Hobby plans strictly to personal, non-commercial projects.
- **Vercel Pro Plan ($20/month per deploying seat)**: Commercial use is fully permitted, with native Node.js runtime compatibility for Next.js 15 App Router and Nodemailer SMTP.

### Commercially Permitted ₹0 Alternative: Cloudflare Workers + OpenNext
- **Cloudflare Free Plan (₹0/month)**: Commercial use is permitted under Cloudflare's Self-Serve Subscription Agreement (no SLA).
- **Next.js Compatibility**: Requires adapting the build with `@opennextjs/cloudflare` (Cloudflare Workers with Static Assets).
- **Free Tier Quotas**: 100,000 Worker requests/day (static assets unlimited), **10 ms CPU time per request**, and Workers Paid Plan ($5/month) if limits are exceeded.
- **Important SMTP Note**: Outbound raw TCP SMTP (`mx.polpomail.com:465`) from Cloudflare Workers may require `nodejs_compat` / `cloudflare:sockets` verification or an HTTP transactional email relay if outbound SMTP sockets are restricted in your Worker configuration.

---

## 2. Polpo Mail SMTP Configuration

Configure these server-only environment variables in `.env.local` (locally) and in your hosting provider's secret manager:
- `SMTP_HOST=mx.polpomail.com`
- `SMTP_PORT=465`
- `SMTP_SECURE=true`
- `SMTP_USER=vishnu@kalaa.systems`
- `SMTP_PASSWORD=<Polpo Mail Personal Access Token with 'send' scope>`
- `MAIL_FROM="Kalaa.png <vishnu@kalaa.systems>"`
- `ENQUIRY_TO=vishnu@kalaa.systems`

*(Polpo Mail does not accept your standard web login password over SMTP — create a Personal Access Token under **Settings → Access tokens** with `send` permission.)*

---

## 3. Private GitHub Repository Setup

```bash
git init
git add .
git status   # Verify .env.local is NOT listed
git commit -m "Kalaa.png production website"
git branch -M main
git remote add origin https://github.com/<your-username>/kalaa-website.git
git push -u origin main
```
Keep the GitHub repository visibility set to **Private**.

---

## 4. Name.com DNS Configuration & Email Protection

**CRITICAL RULE — DO NOT DISRUPT EXISTING POLPO MAIL EMAIL:**
Before making any DNS edit in Name.com:
1. Export or screenshot **every existing DNS record** in Name.com, especially:
   - `MX` records
   - `TXT` records containing `v=spf1` (SPF)
   - `TXT` / `CNAME` records for DKIM (`*._domainkey`)
   - `TXT` record for DMARC (`_dmarc`)
2. **Do NOT change nameservers** away from Name.com unless explicitly decided later.
3. **Only add or update web hosting records** (`A` / `AAAA` for apex `kalaa.systems` and `CNAME` for `www`) using the exact record values provided by your confirmed hosting provider.
4. Configure canonical redirect (`www.kalaa.systems` → `https://kalaa.systems`) in your hosting dashboard.

### Post-Deployment Verification
1. Verify HTTPS is active on `https://kalaa.systems`.
2. Send a test email to and from `vishnu@kalaa.systems` to confirm Polpo Mail delivery is unaffected.
3. Submit one test Design Project Enquiry and one test Training Session Enquiry on the live site and verify both arrive in `vishnu@kalaa.systems`.

### DNS Rollback Procedure
If any issue occurs after updating DNS:
1. Restore the previously recorded `A` and `CNAME` records in Name.com from your backup.
2. Leave all `MX`, `SPF`, `DKIM`, and `DMARC` records untouched.
