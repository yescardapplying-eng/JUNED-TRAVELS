# JUNED TRAVELS — Image Asset Manifest & Nano Banana Generation Prompts

## 1. Current Environment Status
- **Approved Transparent Brand Assets (Completed & Integrated)**:
  - `public/brand/juned-travels-logo.webp` & `.png` (900×300, 3:1 aspect ratio, transparent background — sourced unaltered from `JUNED Travels Dynamic Logo (1).png`)
  - `public/brand/juned-travels-icon-master.png` (1254×1254, 1:1 circular icon — sourced unaltered from `JUNED Travels Journey Badge.png`)
  - Favicon & App Icon Exports Generated: `16×16`, `32×32`, `48×48`, `180×180`, `192×192`, `512×512`, plus multi-size `app/favicon.ico`.
  - **Note on Favicon Readability (Section 3)**: At 16×16 and 32×32, the small tagline inside the circular badge becomes illegible. Per Section 3, the original approved icon was retained without silent redesign; a simplified mark-only favicon variant is flagged for future owner approval.
- **Nano Banana Image Generation Status (Pending Quota Reset)**:
  - During automated generation, the image generation model returned `RESOURCE_EXHAUSTED (HTTP 429)` (quota reset ~3h30m).
  - Rather than using unlicensed stock photos or distorted placeholders, the site currently uses bespoke, crisp vector automotive & travel visuals (`public/images/**/*.svg`) matched to exact aspect ratios and clearly labelled as **Representative Visuals**.
  - Once Nano Banana quota resets or real owner photography is provided, generate/optimize the `.webp` files listed below and update the image paths in `content/`.

---

## 2. Hero Visuals (Target: WebP)

| Asset Path | Aspect Ratio | Target Dimensions | Target Size | Status |
|---|---|---|---|---|
| `public/images/hero/juned-travels-hero-desktop.webp` | `3:1` | `1920×640` | 150–250 KB | Pending Nano Banana / Photography (SVG visual active) |
| `public/images/hero/juned-travels-hero-mobile.webp` | `4:5` | `800×1000` | 80–150 KB | Pending Nano Banana / Photography (SVG visual active) |

**Desktop Hero Generation Prompt**:
> Create a premium commercial automotive campaign photograph for JUNED TRAVELS, an Indian chauffeur-driven cab rental and outstation transportation business. Feature accurate white Toyota Innova Crysta, Maruti Suzuki Ertiga and Maruti Suzuki Dzire vehicles arranged naturally on a scenic Maharashtra expressway. Place the vehicles mainly on the right side, with clean dark navy negative space on the left for website headline overlays. Use subtle warm orange environmental accents, realistic natural lighting, accurate car proportions, clean vehicle contours, believable tyres and road contact shadows. Premium automotive photography, meticulous Photoshop-style compositing, restrained editorial color grading, natural reflections and subtle photographic texture. No text, no watermark, no invented branding, no artificial glow and no vehicle distortion. Ultra-wide 3:1 desktop hero composition.

**Mobile Hero Generation Prompt**:
> Vertical 4:5 mobile-optimized commercial automotive photograph with deep dark navy (#071C35) atmospheric space in the upper half for headline text and accurate white Toyota Innova Crysta and white Maruti Suzuki Ertiga vehicles clearly visible in the lower half on a Maharashtra expressway at dusk with subtle warm orange accents. No cropped wheels, no text, no watermark.

---

## 3. Fleet Vehicle Studio Images (Target: 4:3, 1200×900 WebP, 40–100 KB)

Base prompt template (apply with exact Indian production model reference):
> Create a professional automotive catalogue image of a white Indian production **[VEHICLE MODEL]**. Use a consistent front three-quarter camera angle, pure neutral white background (#FFFFFF), realistic studio softbox illumination, controlled reflections, accurate wheels, grille, mirrors, headlights and vehicle body proportions. Show the complete vehicle with balanced surrounding whitespace. Premium commercial studio photography. No text, no watermark, no additional objects, no invented modifications. Aspect ratio 4:3.

1. `public/images/vehicles/maruti-suzuki-wagon-r-cab-rental.webp` — Maruti Suzuki Wagon R
2. `public/images/vehicles/maruti-suzuki-dzire-cab-rental.webp` — Maruti Suzuki Dzire
3. `public/images/vehicles/maruti-suzuki-ertiga-family-cab.webp` — Maruti Suzuki Ertiga
4. `public/images/vehicles/kia-carens-cab-rental.webp` — Kia Carens
5. `public/images/vehicles/toyota-innova-crysta-cab-rental.webp` — Toyota Innova Crysta
6. `public/images/vehicles/tata-winger-group-cab.webp` — Tata Winger

---

## 4. Service Visuals (Target: 16:9, 1200×675 WebP, 50–100 KB)

1. `public/images/services/local-cab-service.webp` — White Maruti Suzuki Dzire on a clean Mumbai suburban avenue
2. `public/images/services/outstation-cab-service.webp` — White Toyota Innova Crysta cruising on a Maharashtra Western Ghats expressway
3. `public/images/services/airport-pickup-drop.webp` — White Maruti Suzuki Ertiga arriving at a modern Indian airport terminal forecourt at dusk
4. `public/images/services/one-way-cab-service.webp` — White sedan on an open multi-lane Indian intercity highway
5. `public/images/services/round-trip-cab-service.webp` — White family MPV at a scenic Maharashtra valley viewpoint
6. `public/images/services/hourly-car-rental.webp` — White sedan outside a modern Mumbai commercial plaza
7. `public/images/services/corporate-travel.webp` — White Toyota Innova Crysta at a sleek glass corporate business park driveway
8. `public/images/services/family-group-travel.webp` — White Kia Carens / Ertiga cruising along a scenic green Konkan coastal highway
9. `public/images/services/pilgrimage-travel.webp` — White Toyota Innova Crysta on a serene tree-lined highway heading toward temple hills at sunrise

---

## 5. Destinations, Routes, Blogs & OG Social Share

- **Route Banners (`16:9`, `1600×900` WebP)**:
  - `public/images/routes/airport-expressway-banner.webp`
  - `public/images/routes/expressway-outstation-banner.webp`
  - `public/images/routes/pilgrimage-route-banner.webp`
  - `public/images/routes/sahyadri-ghat-banner.webp`
  - `public/images/routes/konkan-coastal-banner.webp`
- **Destination Cards (`4:3`, `1000×750` WebP, 50–100 KB)**:
  - `public/images/destinations/sahyadri-hills.webp`
  - `public/images/destinations/konkan-coast.webp`
  - `public/images/destinations/heritage-maharashtra.webp`
- **Social Share OG (`1.91:1`, `1200×630` WebP/PNG)**:
  - `public/images/og/juned-travels-share.webp`
- **Owner-Supplied Real Gallery Photography (Required Before Production Launch)**:
  - Real exterior & interior photographs of actual JUNED TRAVELS owned vehicles
  - Actual Wakanpada / Nalasopara East business premise photo (if publicly displayed)
  - Genuine travel experience photos with customer permission
