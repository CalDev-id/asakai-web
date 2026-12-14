import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const mediaApiOrigin = (process.env.ASAKAI_MEDIA_API_ORIGIN || "https://asakaimedia.caldev.my.id").replace(/\/+$/, "");

export async function mediaServerFetch(path: string, init: RequestInit = {}) {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.getAll().map((cookie) => cookie.name + "=" + cookie.value).join("; ");
  const headers = new Headers(init.headers);
  headers.set("accept", "application/json");
  if (cookieHeader) headers.set("cookie", cookieHeader);

  return fetch(new URL(path, mediaApiOrigin), {
    ...init,
    headers,
    cache: "no-store",
  });
}

export async function requireMediaAdmin() {
  const response = await mediaServerFetch("/api/v1/admin/me");
  if (!response.ok) redirect("/media/login");
  const result = await response.json() as { user?: { id: string; name: string; email: string; role: "SUPER_ADMIN" | "ADMIN" } };
  if (!result.user) redirect("/media/login");
  return result.user;
}

export async function getMediaAdminData<T>(path: string): Promise<T> {
  const response = await mediaServerFetch("/api/v1/admin/" + path.replace(/^\/+/, ""));
  if (response.status === 401 || response.status === 403) redirect("/media/login");
  if (!response.ok) throw new Error("Layanan admin Asakai Media belum dapat dihubungi.");
  return response.json() as Promise<T>;
}
