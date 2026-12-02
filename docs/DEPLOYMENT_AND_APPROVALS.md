# JUNED TRAVELS — Static Deployment & Pending Approvals

## 1. Deployment Instructions (Hostinger / cPanel / Apache / Static Host)
1. Upload all files and folders (`index.html`, `*.html`, `.htaccess`, `api/`, `assets/`, `services/`, `fleet/`, `locations/`, `routes/`, `destinations/`, `blogs/`, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `favicon.ico`) into your web root (`public_html`).
2. Ensure Apache `mod_rewrite` is enabled so `.htaccess` serves extensionless URLs (`/about`, `/services/local-cab-service`) and custom `/404.html`.
3. To enable live Google Customer Reviews on `/reviews.html` and `/index.html`:
   - Copy `api/reviews-config.example.php` to `api/reviews-config.php` (never commit secrets).
   - Add your Google Business Profile OAuth/location credentials or Google Places API Key + Place ID.

---

## 2. Pending Owner Approvals & Asset Status
1. **Nano Banana Original Photography (Quota Cooldown):**
   - Image generation quota (`HTTP 429 RESOURCE_EXHAUSTED`) is currently cooling down (~2h42m remaining from last check).
   - Clean bespoke SVG automotive visuals (`assets/images/**/*.svg`) are active temporarily with exact aspect ratios (`3:1`, `4:5`, `4:3`, `16:9`) and zero broken links.
   - Replace with Nano Banana `.webp` photography or owner-supplied real photos once ready (see `docs/IMAGE_ASSET_MANIFEST.md`).
2. **Owner Pricing Rates, Hours & Optional Services:**
   - Unconfirmed planning rates remain excluded; pages display `"Contact us for the latest fare and vehicle availability."`
   - Wedding & Event Transportation remains excluded pending owner confirmation.
3. **Domain, Email & Legal Review:**
   - Confirm `junedtravels.in` SSL/HTTPS, `info@junedtravels.in`, Google Maps pin (`CVJ9+HVM`), and legal policy drafts prior to public launch.
4. **Simplified Favicon Option:** Original circular badge retained unaltered across `16×16`–`512×512`; simplified mark-only favicon available if requested by owner.
