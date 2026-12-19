 "use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, LoaderCircle } from "lucide-react";
import { authClient } from "@media/lib/auth-client";

export function AdminLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setPending(true);
    setError("");

    try {
      const result = await authClient.signIn.email({
        email: email.trim(),
        password,
        callbackURL: "/media/admin/",
      });

      if (result.error) {
        setError("Email atau kata sandi tidak sesuai.");
        return;
      }

      // Authentication changes should start a fresh document so no cached
      // pre-login route payload can be reused after the session changes.
      window.location.replace("/media/admin/");
    } catch {
      setError("Tidak dapat menghubungi layanan autentikasi. Coba lagi.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="admin-login-form" onSubmit={handleSubmit}>
      <label className="admin-login-label" htmlFor="admin-email">Email administrator</label>
      <input
        id="admin-email"
        className="admin-login-input"
        type="email"
        name="email"
        autoComplete="username"
        inputMode="email"
        maxLength={254}
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="nama@domain.com"
      />

      <label className="admin-login-label" htmlFor="admin-password">Kata sandi</label>
      <div className="admin-login-password">
        <input
          id="admin-password"
          className="admin-login-input"
          type={showPassword ? "text" : "password"}
          name="password"
          autoComplete="current-password"
          minLength={8}
          maxLength={128}
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Masukkan kata sandi"
        />
        <button type="button" className="admin-login-password-toggle" aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"} aria-pressed={showPassword} onClick={() => setShowPassword(value => !value)}>
          {showPassword ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}
        </button>
      </div>

      {error ? <p className="admin-login-error" role="alert">{error}</p> : null}

      <button className="admin-login-button" type="submit" disabled={pending}>
        {pending ? <LoaderCircle size={18} className="admin-login-spinner" aria-hidden="true" /> : null}
        {pending ? "Memeriksa..." : "Masuk"}
        {!pending ? <ArrowRight size={18} aria-hidden="true" /> : null}
      </button>
    </form>
  );
}
