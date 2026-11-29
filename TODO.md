# Launch Checklist & Placeholders (`TODO.md`)

Every placeholder or unverified item in this Phase 1 build must be reviewed and confirmed by **Bimal Mistry & Associates** before public launch.

## 1. Firm Identity & Regulatory Status
- [ ] **Professional Status (`content/site.ts` → `firmDetails.professionalStatus`)**: Confirm whether the practice is a Chartered Accountancy (CA) firm, Advocate practice, or Tax & Accounting Consultancy, and update wording across the site to comply with ICAI / Bar Council / applicable norms.
- [ ] **Proprietor / Partner Qualifications (`content/site.ts` & `content/locales/en.ts`)**: Fill in exact academic/professional qualifications and any enrolment/membership disclosures if permitted.
- [ ] **Year Established (`content/site.ts` → `firmDetails.yearEstablished`)**: Replace `[FILL IN]`.
- [ ] **Official Domain (`content/site.ts` → `firmDetails.domain` & `.env.local` → `NEXT_PUBLIC_SITE_URL`)**: Set final production domain (e.g., `https://...`).

## 2. Contact & Location Verification
- [ ] **Address Spelling (`content/site.ts`)**: Verify `"Fourth Floor, Old Jayant Shah Hospital Building, 415 Center Square, Santram Mandir Rd, Nadiad, Gujarat 387001"` (exact spelling/floor formatting as registered).
- [ ] **Email Address (`content/site.ts` & `.env.local`)**: Confirm `advbimal6776@gmail.com` is the official enquiry destination or replace with a custom domain email.
- [ ] **Working Hours (`content/site.ts` → `firmDetails.contact.workingHours`)**: Replace `[FILL IN — e.g. Monday to Saturday, 10:30 AM – 6:30 PM]`.
- [ ] **Google Maps Embed & Share URL (`content/site.ts`)**: Verify the map pin matches the exact building in Center Square and replace with the verified Google Maps Business Profile embed URL if desired.

## 3. Services Confirmation (`content/locales/en.ts`)
Display **only** services actually offered and permitted under the firm's registration:
- [ ] Income Tax (`enabled: true`)
- [ ] GST (`enabled: true`)
- [ ] Accounting & Bookkeeping (`enabled: true`)
- [ ] Business & Company Compliance (`enabled: true`)
- [ ] **Audit & Assurance (`enabled: true`)**: **Critical** — Statutory/tax audits under Indian law require CA eligibility. Disable (`enabled: false`) or adjust scope if the firm does not undertake statutory audits.
- [ ] Loan & Financial Documentation (`enabled: true`)

## 4. Team Profiles (`content/locales/en.ts` → `teamPage`)
- [ ] Replace placeholder profile (`[FILL IN ASSOCIATE NAME]`, `[FILL IN DESIGNATION]`, `[FILL IN QUALIFICATIONS]`) or remove if solo proprietorship.
- [ ] Add verified team portrait images (`public/team/...`) and verified biographies.

## 5. Brand Assets & Downloadable Resources
- [ ] **`public/logo.png`**: Replace the generated placeholder lockup with the firm's final high-resolution flat logo PNG.
- [ ] **`public/og-image.png`**: Review and update social preview card if needed.
- [ ] **`public/resources/*.pdf`**: Replace all 5 placeholder PDFs with firm-approved checklists:
  - `itr-checklist.pdf`
  - `gst-checklist.pdf`
  - `business-accounting-checklist.pdf`
  - `loan-documentation-checklist.pdf`
  - `client-information-form.pdf`

## 6. Knowledge Centre & Legal Pages (`content/locales/en.ts`)
- [ ] Review the 3 draft articles (`/knowledge`) and remove `"Draft"` badges/`isDraft: true` once approved:
  - `Documents required for ITR filing`
  - `Old vs New Tax Regime: key differences`
  - `GST registration: overview`
- [ ] Have legal counsel / the proprietor review and approve `/privacy-policy` and `/disclaimer`, then remove the `DRAFT — FIRM REVIEW REQUIRED` badges.

## 7. Email & Hosting Configuration
- [ ] Configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (with verified sending domain), and `CONTACT_TO_EMAIL` in `.env.local` and Vercel Environment Variables.
- [ ] Test both Contact and Book Consultation form submissions end-to-end after Resend domain verification.
