import { useState } from "react";

const AUTH_API = "http://localhost:3000/auth";

export default function AuthPanel({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (mode === "register") {
        const registerResponse = await fetch(`${AUTH_API}/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const registerData = await registerResponse.json();

        if (!registerResponse.ok) {
          throw new Error(
            Array.isArray(registerData.message)
              ? registerData.message.join(", ")
              : registerData.message || "Registrasi gagal.",
          );
        }
      }

      const loginResponse = await fetch(`${AUTH_API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const loginData = await loginResponse.json();

      if (!loginResponse.ok) {
        throw new Error(
          Array.isArray(loginData.message)
            ? loginData.message.join(", ")
            : loginData.message || "Login gagal.",
        );
      }

      onAuthenticated(loginData.accessToken);
    } catch (requestError) {
      setError(requestError.message || "Tidak dapat terhubung ke backend.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-panel" id="auth-section">
      <span className="eyebrow">AKUN JEDABUANG</span>
      <h2>{mode === "login" ? "Selamat datang kembali" : "Buat akun baru"}</h2>
      <p>
        {mode === "login"
          ? "Masuk untuk mengelola daftar barang secara aman."
          : "Daftar dengan email dan password minimal 8 karakter."}
      </p>

      <form className="auth-form" onSubmit={submit}>
        <label htmlFor="auth-email">Email</label>
        <input
          id="auth-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <label htmlFor="auth-password">Password</label>
        <input
          id="auth-password"
          type="password"
          autoComplete={
            mode === "login" ? "current-password" : "new-password"
          }
          minLength={8}
          maxLength={72}
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button className="submit-button auth-submit" disabled={submitting}>
          {submitting
            ? "Memproses..."
            : mode === "login"
              ? "Login"
              : "Daftar dan login"}
        </button>
      </form>

      <button
        className="auth-toggle"
        type="button"
        onClick={() => {
          setError("");
          setMode(mode === "login" ? "register" : "login");
        }}
      >
        {mode === "login"
          ? "Belum punya akun? Daftar"
          : "Sudah punya akun? Login"}
      </button>
    </section>
  );
}
