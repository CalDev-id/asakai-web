# Asakai Media snapshot fallback

The public reader is disabled by default. Enable it only after the private R2 publisher, scoped read-only access and synchronization have been tested against a disposable bucket.

Set these server-side environment variables in the deployment environment

- ASAKAI_MEDIA_SNAPSHOT_ENABLED=1
- R2_ACCOUNT_ID and R2_BUCKET
- R2_READ_ACCESS_KEY_ID and R2_READ_SECRET_ACCESS_KEY

Use a separate read-only token scoped to the dedicated bucket. Never use NEXT_PUBLIC variables or commit credentials. Rebuild the frontend after changing the flag because the asset rewrite is selected at build time.

When enabled, public pages and image requests prefer the NUC origin. A network failure, timeout, HTTP 429 or 5xx allows fallback to the current signed and hash-verified snapshot. An origin 404 remains authoritative. A missing snapshot article returns a temporary error because the article may exist outside the 30-day window. Admin routes remain connected to the origin.

Successful origin responses have a bounded per-instance cache of at most 30 seconds. The origin reader uses request-time rendering when enabled. The snapshot pointer is refreshed every 10 seconds. Articles are filtered by publication time and images by their latest referencing article's expiry, including when synchronization stops. The existing Next image optimizer and any CDN can retain already cached images according to their cache policies. Review invalidation and test deletion behavior before enabling production.

The reader requires the updated exporter with image expiresAt and translation alternates. Standard and news sitemaps fall back to the current snapshot while the origin is unavailable. Older articles remain available through the origin when online. R2 object storage cleanup has a separate grace period. There is no live R2 verification or automatic synchronization in this code change. Verify cold reads, images, search, category pages and SEO while the origin is unreachable before enabling the flag in production.
