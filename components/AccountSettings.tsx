"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrowserAuthClient } from "@/lib/data";
import ThemeSelector from "@/components/ThemeSelector";

type AccountUser = {
  id: string;
  email?: string;
  email_confirmed_at?: string;
  created_at?: string;
  user_metadata?: Record<string, unknown>;
};

export default function AccountSettings() {
  const router = useRouter();
  const [user, setUser] = useState<AccountUser | null>(null);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const auth = getBrowserAuthClient();
    if (!auth) { router.replace("/login"); return; }
    auth.auth.getUser().then(({ data, error: authError }) => {
      if (!active) return;
      if (authError || !data.user) { router.replace("/login"); return; }
      const current = data.user as AccountUser;
      setUser(current);
      setName(String(current.user_metadata?.full_name ?? current.user_metadata?.name ?? ""));
      setMobile(String(current.user_metadata?.phone ?? ""));
      setNewEmail(current.email ?? "");
    });
    const { data: { subscription } } = auth.auth.onAuthStateChange((_event, session) => {
      if (!session) router.replace("/login");
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, [router]);

  function feedback(ok: string, problem = "") {
    setMessage(ok);
    setError(problem);
  }

  async function saveDetails(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const auth = getBrowserAuthClient();
    if (!auth) return;
    setBusy("details"); feedback("");
    const { data, error: updateError } = await auth.auth.updateUser({
      data: { full_name: name.trim(), phone: mobile.trim() },
    });
    setBusy("");
    if (updateError) return feedback("", updateError.message);
    if (data.user) setUser(data.user as AccountUser);
    feedback("Your personal details have been updated.");
  }

  async function changeEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const auth = getBrowserAuthClient();
    if (!auth || !user?.email) return;
    const target = newEmail.trim().toLowerCase();
    if (!target || target === user.email.toLowerCase()) return feedback("", "Enter a different email address.");
    setBusy("email"); feedback("");
    const { error: updateError } = await auth.auth.updateUser({ email: target });
    setBusy("");
    if (updateError) return feedback("", updateError.message);
    feedback("Email change requested. Open the verification email sent to the new address to confirm the change.");
  }

  async function changePassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const auth = getBrowserAuthClient();
    if (!auth || !user?.email) return;
    if (newPassword.length < 8) return feedback("", "New password must be at least 8 characters.");
    setBusy("password"); feedback("");
    const { error: verifyError } = await auth.auth.signInWithPassword({
      email: user.email,
      password: currentPassword,
    });
    if (verifyError) {
      setBusy("");
      return feedback("", "Current password is incorrect. Please check it and try again.");
    }
    const { error: updateError } = await auth.auth.updateUser({ password: newPassword });
    setBusy("");
    if (updateError) return feedback("", updateError.message);
    setCurrentPassword("");
    setNewPassword("");
    feedback("Your password has been changed successfully.");
  }

  async function resendVerification() {
    const auth = getBrowserAuthClient();
    if (!auth || !user?.email) return;
    setBusy("verify"); feedback("");
    const { error: resendError } = await auth.auth.resend({ type: "signup", email: user.email });
    setBusy("");
    if (resendError) return feedback("", resendError.message);
    feedback("A new verification email has been sent. Please check your inbox and spam folder.");
  }

  async function signOutEverywhere() {
    const auth = getBrowserAuthClient();
    if (!auth) return;
    setBusy("signout"); feedback("");
    const { error: signOutError } = await auth.auth.signOut({ scope: "global" });
    setBusy("");
    if (signOutError) return feedback("", signOutError.message);
    router.replace("/login");
    router.refresh();
  }

  if (!user) return <main className="dashboard-loading">Loading your account…</main>;
  const verified = Boolean(user.email_confirmed_at);

  return (
    <main className="dashboard-shell">
      <div className="dashboard-glow dashboard-glow-a" />
      <div className="dashboard-glow dashboard-glow-b" />
      <div className="dashboard-wrap">
        <header className="dashboard-nav">
          <Link href="/dashboard" className="dashboard-brand">meSothing<span>.</span></Link>
          <Link href="/dashboard" className="rounded-full border border-gold/40 px-4 py-2 text-sm text-gold hover:bg-gold/10">← Dashboard</Link>
        </header>

        <section className="dashboard-hero">
          <div>
            <p className="dashboard-eyebrow">ACCOUNT & SECURITY</p>
            <h1>My <em>Profile.</em></h1>
            <p className="dashboard-email">{user.email}</p>
            <p className="dashboard-intro">Manage your personal details, sign-in information and account security.</p>
          </div>
          <span className="rounded-full border border-gold/40 px-4 py-2 text-xs tracking-wide text-gold">{verified ? "EMAIL VERIFIED" : "EMAIL NOT VERIFIED"}</span>
        </section>

        {(message || error) && <div role={error ? "alert" : "status"} className={error ? "my-5 border border-red-400/40 bg-red-400/10 p-4 text-sm text-red-200" : "my-5 border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-100"}>{error || message}</div>}

        <div className="mb-5 rounded-2xl border border-gold/25 bg-white/[.035] p-5 sm:p-7"><p className="dashboard-eyebrow">05 / APPEARANCE</p><h2 className="mb-2 mt-2 text-2xl">Theme preference</h2><p className="mb-4 text-sm text-neutral-400">Choose how meSothing looks on this device. Your choice stays personal to you.</p><ThemeSelector /></div>

        <div className="grid gap-5 lg:grid-cols-2">
          <section className="rounded-2xl border border-gold/25 bg-white/[.035] p-5 sm:p-7">
            <p className="dashboard-eyebrow">01 / PERSONAL DETAILS</p>
            <h2 className="mb-5 mt-2 text-2xl">Your information</h2>
            <form onSubmit={saveDetails} className="grid gap-4">
              <label className="grid gap-2 text-sm text-neutral-300">Full name
                <input className="input" value={name} onChange={e => setName(e.target.value)} maxLength={80} placeholder="Enter your full name" />
              </label>
              <label className="grid gap-2 text-sm text-neutral-300">Mobile number
                <input className="input" type="tel" value={mobile} onChange={e => setMobile(e.target.value)} maxLength={20} placeholder="Enter your mobile number" />
              </label>
              <label className="grid gap-2 text-sm text-neutral-300">Registered email
                <input className="input opacity-75" value={user.email ?? ""} readOnly />
              </label>
              <button className="btn w-full sm:w-fit" disabled={busy !== ""}>{busy === "details" ? "Saving…" : "Save details"}</button>
            </form>
          </section>

          <section className="rounded-2xl border border-gold/25 bg-white/[.035] p-5 sm:p-7">
            <p className="dashboard-eyebrow">02 / EMAIL SETTINGS</p>
            <h2 className="mb-2 mt-2 text-2xl">Change email</h2>
            <p className="mb-5 text-sm leading-6 text-neutral-400">Your new email address will become active after you complete the verification steps sent by email.</p>
            <form onSubmit={changeEmail} className="grid gap-4">
              <label className="grid gap-2 text-sm text-neutral-300">New email address
                <input className="input" type="email" required value={newEmail} onChange={e => setNewEmail(e.target.value)} placeholder="Enter new email address" />
              </label>
              <button className="btn w-full sm:w-fit" disabled={busy !== ""}>{busy === "email" ? "Sending…" : "Request email change"}</button>
            </form>
            {!verified && <div className="mt-6 border-t border-white/10 pt-5"><p className="mb-3 text-sm text-amber-200">Your current email is not verified yet.</p><button type="button" className="text-sm text-gold underline underline-offset-4" onClick={resendVerification} disabled={busy !== ""}>{busy === "verify" ? "Sending…" : "Resend verification email"}</button></div>}
          </section>

          <section className="rounded-2xl border border-gold/25 bg-white/[.035] p-5 sm:p-7">
            <p className="dashboard-eyebrow">03 / PASSWORD & SIGN-IN</p>
            <h2 className="mb-2 mt-2 text-2xl">Change password</h2>
            <p className="mb-5 text-sm leading-6 text-neutral-400">Confirm your current password before choosing a new one. Use at least 8 characters.</p>
            <form onSubmit={changePassword} className="grid gap-4">
              <label className="grid gap-2 text-sm text-neutral-300">Current password
                <input className="input" type="password" autoComplete="current-password" required value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} />
              </label>
              <label className="grid gap-2 text-sm text-neutral-300">New password
                <input className="input" type="password" autoComplete="new-password" minLength={8} required value={newPassword} onChange={e => setNewPassword(e.target.value)} />
              </label>
              <button className="btn w-full sm:w-fit" disabled={busy !== ""}>{busy === "password" ? "Updating…" : "Update password"}</button>
            </form>
            <Link href="/forgot-password" className="mt-5 inline-block text-sm text-gold underline underline-offset-4">Forgot your current password?</Link>
          </section>

          <section className="rounded-2xl border border-gold/25 bg-white/[.035] p-5 sm:p-7">
            <p className="dashboard-eyebrow">04 / ACCOUNT SECURITY</p>
            <h2 className="mb-2 mt-2 text-2xl">Security options</h2>
            <p className="mb-5 text-sm leading-6 text-neutral-400">Sign out from this device or end active sessions on your other devices too.</p>
            <button type="button" onClick={signOutEverywhere} disabled={busy !== ""} className="dashboard-signout-all rounded-full border border-red-300/40 px-5 py-3 text-sm text-red-200 hover:bg-red-400/10 disabled:opacity-50">{busy === "signout" ? "Signing out…" : "Sign out from all devices"}</button>
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-sm font-semibold">Account deletion</p>
              <p className="mt-2 text-sm leading-6 text-neutral-400">You can submit a request to delete your account and associated personal data.</p>
              <Link href="/request-data-deletion" className="mt-3 inline-block text-sm text-gold underline underline-offset-4">Request account deletion</Link>
            </div>
          </section>
        </div>

        <footer className="dashboard-footer"><span>meSothing<span className="dashboard-dot">.</span></span><p>Secure • Simple • Personal</p><Link href="/dashboard">Back to dashboard</Link></footer>
      </div>
    </main>
  );
}
