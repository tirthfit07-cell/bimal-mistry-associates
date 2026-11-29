# Bimal Mistry & Associates — Phase 1 Website

Professional informational website for **Bimal Mistry & Associates** (Nadiad, Gujarat), built with Next.js App Router, TypeScript, Tailwind CSS, React Hook Form + Zod, and Resend.

## Prerequisites

- Node.js 20+ (LTS recommended)
- npm 10+
- A [Resend](https://resend.com) account & verified sending domain for contact/consultation form emails

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and set your environment variables:
   ```bash
   cp .env.example .env.local
   ```
   - `NEXT_PUBLIC_SITE_URL`: Your production or local base URL (`http://localhost:3000` locally)
   - `RESEND_API_KEY`: Your Resend secret key
   - `CONTACT_FROM_EMAIL`: Verified sender address in Resend
   - `CONTACT_TO_EMAIL`: Firm email address that receives enquiries
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Editing Site Content & Assets

- **Firm details, feature flags, and active services**: Edit `content/site.ts`.
  - Toggle individual services via `enabled: true | false` in `content/locales/en.ts`.
  - Feature flags (`enableTestimonials`, `enableFloatingWhatsApp`, `enablePromotionalSections`) live in `content/site.ts` and default to `false` for regulatory conservatism.
- **Website copy, articles, FAQs, and team profiles**: Edit `content/locales/en.ts`.
- **Adding Gujarati (`gu`) later**:
  1. Create `content/locales/gu.ts` implementing `LocaleContent` from `content/types.ts`.
  2. Register `"gu"` in `SupportedLocale` (`content/types.ts`) and `dictionaries` (`content/site.ts`).
- **Logo**: Replace `public/logo.png` with your final high-resolution flat logo.
- **Downloadable Checklists**: Replace the 5 placeholder PDFs inside `public/resources/`.

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in the Vercel dashboard.
3. Add environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.in`)
   - `RESEND_API_KEY`
   - `CONTACT_FROM_EMAIL`
   - `CONTACT_TO_EMAIL`
4. Deploy. `sitemap.xml`, `robots.txt`, and `LocalBusiness`/`ProfessionalService` JSON-LD are generated automatically.

## Before Going Live

Review every item listed in `TODO.md` to replace placeholders and confirm regulatory compliance.
