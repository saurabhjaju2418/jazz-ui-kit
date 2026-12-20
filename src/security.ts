/* Jazz UI Kit — URL safety helpers.
   User-supplied URLs must never become javascript:/vbscript:/data:text/html
   links. safeUrl returns undefined for anything outside the allowlist,
   so React renders no href/src at all instead of a dangerous one. */

const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);
const SAFE_DATA_IMAGE = /^data:image\/(?:png|jpe?g|gif|webp|avif);base64,[a-z0-9+/=\s]+$/i;

/** Return the URL if safe to put in href/src, else undefined.
    Allows http/https/mailto/tel and relative URLs (#, /, ./, ../, plain
    paths). With allowDataImage, also raster data: images (never SVG,
    which can carry script). Control characters and whitespace-obfuscated
    schemes (" java\tscript:") are rejected. */
export function safeUrl(
  url: string | undefined | null,
  options: { allowDataImage?: boolean } = {},
): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed || /[\u0000-\u0020\u007f]/.test(trimmed)) return undefined;
  if (options.allowDataImage && SAFE_DATA_IMAGE.test(trimmed)) return trimmed;
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(trimmed);
  if (scheme) {
    return SAFE_PROTOCOLS.has(`${(scheme[1] ?? "").toLowerCase()}:`) ? trimmed : undefined;
  }
  // Protocol-relative URLs inherit the page scheme; require explicit https
  // for cross-origin assets instead of silently trusting the embedder.
  if (trimmed.startsWith("//")) return undefined;
  return trimmed;
}

/** Escape text for the rare places HTML strings are built (icons, demo). */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c] as string));
}
