# ARSUS Solutions & Services Website

Static website for **ARSUS Solutions & Services Private Limited** (Coimbatore), built with Next.js (App Router, static export), TypeScript, Tailwind CSS, Motion, and Lucide icons.

## Prerequisites

- Node.js 20+ and npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Edit content

All website copy, navigation links, contact details, and page data live in typed files under `src/content/`:

- `src/content/site.ts` — company name, phone, email, address, social/WhatsApp links, header navigation, footer links
- `src/content/home.ts` — home page hero routes, services bento grid, who we help, career path, training domains, why choose ARSUS
- `src/content/pages.ts` — About, Placement, Programs, IT Services, BPO/KPO, Contact, Privacy Policy, and 404 copy

Images live in `public/images/`:

- `public/images/logo.png` — ARSUS logo
- `public/images/whatsapp-qr.png` — WhatsApp community QR code

## Build & deploy to shared hosting

1. Generate the static export:

   ```bash
   npm run build
   ```

2. This creates the `out/` directory containing static HTML, CSS, JS, images, `sitemap.xml`, `robots.txt`, and `.htaccess` (with 301 redirects for legacy `.html` URLs).

3. Upload the **contents** of `out/` to your hosting root (e.g. `public_html/`).
