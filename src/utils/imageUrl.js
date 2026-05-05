// Backend base URL for media files (images, etc.)
// Strip trailing /api/v1/ to get the root: http://localhost:8000
const BACKEND_URL = 'http://localhost:8000';

/**
 * Ensures an image URL is absolute.
 * Django often returns relative paths like "/media/properties/img.jpg".
 * This helper prepends the backend origin when needed.
 */
export const getImageUrl = (url) => {
  if (!url) return null;
  // Already absolute (http:// or https://)
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  // Relative path — prepend backend URL
  return `${BACKEND_URL}${url.startsWith('/') ? '' : '/'}${url}`;
};
