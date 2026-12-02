import NextImage, { type ImageProps } from "next/image";

/**
 * Wrapper around Next.js Image that bypasses raster proxy for vector .svg assets
 * while preserving full AVIF/WebP optimization for raster .webp/.png/.jpg assets.
 */
export function SmartImage({ src, unoptimized, ...props }: ImageProps) {
  const isSvg = typeof src === "string" && src.toLowerCase().endsWith(".svg");
  return <NextImage src={src} unoptimized={unoptimized ?? isSvg} {...props} />;
}
