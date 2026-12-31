"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getBrowserAuthClient } from "@/lib/data";

export default function AuthConfirm({ tokenHash, type }: { tokenHash: string; type: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function continueToReset() {
    setError("");
    const auth = getBrowserAuthClient();
    if (!auth) {
      setError("Login service is not configured. Please try again later.");
      return;
    }
    if (!tokenHash || type !== "recovery") {
      setError("This password reset link is incomplete or invalid. Please request a new link.");
      return;
    }
    setBusy(true);
    const { error: verifyError } = await auth.auth.verifyOtp({
      token_hash: tokenHash,
      type: "recovery",
    });
    setBusy(false);
    if (verifyError) {
      setError("This password reset link has expired or was already used. Please request a new link.");
      return;
    }
    router.replace("/reset-password");
  }

  return (
    <main className="auth-shell">
      <section className="auth-content">
        <div className="auth-brand">meSothing<span>.</span></div>
        <p className="auth-eyebrow">SECURE ACCOUNT RECOVERY</p>
        <div className="auth-card">
          <div className="relative z-10">
            <div className="mb-7 text-center">
              <p className="auth-kicker">PASSWORD RESET</p>
              <h1 className="auth-title">Continue securely</h1>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Tap below to verify this email link and choose a new password.
              </p>
            </div>
            <button className="auth-primary w-full" type="button" onClick={continueToReset} disabled={busy || !tokenHash}>
              {busy ? "VERIFYING…" : "CONTINUE TO RESET PASSWORD"}
              <span aria-hidden="true"> →</span>
            </button>
            {error && <p role="alert" className="auth-error mt-4">{error}</p>}
            {!tokenHash && <p role="alert" className="auth-error mt-4">Reset link details are missing. Please request a new link.</p>}
          </div>
        </div>
      </section>
    </main>
  );
}
