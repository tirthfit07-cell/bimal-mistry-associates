# Bimal Mistry & Associates — Web Application End-to-End Documentation & UI/UX Specification

> **Version:** 1.0.0  
> **Status:** Production-Ready Architecture & Staged Draft Content  
> **Target Audience:** Developers, Designers, Firm Stakeholders, Auditors, Content Editors  
> **Live Tunnel URL (Instant Access):** [https://d9cd984fa4816d.app.lhr.life](https://d9cd984fa4816d.app.lhr.life)  
> **Secondary Tunnel URL:** [https://some-shirts-study.loca.lt](https://some-shirts-study.loca.lt) *(Tunnel Password: `27.60.17.111`)*  
> **Local Server:** `http://localhost:3000` (Port 3000 Active)

---

## Table of Contents
1. [Executive Summary & Brand Identity](#1-executive-summary--brand-identity)
2. [Live Internet Tunnel & Access Guide](#2-live-internet-tunnel--access-guide)
3. [Technology Stack & System Architecture](#3-technology-stack--system-architecture)
4. [UI / UX Design System & Visual Language](#4-ui--ux-design-system--visual-language)
   - 4.1 Design Philosophy & Aesthetic Pillars
   - 4.2 Color Palette & Semantic Tokens
   - 4.3 Typography Scale & Font Pairings
   - 4.4 Spatial Grid, Container Widths & Breakpoints
   - 4.5 Elevation, Borders & Glassmorphism
   - 4.6 Micro-Interactions, Motion & Transitions
   - 4.7 Accessibility (a11y) & WCAG 2.1 AA/AAA Compliance
5. [Information Architecture & Site Sitemap](#5-information-architecture--site-sitemap)
6. [Page-by-Page End-to-End Specifications](#6-page-by-page-end-to-end-specifications)
   - 6.1 Global Layout (`SiteHeader`, Utility Bar, `SiteFooter`)
   - 6.2 Home Page (`/`)
   - 6.3 About Us (`/about`)
   - 6.4 Services Directory (`/services`)
   - 6.5 Dynamic Service Detail View (`/services/[slug]`)
   - 6.6 Knowledge Centre Directory (`/knowledge`)
   - 6.7 Dynamic Knowledge Article View (`/knowledge/[slug]`)
   - 6.8 Client Resources & Downloads (`/resources`)
   - 6.9 Team & Leadership (`/team`)
   - 6.10 Book a Consultation (`/book-consultation`)
   - 6.11 Contact Us & Office Directions (`/contact`)
   - 6.12 Privacy Policy (`/privacy-policy`)
   - 6.13 Website Disclaimer (`/disclaimer`)
   - 6.14 Custom 404 Error (`/not-found`)
7. [Component Design Library & Specifications](#7-component-design-library--specifications)
   - 7.1 Core UI Primitives (`Button`, `Container`, `Accordion`, `GoldDivider`, `FadeIn`)
   - 7.2 Domain & Section Cards (`ServiceCard`, `TeamCard`, `ResourceCard`, `KnowledgeExplorer`, `ApproachSteps`, `ContactMapBlock`)
8. [Form System, Data Validation & User Flow](#8-form-system-data-validation--user-flow)
   - 8.1 Dual-Mode Engine: General Enquiry vs. Consultation Request
   - 8.2 Client-Side Validation Rules (Zod + React Hook Form)
   - 8.3 Anti-Spam Strategy: Zero-Friction Honeypot & In-Memory Rate Limiting
   - 8.4 Server Error Feedback & Success States
9. [Backend API Architecture & Security](#9-backend-api-architecture--security)
   - 9.1 Endpoint: `POST /api/contact`
   - 9.2 Rate Limiting Algorithm (Sliding-Window IP Tracker)
   - 9.3 HTML Sanitization & Email Body Generation
   - 9.4 Resend Integration & Delivery Pipeline
10. [SEO, Social Sharing & Structured Data (JSON-LD)](#10-seo-social-sharing--structured-data-json-ld)
    - 10.1 Dynamic Metadata Generation & Base URL Strategy
    - 10.2 OpenGraph & Twitter Cards
    - 10.3 JSON-LD LocalBusiness & ProfessionalService Schemas
    - 10.4 Auto-Generated XML Sitemap & Robots.txt
11. [Content Architecture & Localization Engine](#11-content-architecture--localization-engine)
    - 11.1 Central Configuration (`content/site.ts`)
    - 11.2 Feature Flags & ICAI Regulatory Compliance Controls
    - 11.3 Multi-Language Preparedness (English `en.ts` / Gujarati `gu.ts` Ready)
12. [Environment Configuration & Deployment Runbook](#12-environment-configuration--deployment-runbook)

---

## 1. Executive Summary & Brand Identity

**Bimal Mistry & Associates** is a premier taxation, accounting, and financial compliance consultancy based in Nadiad, Gujarat, India. The web application is engineered as a bespoke, ultra-fast, modern editorial platform designed to balance statutory conservatism with contemporary corporate elegance.

### Brand Positioning
- **Core Mission:** Provide individuals, professionals, and micro/small/medium enterprises (MSMEs) with structured, reliable, and compliant financial administration.
- **Brand Aesthetic:** *Conservative Luxury / Professional Restraint.* The visual language utilizes deep charcoal backdrops, warm ivory card surfaces, and subtle metallic gold accents. It avoids trendy startup gimmicks, loud gradients, or aggressive commercial sales funnels, honoring statutory communication ethics for professional accounting practices.
- **Firm Location:** 415 Center Square, Santram Mandir Rd, Nadiad, Gujarat 387001.
- **Key Channels:** Phone (`+91 90334 44685`), Email (`advbimal6776@gmail.com`), Office Walk-in, and Structured Online Consultation Requests.

---

## 2. Live Internet Tunnel & Access Guide

The web application is active on local development port `3000` and securely exposed to the public internet via encrypted HTTPS tunnels for live testing across mobile phones, tablets, and remote clients.

| Channel | URL / Command | Access Notes |
| :--- | :--- | :--- |
| **Primary HTTPS Tunnel** | **[https://d9cd984fa4816d.app.lhr.life](https://d9cd984fa4816d.app.lhr.life)** | **Zero configuration, no password screen, direct mobile & desktop access.** Powered by TLS-terminated reverse SSH tunnel. |
| **Secondary Tunnel** | **[https://some-shirts-study.loca.lt](https://some-shirts-study.loca.lt)** | Localtunnel backup. If prompted for password, enter public IP: `27.60.17.111`. |
| **Local Environment** | `http://localhost:3000` | Host machine direct loopback. |

---

## 3. Technology Stack & System Architecture

The application is built on modern web standards with strict static type safety, high performance, and minimal third-party bundle bloat:

```mermaid
flowchart TD
    Client[Web Browser / Mobile Device] -->|HTTPS Requests| Cloudflare[Internet Tunnel / Edge CDN]
    Cloudflare -->|Port 3000| NextServer[Next.js 15.1.6 App Router]
    
    subgraph Frontend Architecture
        NextServer --> React19[React 19 Server & Client Components]
        React19 --> Tailwind4[Tailwind CSS v4 Inline Theme Engine]
        React19 --> LucideIcons[Lucide React Icons]
        React19 --> Forms[React Hook Form + Zod Resolvers]
    end

    subgraph Content & Localization
        NextServer --> ContentStore[Central Content Dictionary: /content/site.ts]
        ContentStore --> EnglishDict[English Locale: /content/locales/en.ts]
        ContentStore --> TypeDefs[TypeScript Contracts: /content/types.ts]
    end

    subgraph API & Backend
        Forms -->|POST /api/contact| APIRoute[App Route Handler /api/contact]
        APIRoute --> RateLimiter[Sliding-Window IP Rate Limiter]
        APIRoute --> HoneypotGuard[Honeypot Zero-Friction Anti-Bot]
        APIRoute --> ZodValidator[Zod Server-Side Schema Validator]
        APIRoute --> ResendService[Resend Transactional Email Engine]
    end

    ResendService -->|SMTP / API| FirmInbox[Firm Principal Inbox advbimal6776@gmail.com]
```

### Stack Breakdown
- **Framework:** Next.js 15.1.6 (App Router, React Server Components by default).
- **Runtime & UI Library:** React 19.0.0 & React DOM 19.0.0.
- **Styling:** Tailwind CSS v4.0.0 utilizing the `@import "tailwindcss";` and `@theme inline` architecture without legacy `tailwind.config.js` baggage.
- **Language:** TypeScript 5.7.3 in strict mode (`--noEmit` validation).
- **Form Management:** `react-hook-form` 7.54.2 paired with `zod` 3.24.1 schema validation.
- **Iconography:** `lucide-react` 0.469.0 (stroke width 1.75 - 2, geometrically balanced).
- **Email Delivery:** Resend SDK 4.1.2.
- **Typography Delivery:** `next/font/google` with local zero-layout-shift font preloading (`Inter` and `Playfair Display`).

---

## 4. UI / UX Design System & Visual Language

### 4.1 Design Philosophy & Aesthetic Pillars
1. **Dignity & Statutory Restraint:** Respects the traditional advisory nature of Indian accounting and legal practices. No flashing sales badges, aggressive discount countdowns, or intrusive popups.
2. **High Information Density with Calm Breathing Room:** Content is structured into digestible cards with 1.65 line height, clear typographic scales, and generous whitespace.
3. **Dual Surface Theming:**
   - **Dark Luxury Surfaces (`#151515`):** Reserved for Header, Footer, Hero banners, and Page Title intros. Evokes authority, permanence, and gravitas.
   - **Light Editorial Surfaces (`#FFFFFF` & `#F7F5F0`):** Used for reading areas, article bodies, checklists, service breakdowns, and form inputs for optimal contrast and readability.

### 4.2 Color Palette & Semantic Tokens

```
====================================================================================
Token Name               Hex Code     Semantic Purpose & Contrast Ratio
====================================================================================
--bg-charcoal            #151515      Deep slate/charcoal for Header, Footer, Hero
--bg-charcoal-elevated   #1E1E1E      Elevated dark cards, mobile menu overlays
--bg-white               #FFFFFF      Main body cards, reading canvas, form input fields
--bg-ivory               #F7F5F0      Section alternating backgrounds, subtle chip tags
--accent-gold            #C6A15B      Signature brand accent, dividers, icon accents
--accent-gold-hover      #A8843F      Darkened metallic gold for hover states
--accent-bronze-text     #7A5C21      Deep bronze high-contrast text on light surfaces
                                      (Achieves > 4.5:1 WCAG AA/AAA compliance)
--text-on-light          #1A1A1A      Primary headlines and body copy on light cards
--text-muted-on-light    #4A4A4A      Secondary descriptions, subheadings, labels
--text-on-dark           #EDE6D6      Off-white parchment text on charcoal backgrounds
--text-muted-on-dark     #C4BCA9      Muted parchment for utility items, dark footer copy
--border-light           #E5DFD3      Delicate warm gray-gold borders for cards & tables
--border-dark            #2C2923      Dark hairline dividers between header & footer items
====================================================================================
```

### 4.3 Typography Scale & Font Pairings
- **Serif Heading Font:** `Playfair Display` (`--font-playfair`, weights 500, 600, 700). Applied via `font-serif` or `.font-serif-heading` across all `h1`, `h2`, `h3`, `h4`. Imparts an established, classical ledger feel.
- **Sans-Serif Body & UI Font:** `Inter` (`--font-inter`, weights 400, 500, 600, 700). Applied via `font-sans` across all body paragraphs, navigation links, form labels, buttons, and metadata chips.

#### Typography Scale:
- `Hero Display H1`: `text-3xl` (30px) on mobile $\rightarrow$ `sm:text-5xl` (48px) on desktop, line-height 1.15, font-weight 600.
- `Page Title H1`: `text-2xl` (24px) $\rightarrow$ `sm:text-4xl` (36px), font-weight 600.
- `Section H2`: `text-2xl` (24px) $\rightarrow$ `sm:text-3xl` (30px), font-weight 600.
- `Card H3`: `text-lg` (18px) $\rightarrow$ `text-xl` (20px), font-weight 600.
- `Eyebrow Category`: `text-xs` (12px), uppercase, tracking `0.16em` to `0.18em`, font-weight 600 in gold (`#C6A15B` or `#7A5C21`).
- `Body Text`: `text-sm` (14px) to `text-base` (16px), line-height 1.65 for fatigue-free reading.

### 4.4 Spatial Grid, Container Widths & Breakpoints
- **Layout Container:** Max width `max-w-6xl` (1152px) centered horizontally with `mx-auto px-5 sm:px-8`.
- **Card Grids:**
  - Single column mobile (`grid-cols-1`)
  - Two columns tablet (`sm:grid-cols-2`)
  - Three columns desktop (`lg:grid-cols-3` or `lg:grid-cols-12` asymmetric column layouts).
- **Breakpoints:** Responsive at Tailwind standard breakpoints:
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px

### 4.5 Elevation, Borders & Glassmorphism
- **Subtle Hard Borders:** Instead of heavy blurry box-shadows, the interface relies on precise 1px hairline borders (`border border-[#E5DFD3]`) that tint to gold (`hover:border-[#C6A15B]`) on interaction.
- **Subtle Corner Radii:** Consistent `rounded-sm` (2px - 3px) across buttons, input boxes, cards, and modal sheets, retaining a crisp architectural structure.

### 4.6 Micro-Interactions, Motion & Transitions
- **Scroll Fade-In:** Custom `.fade-in-section` utilizing IntersectionObserver (`components/ui/FadeIn.tsx`). Translates `translateY(10px)` with opacity easing over 550ms.
- **Card Arrow Translate:** Links inside cards feature an arrow icon that translates `translate-x-1` smoothly on card hover (`group-hover:translate-x-1 duration-200`).
- **Focus Rings:** Accessibility-first visible focus indicators:
  ```css
  :focus-visible {
    outline: 2px solid #c6a15b;
    outline-offset: 3px;
  }
  ```
- **Motion Reduction:** Full `@media (prefers-reduced-motion: reduce)` support: disables smooth scrolling and instant-renders fade-in sections without motion for sensitive users.

### 4.7 Accessibility (a11y) & WCAG 2.1 Compliance
- **Skip Link:** Fixed at the very top of DOM (`#main-content`), hidden until focused via Tab, leaping directly over the header.
- **ARIA Disclosure Attributes:** Accordions maintain `aria-expanded`, `aria-controls`, and `role="region"`.
- **Keyboard Traps Eliminated:** Mobile menu listens for `Escape` key to auto-dismiss and removes background body scroll lock safely.
- **Form Semantics:** Every form element contains an explicit `<label htmlFor="...">`, `aria-invalid` bindings, and `aria-describedby` error announcements.

---

## 5. Information Architecture & Site Sitemap

```
/
├── /about                    (Firm history, mission, values, principal biography)
├── /services                 (Comprehensive list of active practice areas)
│   ├── /services/income-tax  (ITR filings, advance tax, scrutiny notice review)
│   ├── /services/gst         (Registrations, monthly GSTR-1/3B, GSTR-2B reconciliations)
│   ├── /services/accounting-bookkeeping (Ledger scrutiny, monthly financials, trial balance)
│   ├── /services/business-company-compliance (ROC/MCA annual returns, entity structuring)
│   ├── /services/audit-assurance (Statutory & tax audit readiness, internal reviews)
│   └── /services/loan-financial-documentation (CMA data, banking credit dossiers)
├── /knowledge                (Knowledge Centre: regulatory updates & filterable guides)
│   ├── /knowledge/documents-required-for-itr-filing
│   ├── /knowledge/old-vs-new-tax-regime-key-differences
│   └── /knowledge/gst-registration-overview
├── /resources                (Direct client download portal for organized PDF checklists)
├── /team                     (Professional qualifications, roles & focus areas)
├── /book-consultation        (Interactive appointment scheduling request workflow)
├── /contact                  (Office coordinates, phone, email, Google Maps embed & enquiry)
├── /privacy-policy           (Data handling transparency & zero document upload disclosure)
├── /disclaimer               (Statutory compliance disclaimers & non-solicitation notice)
├── /not-found                (404 fallback with clear navigation recovery paths)
├── /sitemap.xml              (Auto-generated dynamic XML sitemap via app/sitemap.ts)
└── /robots.txt               (Search engine crawl directive via app/robots.ts)
```

---

## 6. Page-by-Page End-to-End Specifications

### 6.1 Global Layout (`SiteHeader` & `SiteFooter`)
- **Utility Contact Bar (Desktop):** Sits above the main nav on dark charcoal (`#151515`). Displays office city/state (`Nadiad, Gujarat`), direct clickable telephone (`tel:+919033444685`), and primary email (`mailto:advbimal6776@gmail.com`).
- **Main Nav Bar:** Sticky top navigation bar (`h-18`, `z-50`).
  - Left: Official firm brand logo (`/logo.png`) linking to `/`.
  - Center: Nav items (`Home`, `About`, `Services`, `Knowledge`, `Resources`, `Contact`). Current page is highlighted in gold with `aria-current="page"`.
  - Right: High-prominence CTA button: `Book Consultation` linking to `/book-consultation`.
  - Mobile Hamburger Menu: Accessible slide-over overlay with clean typography and quick telephone link.
- **Global Footer:** 12-column grid featuring firm logo, compliance status, quick navigation links, complete office physical address, phone, email, working hours, and the statutory disclaimer snippet.

---

### 6.2 Home Page (`/`)
- **Hero Section (Charcoal):**
  - Eyebrow: `Nadiad, Gujarat — Taxation & Financial Consultancy`
  - Headline: `Your Trusted Partner in Taxation, Accounting & Financial Compliance.`
  - Gold accent rule divider.
  - Subtext: Clear, careful, and professional guidance for individuals, professionals, and businesses.
  - CTAs: Primary button (`Our Services` $\rightarrow$ `/services`), Secondary outline button (`Book a Consultation` $\rightarrow$ `/book-consultation`).
- **Firm Introduction (White):**
  - Two-column split layout presenting the firm's ethos of statutory discipline and recordkeeping clarity. Direct link to `/about`.
- **Practice Areas Grid (Ivory):**
  - Grid displaying all active services with custom icons, summaries, and `View details` link cards.
- **Our 5-Step Approach Section:**
  - Numerical step sequence (`01 Understand Requirements`, `02 Review Documents`, `03 Professional Guidance`, `04 Complete Agreed Service`, `05 Follow-Up Support`).
- **Frequently Asked Questions (Accordion):**
  - Interactive multi-item accordion addressing initial consultation procedures, document safety, fee transparency, and territorial service coverage.
- **Office & Enquiry Action Banner:** Direct links to visit or request an appointment.

---

### 6.3 About Us (`/about`)
- **Breadcrumbs:** `Home > About`.
- **Dark Hero:** Editorial introduction to the practice.
- **Fast Facts At A Glance:** Responsive stat cards displaying Registered Name, Professional Status, Year Established, and Principal Office in Nadiad.
- **Vision & Mission Cards:** Side-by-side statements outlining adherence to ethics, statutory compliance, and documentation discipline.
- **4 Core Values:** `Integrity & Confidentiality`, `Accuracy & Preparation`, `Clarity in Communication`, and `Professional Independence`.
- **Working Philosophy:** Commentary on why proactive, monthly ledger maintenance outperforms stressful last-minute deadline rushes.
- **Founder & Principal Profile:** Profile block dedicated to Bimal Mistry (Proprietor) with professional scope, qualifications placeholder, and advisory background.

---

### 6.4 Services Directory (`/services`)
- **Header:** Full overview of the firm’s core practice areas with an explicit ICAI regulatory note.
- **Grid of Services:** 6 rich cards mapping to:
  1. *Income Tax* (ITR-1 through ITR-7, AIS/26AS reconciliation, advance tax, scrutiny intimations).
  2. *GST* (Registrations, monthly 1/3B filing, GSTR-2B ITC matching, annual returns).
  3. *Accounting & Bookkeeping* (Voucher entries, ledger scrutinies, periodic P&L, balance sheets).
  4. *Business & Company Compliance* (Partnership deeds, LLP filings, ROC/MCA annual compliance, MSME/Udyam).
  5. *Audit & Assurance* (Statutory and tax audit readiness reviews according to Indian law).
  6. *Loan & Financial Documentation* (CMA data preparation, projected financials, banking loan dossiers).

---

### 6.5 Dynamic Service Detail View (`/services/[slug]`)
Dynamic routes powered by `app/services/[slug]/page.tsx`:
- **Header Banner:** Service title, icon, and overview summary.
- **Breadcrumbs:** `Home > Services > [Service Title]`.
- **What the Service Covers:** Detailed statutory explanation.
- **Who Needs This:** Bulleted persona list (e.g. Salaried with capital gains, MSME traders, partnership firms).
- **Process Steps:** Step-by-step workflow for the specific assignment.
- **Indicative Documents Required:** Checklist of source documents the client needs to assemble.
- **Service-Specific FAQs:** Dedicated questions regarding common pitfalls and regulations.
- **Sidebar Action Box:** Direct CTA button to enquire about this exact service with prefilled parameters.

---

### 6.6 Knowledge Centre Directory (`/knowledge`)
- **Header:** Regulatory overviews and factual guides banner with a clear draft notice banner for firm review.
- **Client-Side Interactive Knowledge Explorer (`components/sections/KnowledgeExplorer.tsx`):**
  - **Category Tabs:** Filter instantly by `All Categories`, `Income Tax`, `GST`, `Compliance`, `General`.
  - **Live Search Input:** Debounced text filtering matching titles, summaries, and tags in real time.
  - **Zero-State Fallback:** Friendly notice when a search query finds no matches.
- **Article Cards:** Show category badge, publication/update date, summary, and `Read article` link.

---

### 6.7 Dynamic Knowledge Article View (`/knowledge/[slug]`)
- **Header & Breadcrumbs:** `Home > Knowledge > [Article Title]`.
- **Draft Warning Banner:** Amber badge noting preview status.
- **Article Content Blocks:** Structured with numbered H2 headings, in-depth analytical paragraphs, and highlighted bullet lists.
- **Statutory Disclaimer Box:** Prominently placed at the foot of every article clarifying that content is for general education and does not constitute formal tax advice.

---

### 6.8 Client Resources & Downloads (`/resources`)
- **Purpose:** Save client and consultant time by providing pre-organized checklists before meetings.
- **Draft/Preview Banner:** Informs clients that attached PDFs are reference drafts.
- **5 Downloadable Checklists (Static PDF links in `/public/resources/`):**
  1. `Income Tax Return (ITR) Checklist` (`itr-checklist.pdf`)
  2. `GST Registration & Return Checklist` (`gst-checklist.pdf`)
  3. `Business Accounting & Bookkeeping Checklist` (`business-accounting-checklist.pdf`)
  4. `Loan & Financial Documentation Checklist` (`loan-documentation-checklist.pdf`)
  5. `Client Information Form` (`client-information-form.pdf`)
- **Card Action:** One-click instant native browser download button with file type and size indicator.

---

### 6.9 Team & Leadership (`/team`)
- **Header:** Professional practice team profiles.
- **Team Cards:**
  - Principal profile: Bimal Mistry (Proprietor).
  - Associate profiles with qualification placeholders.
  - Focus Area Tags: Direct taxation, GST reconciliation, corporate accounting.
  - Clean avatar glyphs ready for replacement with authentic headshots.

---

### 6.10 Book a Consultation (`/book-consultation`)
- **Header:** Appointment request overview with an explicit disclaimer: *Submissions are reviewed manually and do not constitute an automatic confirmed booking.*
- **Enquiry Form Component (Mode: `consultation`):**
  - Full Name, 10-digit Indian Mobile Number, Email Address.
  - Service Category Selector (Populated dynamically from active services).
  - Preferred Date Picker (Validated: cannot select past dates).
  - Preferred Time Window Dropdown (`Morning 10:30 AM - 12:30 PM`, `Afternoon 12:30 PM - 3:30 PM`, `Evening 3:30 PM - 6:30 PM`).
  - Requirement Summary Textarea.
  - Statutory Consent Checkbox.
  - Hidden Bot Honeypot field.

---

### 6.11 Contact Us & Office Directions (`/contact`)
- **Layout:** Asymmetric 12-column layout.
- **Left Column (5 cols):**
  - Physical Address: `415 Center Square, Santram Mandir Rd, Nadiad, Gujarat 387001`.
  - Direct telephone link (`+91 90334 44685`).
  - Direct email link (`advbimal6776@gmail.com`).
  - Office working hours.
  - Interactive Google Maps Embed iframe with full responsiveness.
  - External link button opening Google Maps directly for driving navigation.
- **Right Column (7 cols):** General non-confidential contact enquiry form (`mode: "contact"`).

---

### 6.12 Privacy Policy (`/privacy-policy`) & 6.13 Website Disclaimer (`/disclaimer`)
- **Privacy Policy:** Explicitly informs users that Phase 1 contains no document upload portal, no tracking ad pixels, and outlines how Resend transmits enquiry submissions.
- **Website Disclaimer:** Comprehensive legal coverage addressing the Bar Council / ICAI regulations, non-solicitation declaration, lack of formal client-professional relationship creation via web enquiry, and statutory change disclaimers.

---

### 6.14 Custom 404 Error (`/not-found`)
- **Visuals:** High-contrast `404` code on dark charcoal, clear explanatory message, and navigation buttons (`Return to Home`, `View Services`).

---

## 7. Component Design Library & Specifications

### 7.1 Core UI Primitives

| Component | Path | Props / Variants | Description |
| :--- | :--- | :--- | :--- |
| `Button` | `components/ui/Button.tsx` | `LinkButton`, `ActionButton`<br/>Variants: `primary`, `outline-dark`, `outline-light` | Standardized interactive button with focus rings and smooth color transitions. |
| `Container` | `components/ui/Container.tsx` | `as?: ElementType`, `className?: string` | Centers content with responsive max width (`max-w-6xl`) and padding. |
| `Accordion` | `components/ui/Accordion.tsx` | `items: FaqItem[]` | Collapsible FAQ panel with animated chevron rotation and unique ARIA IDs. |
| `GoldDivider` | `components/ui/GoldDivider.tsx` | `className?: string` | 2px height, 48px width metallic gold decorative line rule (`#C6A15B`). |
| `FadeIn` | `components/ui/FadeIn.tsx` | `children: ReactNode` | IntersectionObserver scroll reveal wrapper with fallback for reduced motion. |

### 7.2 Section Components

| Component | Path | Description |
| :--- | :--- | :--- |
| `ServiceCard` | `components/sections/ServiceCard.tsx` | Displays service icon, title, description, and hover-sliding arrow link. |
| `ServiceIcon` | `components/sections/ServiceIcon.tsx` | Maps icon string (`FileText`, `Receipt`, `BookOpen`, `Building2`, `ShieldCheck`, `Landmark`) to Lucide icons. |
| `TeamCard` | `components/sections/TeamCard.tsx` | Renders team member credentials, biographical copy, and focus tags. |
| `ResourceCard` | `components/sections/ResourceCard.tsx` | Displays downloadable checklist info with category badge and download button. |
| `KnowledgeExplorer` | `components/sections/KnowledgeExplorer.tsx` | Client-side search and category filtering system for articles. |
| `ApproachSteps` | `components/sections/ApproachSteps.tsx` | 5-column responsive numbered step process grid. |
| `ContactMapBlock` | `components/sections/ContactMapBlock.tsx` | Office address block paired with contact info and embedded Google Map. |

---

## 8. Form System, Data Validation & User Flow

The form system is powered by `components/forms/EnquiryForm.tsx` and validated client and server side via `lib/validation.ts`.

### 8.1 Dual-Mode Operation
- `mode: "contact"`: Standard enquiry form (Name, Mobile, Email, Service, Message, Consent).
- `mode: "consultation"`: Appointment request form (Requires Preferred Date $\ge$ Today, and Preferred Time Slot).

### 8.2 Validation Rules (Zod Schema)
```typescript
name: z.string().trim().min(2).max(100)
mobile: z.string().trim().regex(/^[+]?[0-9\s-]{10,15}$/)
email: z.string().trim().email().max(120)
service: z.string().trim().min(2).max(100)
message: z.string().trim().min(10).max(2000)
preferredDate: required if mode == "consultation", date >= today
preferredTime: required if mode == "consultation"
consent: z.boolean().refine(val => val === true)
website: z.string().max(0) // Honeypot
```

### 8.3 State Transitions & UX Feedback
1. **Idle State:** Default interactive form state with placeholder hints.
2. **Submitting State:** Form inputs disabled, submit button shows `Submitting...` with opacity reduced.
3. **Success State:** Form fields cleared, green alert box rendered with check icon (`CheckCircle2`), presenting custom acknowledgment text.
4. **Error State:** Red alert box with icon (`AlertCircle`), displaying specific server error message or helpful fallback telephone prompt.

---

## 9. Backend API Architecture & Security

### 9.1 Endpoint: `POST /api/contact`
- Handles form submissions asynchronously with standard JSON requests.
- Returns `200 OK` on success, `400 Bad Request` on validation failure, `429 Too Many Requests` on rate limiting, and `503 Service Unavailable` if email credentials are unconfigured.

### 9.2 In-Memory Sliding-Window Rate Limiter (`lib/rate-limit.ts`)
- Tracks client IP using `x-forwarded-for` and `x-real-ip`.
- **Policy:** Maximum 5 submissions per 10-minute sliding window per IP.
- Sets standard HTTP `Retry-After: <seconds>` response header on 429 status.
- Self-cleaning: Automatically purges stale timestamp entries when store size exceeds 500 keys to prevent Node.js memory leaks.

### 9.3 Anti-Bot Honeypot Defense
- A hidden field named `website` is styled with zero height, hidden from humans.
- Automated spam bots auto-fill this field.
- If `website.trim().length > 0`, the endpoint quietly returns `{ ok: true }` without sending an email, dropping bot traffic silently.

### 9.4 Sanitization & Email Delivery
- All inputs are escaped using `escapeHtml()` replacing `&`, `<`, `>`, `"`, `'` to guarantee zero HTML injection into firm email clients.
- Dispatched via **Resend SDK** with clean tabular formatting:
  ```html
  <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e5dfd3;">
    <div style="background: #151515; color: #ede6d6; padding: 16px 20px;">
      <h2>[Consultation Request] Income Tax — John Doe</h2>
    </div>
    ...
  </div>
  ```

---

## 10. SEO, Social Sharing & Structured Data (JSON-LD)

### 10.1 Dynamic Metadata Generation
- Governed by `lib/metadata.ts` with helper `buildPageMetadata()`.
- Title template: `%s | Bimal Mistry & Associates`.
- Automatic Canonical URL generation honoring `NEXT_PUBLIC_SITE_URL` or firm domain settings.

### 10.2 OpenGraph & Twitter
- Pre-configured `og-image.png` (1200x630px) stored in `/public/og-image.png`.
- Social cards generated automatically for WhatsApp, LinkedIn, Twitter/X, and Facebook share previews.

### 10.3 JSON-LD Structured Data
Implemented via `components/seo/JsonLd.tsx`:
```json
{
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  "name": "Bimal Mistry & Associates",
  "url": "https://bimalmistryassociates.in",
  "telephone": "+91 90334 44685",
  "email": "advbimal6776@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Fourth Floor, Old Jayant Shah Hospital Building, 415 Center Square, Santram Mandir Rd",
    "addressLocality": "Nadiad",
    "addressRegion": "Gujarat",
    "postalCode": "387001",
    "addressCountry": "IN"
  },
  "areaServed": {
    "@type": "City",
    "name": "Nadiad"
  }
}
```

### 10.4 Auto-Generated Sitemap & Robots
- `/app/sitemap.ts`: Automatically loops through all static routes, active services, and knowledge articles to output a compliant `sitemap.xml`.
- `/app/robots.ts`: Instructs crawlers to index all public routes while pointing to the dynamic sitemap URL.

---

## 11. Content Architecture & Localization Engine

### 11.1 Central Configuration (`content/site.ts`)
All firm identity data (proprietor name, phone, email, addresses, Google Maps links, working hours) lives in a single typed configuration object. Modifying firm coordinates here updates the entire website instantly without touching JSX code.

### 11.2 Feature Flags
```typescript
export const featureFlags: FeatureFlags = {
  // Kept false by default to comply with ICAI / statutory regulations
  enableTestimonials: false,
  enableFloatingWhatsApp: false,
  enablePromotionalSections: false,
};
```

### 11.3 Multi-Language Preparedness
The content dictionary is structured under `content/locales/en.ts`. A parallel Gujarati locale (`gu.ts`) or Hindi locale (`hi.ts`) can be integrated simply by adding the corresponding dictionary to `content/site.ts`.

---

## 12. Environment Configuration & Deployment Runbook

### Environment Variables (`.env.local`)
```ini
# Canonical Public URL for SEO & sitemap generation
NEXT_PUBLIC_SITE_URL=https://bimalmistryassociates.in

# Resend Transactional Email API Key
RESEND_API_KEY=re_your_api_key_here

# Recipient Email for Form Enquiries
CONTACT_TO_EMAIL=advbimal6776@gmail.com

# Verified Sender Email (or onboarding@resend.dev during testing)
CONTACT_FROM_EMAIL="Website Enquiries <onboarding@resend.dev>"
```

### Commands
- **Development Server:** `npm run dev` (starts on `http://localhost:3000`)
- **Type Checking:** `npm run typecheck` (`tsc --noEmit`)
- **Linting:** `npm run lint` (`next lint`)
- **Production Build:** `npm run build` (`next build`)
- **Production Start:** `npm run start`

---

*Documentation compiled and maintained for Bimal Mistry & Associates.*
