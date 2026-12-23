# ARSUS website: build specification

This file is the single source of truth for rebuilding https://arsus.in from scratch.

## 1. Goal

A professional, fast, mobile-first website for **ARSUS Solutions & Services Private Limited**, Coimbatore. ARSUS offers placement support, training, internships, IT services and BPO/KPO services.

Audiences, in order of priority:
1. Job seekers: freshers, experienced, career-gap and Non-IT candidates
2. Students and colleges (internships, campus recruitment training)
3. Businesses (software, web, mobile, staffing, BPO/KPO)

Main actions: **Enquire now**, **Chat on WhatsApp**, **Join the WhatsApp community**.

## 2. Reference

https://www.spartaglobal.com/ is a reference for **structure and level of polish only**: full-width hero, service cards, audience sections, a training "institute" block with role tracks, "why choose us", and an enquiry form at the end. Do not copy its text, images, logos, code, statistics, awards or client names.

## 3. Tech stack

- Next.js (App Router) with TypeScript, static export (`output: "export"`, `trailingSlash: true`)
- Tailwind CSS
- Motion (`motion/react`) for animation; SVG for the hero
- lucide-react for icons
- next/font for fonts
- No database, no CMS, no server code. The `out/` folder must work on ordinary shared hosting.
- All content lives in typed files under `src/content/`, so text can be edited without touching components.

## 4. Design system: futuristic dark

Colours come from the ARSUS logo and brochure.

| Token | Hex | Use |
|---|---|---|
| `--void` | `#050A1F` | page background |
| `--deck` | `#0C1640` | bento tiles |
| `--line` | `#22337A` | borders, grid lines |
| `--blue` | `#2F6BFF` | brand, links, active paths |
| `--gold` | `#FFC928` | primary buttons only, with dark text |
| `--leaf` | `#62C247` | success states, path destinations |
| `--ink` | `#EEF2FF` | main text |
| `--mute` | `#A7B3DA` | secondary text |

- Type: **Sora** (headings, 600–700), **Manrope** (body, 400–600). Sentence case throughout.
- Radius: 24px large tiles, 14px small tiles and inputs, full round for buttons.
- Depth: 1px borders and a soft blue glow on hover or focus. No heavy drop shadows.
- Contrast at least WCAG AA. Visible focus rings.
- Avoid: stock glassmorphism everywhere, rainbow gradients, emoji as icons, fade-up on every section.

## 5. Bento grid rules

12 columns on desktop, 6 on tablet, 1 on mobile. 16px gap. Tile size shows importance. Every row fills completely. Reading order on mobile follows priority.

Home services grid (desktop):

```
+---------------------------+-------------------+
| Placement services        | L1 Network        |
| (7 cols, 2 rows)          | Support Engineer  |
|                           | (5 cols)          |
|                           +-------------------+
|                           | Internship &      |
|                           | training (5 cols) |
+--------------+------------+-------------------+
| IT services  | BPO / KPO  | Campus recruitment|
| (4 cols)     | (4 cols)   | training (4 cols) |
+--------------+------------+-------------------+
```

## 6. Motion-based hero

Concept: **"Your route into a job"**.

- Left: headline `Start your career in IT or Non-IT`, then `Placement support, training and career guidance for freshers and experienced candidates in Coimbatore and beyond.` Buttons: `Enquire now` (gold) and `Explore programs`.
- Right: an animated SVG route map. Three starting points (`Fresher`, `Career gap`, `Non-IT background`) connect through two middle stops (`Training`, `Internship`) to destinations (`IT support`, `Software`, `Non-IT roles`).
- Small points of light travel along the paths in a slow loop. Choosing a starting point (click, tap or keyboard) highlights its route and shows one line about the matching program, with a link.
- Background: a faint perspective grid. One slow movement only.
- Mobile: route map stacks vertically below the buttons.
- `prefers-reduced-motion`: paths are drawn still; selection still works.
- The headline must render immediately, not wait for JavaScript. Pause the animation when off screen.

Elsewhere, motion only responds to the visitor (hover, expand, tab change).

## 7. Sitemap

| Route | Page |
|---|---|
| `/` | Home |
| `/about/` | About |
| `/placement/` | Placement services |
| `/programs/` | L1 Network program, internships, CRT |
| `/it-services/` | IT services |
| `/bpo-kpo/` | BPO and KPO services |
| `/contact/` | Contact and enquiry |
| `/privacy/` | Privacy policy (draft, to be reviewed by owner) |
| 404 | Not found |

Header: Home, Placement, Programs, Services (IT, BPO/KPO), About, Contact, plus `Enquire now`.

## 8. Page content

### 8.1 Home
1. Hero (section 6)
2. Services bento (section 5)
3. Who we help: Freshers, Experienced professionals, Career-gap candidates, Non-IT to IT switchers
4. Career path (a real sequence): Internship & training → L1 Network Support Engineer → Placement
5. Training domains: Full Stack, Python, Java, Cybersecurity, Networking, Data & AI, IoT, and more
6. Why choose ARSUS: direct placement support; jobs in IT and Non-IT domains; support for freshers and experienced; career transition from Non-IT to IT; dedicated placement assistance
7. Enquiry form and contact details

### 8.2 About
- Intro: ARSUS Solutions & Services Pvt Ltd is a placement-focused career solutions company that connects candidates with job opportunities through direct placement support, referral hiring assistance and career guidance, for both freshers and experienced professionals. It also provides IT services, BPO/KPO services, training and internships.
- Mission: To create meaningful job opportunities by connecting talent with the right employers through direct placement support and career guidance.
- Vision: To be a trusted placement partner for job seekers by providing reliable hiring opportunities, career transition support and long-term career growth.

### 8.3 Placement services (100% placement support)
- Direct placement opportunities, IT and Non-IT
- Non-IT to IT switch-over opportunity
- Career-gap candidates placement in IT
- Referral hiring support
- Career guidance for freshers and experienced

Add a "How it works" sequence: Enquire → Profile review → Guidance or training → Interviews → Joining.
Add a note: "Selection depends on the employer's interview process and the candidate's eligibility."

### 8.4 Programs
**L1 Network Support Engineer (training + placement support)**
Networking fundamentals (CCNA level); IT support and troubleshooting (L1); system and network monitoring; ticketing and ITSM tools; placement support for L1 and IT support roles.

**Internship & training (all domains)**
Industry-oriented training with projects; durations of 15, 30 or 60 days (selector); internship with real-time project experience; job-ready portfolio. Domains as in 8.1.

**Campus recruitment training**
Prepares students for company selection processes: quantitative ability, logical reasoning, verbal ability (vocabulary and grammar), and technical training on current industry needs.

### 8.5 IT services
- Custom software development: software built around a business's own objectives and workflows
- Web development: functional, user-friendly websites
- Mobile applications: apps for smartphones and tablets
- IT staff augmentation and placement consulting

### 8.6 BPO / KPO
- BPO: back-office and customer-support outsourcing, customised IT and process outsourcing, focused on quality and cost reduction
- KPO: skilled, knowledge-based process work
- Data entry: accurate, cost-conscious data entry
- XML conversion: text and image extraction, cleaning, tagging, linking, formatting, image ingestion, validation, quality checks
- EPUB 3: extraction, QC, tagging, linking, formatting, image ingestion, reader viewing, checklists
- Accessible PDF: tagging, alt text, links, accessible forms, bookmarks, document properties, metadata, validation, PAC 3 and full checks

## 9. Contact details

- Phone: +91 93452 01493 (`tel:+919345201493`)
- Email: info@arsus.in
- Office: 15/4, Savithiri Nagar, 1st Floor, Ashok Nagar, Coimbatore 641001, Tamil Nadu, India
- WhatsApp chat: https://wa.me/message/RYWSZNRYHAMKE1
- WhatsApp community: https://chat.whatsapp.com/KfjjHFxGzUm61sAqVE6kaL
- Facebook: https://www.facebook.com/ArsusSolutions
- LinkedIn: https://www.linkedin.com/in/arsus-solutions-10609124b
- Instagram: https://instagram.com/arsussolutions

## 10. Enquiry form

Fields: name, phone, email (optional), I am a (Fresher / Experienced / Career gap / Non-IT / College / Business), interested in, message, consent checkbox.

No backend: on submit, validate, then open WhatsApp at `https://wa.me/919345201493?text=...` with the details URL-encoded. Also offer `Send by email instead` (mailto). Tell the visitor to press send in WhatsApp; never claim the enquiry was already received. Keep the typed values on the page.

## 11. Assets

- Logo: use `assets/logo.png` if present; otherwise download https://arsus.in/images/Logo.png
- QR code: `assets/whatsapp-qr.png` if present; otherwise generate one from the community link. Show on a white background.
- Do not use the brochure's people or building pictures as if they were real staff or offices. Use real photos later.
- Client logos: leave out until the owner confirms permission.

## 12. Content honesty

- Never invent statistics, testimonials, salaries, placement counts, partners, awards or certifications.
- Use "placement support", never "guaranteed job" or "100% placement".
- Use "referral hiring support"; do not use "back door".

## 13. SEO, performance, accessibility

- Unique title and description per page; Open Graph image; `sitemap.xml`; `robots.txt`; canonical URLs on https://arsus.in
- JSON-LD: Organization and LocalBusiness with the address above
- 301 redirects in `public/.htaccess`: `index.html`→`/`, `about.html`→`/about/`, `It.html`→`/it-services/`, `Bpo.html`→`/bpo-kpo/`, `Place.html`→`/placement/`, `Intern.html` and `crt.html`→`/programs/`, `client.html`→`/`, `contact.html`→`/contact/`. Make sure the redirects do not loop with the exported `index.html` files.
- Lighthouse on mobile: 90+ in all four categories
- Keyboard usable, semantic headings, labelled inputs, alt text

## 14. Definition of done

- All routes built, with no placeholder or lorem text
- `npm run build` passes with no errors
- Checked at 360, 768, 1280 and 1920px: no sideways scroll, no gaps in bento rows
- Every link, button and the form tested
- `README.md` explains how to run, edit content and upload `out/` to hosting
