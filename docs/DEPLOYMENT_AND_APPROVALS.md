# JUNED TRAVELS — Deployment Guide & Pending Owner Approvals

## 1. Environment Variables
Copy `.env.example` to `.env.local` (or configure in your hosting provider such as Vercel / Hostinger / Node server):

| Variable | Purpose | Required for Production |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (`https://junedtravels.in`) | Yes |
| `GOOGLE_GBP_ACCOUNT_ID`, `GOOGLE_GBP_LOCATION_ID`, `GOOGLE_GBP_ACCESS_TOKEN` | Authorized Google Business Profile API credentials (fetches up to 8 genuine reviews) | Optional / Recommended |
| `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID` | Alternative server-side Google Places API v1 (returns max 5 reviews) | Optional |
| `NEXT_PUBLIC_GOOGLE_REVIEW_URL` | Verified Google Business Profile review link ("Read All Reviews" / "Leave a Review") | Recommended |
| `NEXT_PUBLIC_GOOGLE_MAPS_URL`, `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | Exact verified Google Business Profile Maps & Embed URLs | Recommended |
| `NEXT_PUBLIC_SHOW_PUBLIC_ADDRESS` | Set `"false"` if Google Business Profile is configured as a service-area-only business | Verify with Owner |
| `NEXT_PUBLIC_CONFIRMED_24_7` | Set `"true"` only if 24/7 dispatch is confirmed by owner | Verify with Owner |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_CLARITY_ID` | Analytics & Search Console verification IDs | Optional |

---

## 2. Production Deployment Steps
1. Verify Node.js 20+ (tested on Node v24.11.0).
2. Configure `.env.local` with verified domain, Google credentials, and analytics IDs.
3. Run verification checks:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
4. Start production server (`npm run start`) or deploy to Vercel / managed Next.js host over HTTPS with canonical redirect (`www` -> apex `junedtravels.in` or vice versa configured at DNS/edge).
5. Submit `https://junedtravels.in/sitemap.xml` in Google Search Console after deployment.

---

## 3. Pending Owner Approvals & External Credentials Checklist
Before switching to live public marketing, confirm the following items with the business owner:

1. **Domain & Email Verification**: Confirm DNS ownership of `junedtravels.in` and active mailbox delivery for `info@junedtravels.in`.
2. **Phone & WhatsApp Availability + Operating Hours**: Confirm `+91 88620 80220` staffing hours (and whether `24/7` should remain unstated or enabled).
3. **Google Business Profile & Maps Pin**: Confirm Plus Code `CVJ9+HVM` marker accuracy and whether the physical address should be displayed publicly or treated as service-area-only.
4. **Google Customer Reviews Authorization**: Provide authorized Google Business Profile OAuth/service credentials (for up to 8 genuine English reviews) or Google Places API key + Place ID + verified review link. Currently, the empty carousel stays hidden in production so zero fake testimonials appear.
5. **Pricing Rate Approval (`content/pricing/rates.ts`)**:
   - Proposed planning figures (`₹11/km` Wagon R, `₹12/km` Dzire, `₹15/km` Ertiga, `₹17/km` Kia Carens, `₹20/km` Innova Crysta, `₹24/km` Tata Winger, and local 4/8/12 hr slabs) are stored as `isOwnerApproved: false` and **not published** as active prices.
   - Obtain owner confirmation on exact base rates, minimum daily km, extra km/hour charges, driver allowance, night charges, and waiting terms before toggling `isOwnerApproved: true`.
6. **Optional Wedding & Event Transportation Service**: Currently excluded from navigation and routes pending owner confirmation.
7. **Vehicle Configurations & Real Fleet Photography**: Confirm actual Kia Carens & Tata Winger seating capacities, and supply real photographs of JUNED TRAVELS vehicles and premises for `/gallery` (replacing representative visuals listed in `docs/IMAGE_ASSET_MANIFEST.md`).
8. **Simplified Favicon Variant**: At `16×16` and `32×32`, the tagline text in the approved circular badge is small; confirm whether to keep the exact badge or approve a simplified mark-only favicon variant.
9. **Legal Policies Review**: Review `/privacy-policy`, `/terms-and-conditions`, and `/cancellation-policy` drafts with owner before publication.
10. **Developer Credit Spelling Check**: Section 30 specifies `Designed by NOR WEB` (`https://norweb.in`), whereas the final master line mentions `NOOR WEB` (`https://noorweb.in`). Currently set to `NOR WEB` (`https://norweb.in`) in `content/business/site-config.ts` — update in one place if `NOOR WEB` is preferred.
