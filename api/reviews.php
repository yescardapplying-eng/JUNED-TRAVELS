<?php
/**
 * JUNED TRAVELS — Pure PHP Google Business Profile / Places Reviews Endpoint
 * Never exposes private API keys to frontend JavaScript.
 * Returns verified English reviews when credentials are configured, or empty pending state.
 */
header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: public, max-age=3600');

$configFile = __DIR__ . '/reviews-config.php';
$config = file_exists($configFile) ? include $configFile : [];

$gbpToken    = $config['GOOGLE_GBP_ACCESS_TOKEN'] ?? getenv('GOOGLE_GBP_ACCESS_TOKEN') ?: '';
$gbpAccount  = $config['GOOGLE_GBP_ACCOUNT_ID'] ?? getenv('GOOGLE_GBP_ACCOUNT_ID') ?: '';
$gbpLocation = $config['GOOGLE_GBP_LOCATION_ID'] ?? getenv('GOOGLE_GBP_LOCATION_ID') ?: '';

if ($gbpToken && $gbpAccount && $gbpLocation && function_exists('curl_init')) {
    $url = 'https://mybusiness.googleapis.com/v4/accounts/' . rawurlencode($gbpAccount)
         . '/locations/' . rawurlencode($gbpLocation) . '/reviews?pageSize=20';
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 6,
        CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $gbpToken],
    ]);
    $raw = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($code === 200 && $raw) {
        $data = json_decode($raw, true);
        $reviews = [];
        foreach (($data['reviews'] ?? []) as $idx => $r) {
            $comment = trim((string)($r['comment'] ?? ''));
            if ($comment === '') continue;
            $starMap = ['ONE' => 1, 'TWO' => 2, 'THREE' => 3, 'FOUR' => 4, 'FIVE' => 5];
            $reviews[] = [
                'id' => (string)($r['reviewId'] ?? "gbp-$idx"),
                'authorName' => (string)($r['reviewer']['displayName'] ?? 'Google User'),
                'rating' => $starMap[$r['starRating'] ?? 'FIVE'] ?? 5,
                'relativeTimeDescription' => substr((string)($r['createTime'] ?? ''), 0, 10),
                'text' => $comment,
            ];
            if (count($reviews) >= 8) break;
        }
        echo json_encode([
            'status' => 'connected',
            'source' => 'Google Business Profile',
            'averageRating' => $data['averageRating'] ?? null,
            'totalReviewCount' => $data['totalReviewCount'] ?? null,
            'reviews' => $reviews,
        ]);
        exit;
    }
}

$placesKey = $config['GOOGLE_PLACES_API_KEY'] ?? getenv('GOOGLE_PLACES_API_KEY') ?: '';
$placeId   = $config['GOOGLE_PLACE_ID'] ?? getenv('GOOGLE_PLACE_ID') ?: '';

if ($placesKey && $placeId && function_exists('curl_init')) {
    $url = 'https://places.googleapis.com/v1/places/' . rawurlencode($placeId) . '?languageCode=en';
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 6,
        CURLOPT_HTTPHEADER => [
            'X-Goog-Api-Key: ' . $placesKey,
            'X-Goog-FieldMask: rating,userRatingCount,reviews',
        ],
    ]);
    $raw = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($code === 200 && $raw) {
        $data = json_decode($raw, true);
        $reviews = [];
        foreach (($data['reviews'] ?? []) as $idx => $r) {
            $txt = trim((string)($r['originalText']['text'] ?? ''));
            if ($txt === '') continue;
            $reviews[] = [
                'id' => (string)($r['name'] ?? "place-$idx"),
                'authorName' => (string)($r['authorAttribution']['displayName'] ?? 'Google User'),
                'rating' => (int)($r['rating'] ?? 5),
                'relativeTimeDescription' => (string)($r['relativePublishTimeDescription'] ?? ''),
                'text' => $txt,
            ];
            if (count($reviews) >= 8) break;
        }
        echo json_encode([
            'status' => 'connected',
            'source' => 'Google',
            'averageRating' => $data['rating'] ?? null,
            'totalReviewCount' => $data['userRatingCount'] ?? null,
            'reviews' => $reviews,
        ]);
        exit;
    }
}

echo json_encode([
    'status' => 'pending_credentials',
    'source' => 'Google Business Profile',
    'averageRating' => null,
    'totalReviewCount' => null,
    'reviews' => [],
]);
