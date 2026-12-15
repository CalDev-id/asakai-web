 "use client";

import { useState, type FormEvent } from "react";
import { LoaderCircle, LockKeyhole, UserCheck, UserPlus, UserX } from "lucide-react";
import { invalidateAdminData } from "@media/lib/admin-data";

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN";
  disabledAt: string | null;
  createdAt: string;
};

export function AdminUserManager({ users: initialUsers }: { users: AdminUser[] }) {
  const [users, setUsers] = useState(initialUsers);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState("");
  const [message, setMessage] = useState("");

  async function createUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending("create");
    setMessage("");
    try {
      const response = await fetch("/media/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const result = await response.json() as { user?: AdminUser; error?: string };
      if (!response.ok || !result.user) {
        setMessage(result.error ?? "Akun Admin gagal dibuat.");
        return;
      }
      setUsers((current) => [result.user!, ...current]);
      invalidateAdminData("users");
      setName("");
      setEmail("");
      setPassword("");
      setMessage("Akun Admin berhasil dibuat.");
    } catch {
      setMessage("Layanan pengguna tidak dapat dihubungi.");
    } finally {
      setPending("");
    }
  }

  async function toggleUser(user: AdminUser) {
    if (pending) return;
    setPending(user.id);
    setMessage("");
    try {
      const response = await fetch("/media/api/admin/users/" + encodeURIComponent(user.id), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ disabled: !user.disabledAt }),
      });
      const result = await response.json() as { user?: AdminUser; error?: string };
      if (!response.ok || !result.user) {
        setMessage(result.error ?? "Status akun gagal diperbarui.");
        return;
      }
      setUsers((current) => current.map((item) => item.id === user.id ? result.user! : item));
      invalidateAdminData("users");
      setMessage(user.disabledAt ? "Akun Admin diaktifkan." : "Akun Admin dinonaktifkan.");
    } catch {
      setMessage("Layanan pengguna tidak dapat dihubungi.");
    } finally {
      setPending("");
    }
  }

  async function resetPassword(user: AdminUser) {
    const nextPassword = window.prompt("Masukkan password baru untuk " + user.email + " (minimal 8 karakter):");
    if (nextPassword === null) return;
    if (nextPassword.length < 8 || nextPassword.length > 128) {
      setMessage("Password harus terdiri dari 8–128 karakter.");
      return;
    }
    if (pending) return;
    setPending(user.id);
    setMessage("");
    try {
      const response = await fetch("/media/api/admin/users/" + encodeURIComponent(user.id), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: nextPassword }),
      });
      const result = await response.json() as { error?: string };
      if (response.ok) invalidateAdminData("users");
      setMessage(response.ok ? "Password Admin berhasil diperbarui dan sesi lamanya dicabut." : result.error ?? "Password gagal diperbarui.");
    } catch {
      setMessage("Layanan pengguna tidak dapat dihubungi.");
    } finally {
      setPending("");
    }
  }

  return (
    <div className="admin-user-management">
      <form className="admin-panel admin-user-create" onSubmit={createUser}>
        <div className="admin-section-heading">
          <div><p className="admin-form-eyebrow">ADMIN ACCESS</p><h2>Buat akun Admin</h2></div>
          <UserPlus size={20} />
        </div>
        <div className="admin-user-create-grid">
          <div className="admin-form-field"><label htmlFor="new-admin-name">Nama</label><input id="new-admin-name" className="admin-input" value={name} onChange={(event) => setName(event.target.value)} minLength={2} maxLength={120} required /></div>
          <div className="admin-form-field"><label htmlFor="new-admin-email">Email</label><input id="new-admin-email" className="admin-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={254} required /></div>
          <div className="admin-form-field"><label htmlFor="new-admin-password">Password awal</label><input id="new-admin-password" className="admin-input" type="password" value={password} onChange={(event) => setPassword(event.target.value)} minLength={8} maxLength={128} required /><span className="admin-field-hint">Minimal 8 karakter.</span></div>
        </div>
        <div className="admin-category-card-footer">
          <span className="admin-category-feedback">{message}</span>
          <button className="admin-button admin-button-primary" type="submit" disabled={pending !== ""}>
            {pending === "create" ? <LoaderCircle size={14} /> : <UserPlus size={14} />}
            {pending === "create" ? "Membuat..." : "Buat Admin"}
          </button>
        </div>
      </form>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Administrator</th><th>Status</th><th>Dibuat</th><th>Pengelolaan</th></tr></thead>
          <tbody>
            {users.map((user) => {
              const busy = pending === user.id;
              return (
                <tr key={user.id}>
                  <td><strong className="admin-table-title">{user.name}</strong><span className="admin-table-subtitle">{user.email}</span></td>
                  <td><span className={"admin-status-pill " + (user.disabledAt ? "" : "published")}>{user.disabledAt ? "Nonaktif" : "Aktif"}</span></td>
                  <td>{new Date(user.createdAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}</td>
                  <td>
                    <div className="admin-user-actions">
                      <button className="admin-icon-link" type="button" title="Atur ulang password" onClick={() => void resetPassword(user)} disabled={busy}><LockKeyhole size={15} /></button>
                      <button className="admin-icon-link" type="button" title={user.disabledAt ? "Aktifkan akun" : "Nonaktifkan akun"} onClick={() => void toggleUser(user)} disabled={busy}>
                        {busy ? <LoaderCircle size={15} /> : user.disabledAt ? <UserCheck size={15} /> : <UserX size={15} />}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {users.length === 0 ? <tr><td colSpan={4} className="admin-table-empty">Belum ada akun Admin tambahan.</td></tr> : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
