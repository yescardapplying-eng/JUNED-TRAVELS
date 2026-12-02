import { NextResponse } from "next/server";
import type { GoogleReviewRecord } from "@/types";

export async function GET() {
  const gbpToken = process.env.GOOGLE_GBP_ACCESS_TOKEN;
  const gbpAccount = process.env.GOOGLE_GBP_ACCOUNT_ID;
  const gbpLocation = process.env.GOOGLE_GBP_LOCATION_ID;

  // Option A: Authorized Google Business Profile API (supports >= 8 genuine reviews)
  if (gbpToken && gbpAccount && gbpLocation) {
    try {
      const url = `https://mybusiness.googleapis.com/v4/accounts/${encodeURIComponent(
        gbpAccount
      )}/locations/${encodeURIComponent(gbpLocation)}/reviews?pageSize=20`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${gbpToken}` },
        next: { revalidate: 3600 },
      });
      if (res.ok) {
        const data = await res.json();
        const rawList = Array.isArray(data?.reviews) ? data.reviews : [];
        const reviews: GoogleReviewRecord[] = rawList
          .filter(
            (r: Record<string, unknown>) =>
              typeof r.comment === "string" && r.comment.trim().length > 0
          )
          .slice(0, 8)
          .map((r: Record<string, unknown>, idx: number) => ({
            id: String(r.reviewId || `gbp-${idx}`),
            authorName: String((r.reviewer as Record<string, unknown>)?.displayName || "Google User"),
            rating: Number(r.starRating === "FIVE" ? 5 : r.starRating === "FOUR" ? 4 : r.starRating === "THREE" ? 3 : r.starRating === "TWO" ? 2 : r.starRating === "ONE" ? 1 : 5),
            relativeTimeDescription: String(r.createTime || "").slice(0, 10),
            text: String(r.comment),
            profilePhotoUrl: (r.reviewer as Record<string, unknown>)?.profilePhotoUrl as string | undefined,
          }));

        return NextResponse.json({
          status: "connected",
          source: "Google Business Profile",
          averageRating: typeof data?.averageRating === "number" ? data.averageRating : null,
          totalReviewCount: typeof data?.totalReviewCount === "number" ? data.totalReviewCount : null,
          reviews,
        });
      }
    } catch {
      // Fall through safely without exposing credentials
    }
  }

  // Option B: Google Places API v1 / Details (standard API returns max 5 reviews)
  const placesKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (placesKey && placeId) {
    try {
      const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`;
      const res = await fetch(url, {
        headers: {
          "X-Goog-Api-Key": placesKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
        next: { revalidate: 3600 },
      });
      if (res.ok) {
        const data = await res.json();
        const rawList = Array.isArray(data?.reviews) ? data.reviews : [];
        const reviews: GoogleReviewRecord[] = rawList
          .filter(
            (r: Record<string, unknown>) =>
              typeof (r.originalText as Record<string, unknown>)?.text === "string"
          )
          .slice(0, 8)
          .map((r: Record<string, unknown>, idx: number) => ({
            id: String(r.name || `place-${idx}`),
            authorName: String(
              (r.authorAttribution as Record<string, unknown>)?.displayName || "Google User"
            ),
            rating: Number(r.rating || 5),
            relativeTimeDescription: String(r.relativePublishTimeDescription || ""),
            text: String((r.originalText as Record<string, unknown>)?.text || ""),
            profilePhotoUrl: (r.authorAttribution as Record<string, unknown>)?.photoUri as
              | string
              | undefined,
            authorUri: (r.authorAttribution as Record<string, unknown>)?.uri as string | undefined,
          }));

        return NextResponse.json({
          status: "connected",
          source: "Google",
          averageRating: typeof data?.rating === "number" ? data.rating : null,
          totalReviewCount: typeof data?.userRatingCount === "number" ? data.userRatingCount : null,
          reviews,
        });
      }
    } catch {
      // Safe fallback
    }
  }

  // Unconfigured / Pending Credentials — return empty verified state (never fabricate reviews)
  return NextResponse.json({
    status: "pending_credentials",
    source: "Google Business Profile",
    averageRating: null,
    totalReviewCount: null,
    reviews: [],
  });
}
