# JUNED TRAVELS — Official Website

**Tagline:** YOUR JOURNEY STARTS HERE  
**Domain:** https://junedtravels.in  
**Phone / WhatsApp:** +91 88620 80220  
**Email:** info@junedtravels.in  
**Base Address:** CVJ9+HVM, Wakanpada, Nalasopara East, Vasai-Virar, Maharashtra 401208, India  

---

## Tech Stack
- **Framework:** Next.js 16 (App Router, `cacheComponents: true`)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 + custom design tokens (`#071C35`, `#10365C`, `#F56B16`, `#D94B08`, `#25D366`)
- **Fonts:** Self-hosted `Manrope`, `Barlow Condensed`, and `Inter` via `next/font/google`
- **Icons:** Lucide React + bespoke multicolored animated SVG brand icons
- **Testing:** Playwright end-to-end responsive, functional & SEO QA (`tests/site-qa.spec.ts`)

## Key Features Implemented
- **Form-Free Direct Booking:** Exclusively phone (`tel:+918862080220`) and context-aware WhatsApp (`https://wa.me/918862080220?text=...`) booking flows across all pages, floating WhatsApp button, and mobile sticky action bar.
- **Unaltered Transparent Brand Assets:** Main 3:1 logo and 1:1 circular site icon preserved with full transparency (`public/brand/`) plus multi-size favicons (`16x16`, `32x32`, `48x48`, `180x180`, `192x192`, `512x512`, and `app/favicon.ico`).
- **Complete Page Architecture:**
  - Core pages: `/`, `/about`, `/services`, `/fleet`, `/pricing`, `/destinations`, `/locations`, `/routes`, `/gallery`, `/reviews`, `/blogs`, `/faqs`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `/cancellation-policy`, and custom `404`.
  - 9 Service pages (`/services/[slug]`)
  - 6 Fleet vehicle pages (`/fleet/[slug]`)
  - 14 Priority local pickup location pages (`/locations/[slug]`) + searchable 49-locality directory + all 36 Maharashtra districts by region
  - 23 Published route pages (`/routes/[slug]`) covering Mumbai Airport, Maharashtra outstation & interstate corridors
  - 11 Published destination guides (`/destinations/[slug]`) + full Maharashtra & Pan-India directory
  - 10 SEO travel guides (`/blogs/[slug]`) with `BlogPosting` JSON-LD
- **Sequential Single-Open FAQ Accordions:** Smooth close-then-open transitions on every content page.
- **Zero-Fabrication Reviews & Pricing Guards:**
  - `PRICING_CONFIG.isOwnerApproved` defaults to `false`; proposed planning rates remain unpublished until approved by the owner.
  - `/api/reviews` integrates server-side with authorized Google Business Profile / Places APIs and hides empty review carousels in production until credentials are supplied.

## Commands
```bash
npm install
npm run typecheck
npm run lint
npm run build
npm run start
npx playwright test
```

See [docs/DEPLOYMENT_AND_APPROVALS.md](docs/DEPLOYMENT_AND_APPROVALS.md) and [docs/IMAGE_ASSET_MANIFEST.md](docs/IMAGE_ASSET_MANIFEST.md) for deployment setup, environment variables, and pending owner sign-offs.
