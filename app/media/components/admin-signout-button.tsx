 "use client";

import { useState } from "react";
import { LogOut, LoaderCircle } from "lucide-react";
import { authClient } from "@media/lib/auth-client";

export function AdminSignOutButton() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function signOut() {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const result = await authClient.signOut({});
      if (result.error) {
        setError("Gagal keluar. Periksa koneksi lalu coba lagi.");
        return;
      }
      // A full navigation clears the in-memory App Router cache after logout.
      window.location.replace("/media/login/");
    } catch {
      setError("Gagal keluar. Periksa koneksi lalu coba lagi.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="admin-signout-wrap">
      <button className="admin-signout" type="button" onClick={signOut} disabled={pending} aria-label={pending ? "Keluar..." : "Keluar"} title="Keluar">
        {pending ? <LoaderCircle size={14} /> : <LogOut size={14} />}
        <span className="admin-signout-label">{pending ? "Keluar..." : "Keluar"}</span>
      </button>
      {error ? <span className="admin-signout-error" role="alert">{error}</span> : null}
    </div>
  );
}
