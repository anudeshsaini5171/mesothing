"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrowserAuthClient } from "@/lib/data";

type Mode = "login" | "signup" | "forgot" | "reset";

const copy = {
  login: { title: "Welcome Back!", subtitle: "Your world is waiting. Sign in to continue.", button: "SIGN IN", foot: "New to meSothing?", link: "Create Account" },
  signup: { title: "Create Your Account", subtitle: "Join meSothing and make your experience personal.", button: "CREATE ACCOUNT", foot: "Already have an account?", link: "Sign In" },
  forgot: { title: "Reset Password", subtitle: "We’ll send you a secure password reset link.", button: "SEND RESET LINK", foot: "Remember your password?", link: "Sign In" },
  reset: { title: "Choose a New Password", subtitle: "Create a strong password for your account.", button: "UPDATE PASSWORD", foot: "Back to", link: "Sign In" },
};

export default function AuthPanel({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setError("");
    if (mode === "reset" && password !== confirmPassword) {
      setError("Passwords do not match. Please enter the same password in both fields.");
      return;
    }
    const auth = getBrowserAuthClient();
    if (!auth) {
      setError("Login service is not configured yet. Please try again later.");
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup" && otpSent) {
        const { error: verifyError } = await auth.auth.verifyOtp({ email: email.trim(), token: otp.trim(), type: "email" });
        if (verifyError) throw verifyError;
        router.replace("/?postLoginIntro=1");
        router.refresh();
      } else if (mode === "login") {
        const { error: authError } = await auth.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        router.replace("/?postLoginIntro=1");
        router.refresh();
      } else if (mode === "signup") {
        const { data, error: authError } = await auth.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: window.location.origin + "/?postLoginIntro=1" },
        });
        if (authError) throw authError;
        if (data.session) {
          router.replace("/?postLoginIntro=1");
          router.refresh();
        } else {
          setOtpSent(true);
          setMessage("We sent a 6-digit confirmation code to your email. Enter it below to verify your account.");
        }
      } else if (mode === "forgot") {
        const { error: authError } = await auth.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: window.location.origin + "/auth/confirm",
        });
        if (authError) throw authError;
        setMessage("If an account exists for this email, a password reset link has been sent.");
      } else {
        const { error: authError } = await auth.auth.updateUser({ password });
        if (authError) throw authError;
        setMessage("Your password has been updated. You can now sign in.");
        setPassword("");
        setConfirmPassword("");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function googleSignIn() {
    setError("");
    setMessage("");
    const auth = getBrowserAuthClient();
    if (!auth) {
      setError("Login service is not configured yet. Please try again later.");
      return;
    }
    setBusy(true);
    const { error: authError } = await auth.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin + "/?postLoginIntro=1" },
    });
    if (authError) {
      setError(authError.message);
      setBusy(false);
    }
  }

  const content = copy[mode];

  return (
    <main className="auth-shell">
      <div className="auth-orb auth-orb-one" />
      <div className="auth-orb auth-orb-two" />
      <div className="auth-noise" />
      <section className="auth-content">
        <Link href="/" className="auth-brand">meSothing<span>.</span></Link>
        <p className="auth-eyebrow">A BETTER DIGITAL EXPERIENCE</p>
        <div className="auth-card">
          <div className="auth-card-glow" />
          <div className="relative z-10">
            <div className="mb-7 text-center">
              <p className="auth-kicker">WELCOME TO MESOTHING</p>
              <h1 className="auth-title">{content.title}</h1>
              <p className="mt-2 text-sm leading-6 text-slate-300">{content.subtitle}</p>
            </div>
            <form onSubmit={submit} className="grid gap-4">
              {mode === "signup" && otpSent && <label className="auth-label">
                Email Verification Code
                <input className="auth-input" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Enter 6-digit code" />
              </label>}
              {mode !== "reset" && !otpSent && <label className="auth-label">
                Email Address
                <input className="auth-input" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
              </label>}
              {(mode === "login" || (mode === "signup" && !otpSent) || mode === "reset") && (
                <label className="auth-label">
                  {mode === "reset" ? "New Password" : "Password"}
                  <span className="auth-password-wrap">
                    <input className="auth-input pr-20" type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={mode === "reset" ? "Create a new password" : "Enter your password"} />
                    <button type="button" className="auth-show" onClick={() => setShowPassword((v) => !v)}>{showPassword ? "HIDE" : "SHOW"}</button>
                  </span>
                </label>
              )}
              {mode === "reset" && (
                <label className="auth-label">
                  Confirm New Password
                  <span className="auth-password-wrap">
                    <input className="auth-input pr-20" type={showPassword ? "text" : "password"} autoComplete="new-password" required minLength={8} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter your new password" />
                  </span>
                </label>
              )}
              {mode === "login" && <div className="flex justify-end text-xs"><Link href="/forgot-password" className="auth-link">Forgot Password?</Link></div>}
              <button className="auth-primary" type="submit" disabled={busy}>{busy ? "PLEASE WAIT…" : mode === "signup" && otpSent ? "VERIFY EMAIL" : content.button}<span aria-hidden="true"> →</span></button>
            </form>
            {mode === "login" && (
              <>
                <div className="auth-divider"><span>OR</span></div>
                <button className="auth-google" type="button" onClick={googleSignIn} disabled={busy}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.91 3.27-4.73 3.27-8.1Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.28-1.93-6.15-4.53H2.16v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.85 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.35-2.11V7.05H2.16A11 11 0 0 0 1 12c0 1.78.43 3.46 1.16 4.95l3.69-2.84Z"/><path fill="#EA4335" d="M12 5.36c1.62 0 3.07.56 4.21 1.67l3.16-3.16C17.45 2.1 14.97 1 12 1a11 11 0 0 0-9.84 6.05l3.69 2.84C6.72 7.29 9.14 5.36 12 5.36Z"/></svg>
                  Continue with Google
                </button>
              </>
            )}
            {message && <p role="status" className="auth-message">{message}</p>}
            {error && <p role="alert" className="auth-error">{error}</p>}
            {mode === "signup" && otpSent && <button type="button" className="auth-link mt-4 block w-full text-center text-xs" onClick={() => { setOtpSent(false); setOtp(""); setMessage(""); }}>Change email address</button>}
            <p className="mt-7 text-center text-sm text-slate-300">
              {content.foot}{" "}
              <Link className="auth-link font-semibold" href={mode === "login" ? "/signup" : "/login"}>{content.link}</Link>
            </p>
          </div>
        </div>
        <p className="mt-6 text-center text-xs tracking-wide text-slate-500">Secure • Simple • Personal</p>
        <Link href="/" className="auth-back">← Explore meSothing without signing in</Link>
      </section>
    </main>
  );
}
