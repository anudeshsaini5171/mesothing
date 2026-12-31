"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getBrowserAuthClient } from "@/lib/data";

export default function AuthConfirm({ tokenHash, type }: { tokenHash: string; type: string }) {
  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function verifyAndContinue() {
      const auth = getBrowserAuthClient();
      if (!auth) {
        if (active) setError("Login service is not configured. Please try again later.");
        return;
      }
      if (!tokenHash || type !== "recovery") {
        if (active) setError("This password reset link is incomplete or invalid. Please request a new link.");
        return;
      }

      const { error: verifyError } = await auth.auth.verifyOtp({
        token_hash: tokenHash,
        type: "recovery",
      });

      if (!active) return;
      if (verifyError) {
        setError("This password reset link has expired or was already used. Please request a new link.");
        return;
      }
      router.replace("/reset-password");
    }

    verifyAndContinue();
    return () => { active = false; };
  }, [router, tokenHash, type]);

  return (
    <main className="auth-shell">
      <section className="auth-content">
        <div className="auth-brand">meSothing<span>.</span></div>
        <p className="auth-eyebrow">SECURE ACCOUNT RECOVERY</p>
        <div className="auth-card">
          <div className="relative z-10 text-center">
            <p className="auth-kicker">PASSWORD RESET</p>
            <h1 className="auth-title">{error ? "Reset link issue" : "Verifying your link…"}</h1>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              {error || "Please wait. Your new password form is opening."}
            </p>
            {error && (
              <a className="auth-primary mt-6 inline-flex w-full justify-center" href="/forgot-password">
                REQUEST A NEW RESET LINK
              </a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
