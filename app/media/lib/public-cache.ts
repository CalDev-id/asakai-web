"use client";

export async function invalidatePublicMediaCache(): Promise<boolean> {
  try {
    const response = await fetch("/api/media/revalidate", {
      method: "POST",
      cache: "no-store",
      credentials: "same-origin",
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) {
      console.warn("[MEDIA_CACHE_REVALIDATION] Request failed:", response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.warn("[MEDIA_CACHE_REVALIDATION] Request could not complete:", error);
    return false;
  }
}
