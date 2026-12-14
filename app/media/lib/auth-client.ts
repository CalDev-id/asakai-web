import { createAuthClient } from "better-auth/react";

const authBaseURL = typeof window !== "undefined" ? window.location.origin : "https://asakai.id";

export const authClient = createAuthClient({
  baseURL: authBaseURL,
  basePath: "/media/api/auth",
});
