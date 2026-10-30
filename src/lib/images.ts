/**
 * IMAGE PATH UTILITIES
 *
 * Kept separate from projects.ts so client components (like the gallery)
 * can use it without pulling all the project data into the browser bundle.
 */

/**
 * Get the thumbnail version of an image
 *
 * CONCEPT: scripts/optimize-images.mjs creates a smaller "-thumb" copy
 * of every photo, so we can derive its path instead of listing it in the JSON.
 * "/images/projects/chest.webp" becomes "/images/projects/chest-thumb.webp"
 */
export function getThumbnailUrl(url: string): string {
  // Only generated .webp images have thumbnails (e.g. not the placeholder)
  return url.endsWith('.webp') ? url.replace(/\.webp$/, '-thumb.webp') : url;
}
