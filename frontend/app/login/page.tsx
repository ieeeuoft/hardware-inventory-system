"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../auth/AuthContext";

export default function LoginPage() {
  const auth = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 401) setError("Invalid email or password.");
        else if (response.status === 403) setError("Account is not activated.");
        else setError(data.error || data.message || "Login failed.");
        return;
      }
      auth.login(data.token);
      router.replace("/");
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <Link className="login-brand" href="/" aria-label="IEEE UofT inventory">
          <Image
            src="/ieee-logo.svg"
            alt=""
            width={44}
            height={44}
            priority
          />
          <span>IEEE UofT</span>
        </Link>

        <div className="login-heading">
          <div className="eyebrow">HARDWARE INVENTORY SYSTEM</div>
          <h1 id="login-title">Welcome back</h1>
          <p>Sign in to your inventory workspace.</p>
        </div>

        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="field">
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </label>
          <label className="field">
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          <button
            className="button primary login-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="login-footer">IEEE UofT · Hardware Inventory System</p>
      </section>
    </main>
  );
}
