# Content & Launch Readiness Checklist — Kalaa.png

## Completed Brand & Content Assets
- [x] **Official Kalaa.png Logo File**: Integrated the supplied transparent white-ink official PNG (`1024×511`, `public/assets/logo/kalaa-logo.png`) across the header, preloader, and footer.
- [x] **Recent Works (4 Items)**: Added the 4 owner-supplied posters/training session collage to `public/assets/work/` and `src/lib/defaults.ts`.

## Pending Owner Actions Before Launch
- [ ] **Polpo Mail Token**: Paste your Polpo Mail Personal Access Token (`send` scope) into `SMTP_PASSWORD=` in `.env.local` and test live email delivery to `vishnu@kalaa.systems`.
- [ ] **Private GitHub Repository**: Create private repo and push source code.
- [ ] **Hosting Plan Approval**: Decide between **Cloudflare Workers + OpenNext (₹0 commercial free tier)** or **Vercel Pro (\$20/month)** (since Vercel Hobby prohibits commercial use).
- [ ] **Name.com DNS Cutover**: Document existing Polpo Mail MX/SPF/DKIM/DMARC records, apply hosting A/CNAME records, verify HTTPS, and confirm Polpo Mail continues receiving enquiries.
- [ ] **Privacy Policy & Terms Review**: Review `/privacy-policy` and `/terms-and-conditions` drafts and confirm retention/commercial wording before removing draft notices.
- [ ] **Optional Content**: Provide genuine testimonials, training session photos, or bio updates later if desired.
