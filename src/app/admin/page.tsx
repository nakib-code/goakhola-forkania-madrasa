"use client";

import {
  CheckCircle2,
  Copy,
  KeyRound,
  Link2,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { tl, useLanguage } from "@/providers/language-provider";

interface ConnectionState {
  authenticated: boolean;
  email: string | null;
  paired?: boolean;
  setupEnabled?: boolean;
  requiresLogin?: boolean;
  requiresSetupToken?: boolean;
  connection: {
    apiBaseUrl: string;
    schoolId: number;
    hasConnectionKey: boolean;
    keyPreview: string;
  } | null;
  live: {
    school: { id: number; name: string; code: string; logo: string | null };
    admissionFee: number;
    hasOnlineAdmission: boolean;
    activeClassesCount: number;
  } | null;
}

export default function LandingAdminPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [state, setState] = useState<ConnectionState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Login form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showKeyRecovery, setShowKeyRecovery] = useState(false);
  const [rotatedKey, setRotatedKey] = useState("");
  const [submittingLogin, setSubmittingLogin] = useState(false);

  // Connection form
  const [apiBaseUrl, setApiBaseUrl] = useState("");
  const [schoolId, setSchoolId] = useState("");
  const [connectionKey, setConnectionKey] = useState("");
  const [setupToken, setSetupToken] = useState("");
  const [savingConnection, setSavingConnection] = useState(false);
  const [copiedEnv, setCopiedEnv] = useState(false);

  const handleCopyEnvSnippet = async () => {
    const snippet = [
      `BACKEND_API_URL=${apiBaseUrl || state?.connection?.apiBaseUrl || "https://api.yourmanagement.com/api/v1"}`,
      `SCHOOL_ID=${schoolId || state?.connection?.schoolId || "1"}`,
      `WEBSITE_CONNECTION_KEY=${connectionKey.trim() || "<paste-your-mos_live_key-here>"}`,
      "LANDING_SESSION_SECRET=<generate-a-random-32-char-secret>",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedEnv(true);
      setTimeout(() => setCopiedEnv(false), 2000);
    } catch {
      setError(
        tl(
          ".env স্নিপেট ক্লিপবোর্ডে কপি করা যায়নি",
          "Failed to copy .env snippet to clipboard",
        ),
      );
    }
  };

  const loadState = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/connection", { cache: "no-store" });
      const json = await res.json();
      const data = json.data as ConnectionState;
      setState(data);
      if (data.connection) {
        setApiBaseUrl(data.connection.apiBaseUrl);
        setSchoolId(String(data.connection.schoolId));
      }
    } catch {
      setError(
        tl("কানেকশন তথ্য লোড করা যায়নি", "Failed to load connection state"),
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/connection", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (!active) return;
        const data = json.data as ConnectionState;
        setState(data);
        if (data.connection) {
          setApiBaseUrl(data.connection.apiBaseUrl);
          setSchoolId(String(data.connection.schoolId));
        }
      })
      .catch(() => {
        if (active)
          setError(
            tl("কানেকশন তথ্য লোড করা যায়নি", "Failed to load connection state"),
          );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmittingLogin(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          ...(rotatedKey.trim() ? { connectionKey: rotatedKey.trim() } : {}),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(
          json?.message ||
            tl("ইমেইল অথবা পাসওয়ার্ড সঠিক নয়", "Invalid email or password"),
        );
        return;
      }
      setPassword("");
      setRotatedKey("");
      setShowKeyRecovery(false);
      setSuccess(tl("সফলভাবে সাইন ইন হয়েছে", "Signed in successfully"));
      await loadState();
      router.refresh();
    } catch {
      setError(tl("সাইন ইন করা যায়নি", "Failed to sign in"));
    } finally {
      setSubmittingLogin(false);
    }
  };

  const handleSaveConnection = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSavingConnection(true);
    try {
      const res = await fetch("/api/admin/connection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiBaseUrl,
          schoolId: Number(schoolId),
          connectionKey: connectionKey.trim() || undefined,
          ...(setupToken.trim() ? { setupToken: setupToken.trim() } : {}),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(
          json?.message ||
            tl("সংযোগ যাচাই ব্যর্থ হয়েছে", "Connection test failed"),
        );
        return;
      }
      setConnectionKey("");
      setSuccess(
        json?.message || tl("সফলভাবে সংযুক্ত হয়েছে!", "Connected successfully!"),
      );
      await loadState();
      router.refresh();
    } catch {
      setError(
        tl(
          "সংযোগ যাচাই ও সংরক্ষণ করা যায়নি",
          "Failed to test and save connection",
        ),
      );
    } finally {
      setSavingConnection(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setSuccess(null);
    setError(null);
    await loadState();
  };

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center px-4 py-16">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          {t("কানেকশন ড্যাশবোর্ড লোড হচ্ছে...", "Loading connection dashboard...")}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[75vh] bg-muted/20 px-4 py-12">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {t("ওয়েবসাইট কানেকশন পোর্টাল", "Website Connection Portal")}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
              {t("স্কুল ম্যানেজমেন্ট সংযোগ", "School Management Connection")}
            </h1>
          </div>
          {state?.authenticated && (
            <Button
              type="button"
              variant="outline"
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              {t("সাইন আউট", "Sign Out")}
            </Button>
          )}
        </div>

        {error && (
          <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {/* Case 0: Production setup disabled (missing bootstrap credentials) */}
        {state?.setupEnabled === false && !state?.authenticated ? (
          <div className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-6 shadow-sm md:p-8">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div className="space-y-2">
                <h2 className="font-semibold text-amber-950">
                  {t(
                    "প্রাথমিক সেটআপ নিষ্ক্রিয় আছে",
                    "Initial setup disabled: configure environment variables",
                  )}
                </h2>
                <p className="text-sm text-amber-900">
                  {t(
                    "প্রোডাকশন নিরাপত্তার জন্য আন-অথেন্টিকেটেড প্রাথমিক পেয়ারিং বন্ধ রয়েছে। আপনার হোস্টিং এনভায়রনমেন্টে LANDING_ADMIN_EMAIL ও LANDING_ADMIN_PASSWORD (অথবা সরাসরি BACKEND_API_URL, SCHOOL_ID, WEBSITE_CONNECTION_KEY এবং LANDING_SESSION_SECRET) কনফিগার করে রিডিপ্লয় করুন।",
                    "Unauthenticated initial pairing is disabled in production for security. Configure LANDING_ADMIN_EMAIL and LANDING_ADMIN_PASSWORD (or pre-configure BACKEND_API_URL, SCHOOL_ID, WEBSITE_CONNECTION_KEY, and LANDING_SESSION_SECRET) in your deployment environment variables and redeploy.",
                  )}
                </p>
              </div>
            </div>
          </div>
        ) : (state?.requiresLogin || state?.paired) && !state?.authenticated ? (
          /* Case 1: Paired OR pre-pairing env admin auth -> Email + Password Login */
          <form
            onSubmit={handleLogin}
            className="space-y-5 rounded-2xl border bg-background p-6 shadow-sm md:p-8"
          >
            <div className="flex items-center gap-2.5 border-b pb-4">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <div>
                <h2 className="font-semibold">
                  {t("ল্যান্ডিং ওয়েবসাইট অ্যাডমিন লগইন", "Landing Website Admin Login")}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {t(
                    "আপনার স্কুল ম্যানেজমেন্ট সেটিংসে নির্ধারিত ল্যান্ডিং অ্যাডমিন ইমেইল ও পাসওয়ার্ড দিয়ে সাইন ইন করুন।",
                    "Sign in with the Landing Admin Email & Password configured in your School Management Settings.",
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="admin-email" className="text-sm font-medium">
                {t("অ্যাডমিন ইমেইল", "Admin Email")}
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="webadmin@madrasa.edu.bd"
                className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="admin-password" className="text-sm font-medium">
                {t("অ্যাডমিন পাসওয়ার্ড", "Admin Password")}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t(
                  "আপনার ল্যান্ডিং অ্যাডমিন পাসওয়ার্ড লিখুন",
                  "Enter your landing admin password",
                )}
                className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setShowKeyRecovery((prev) => !prev)}
                className="text-xs font-medium text-primary hover:underline"
              >
                {showKeyRecovery
                  ? t("রোটেট করা কানেকশন কী লুকান", "Hide rotated connection key field")
                  : t(
                      "ম্যানেজমেন্ট ড্যাশবোর্ডে কানেকশন কী পরিবর্তন করেছেন? এখানে আপডেট করুন",
                      "Connection key rotated in Management Dashboard? Update it here",
                    )}
              </button>

              {showKeyRecovery && (
                <div className="space-y-1.5 rounded-xl border bg-muted/30 p-3.5">
                  <label
                    htmlFor="rotated-connection-key"
                    className="text-xs font-medium"
                  >
                    {t("নতুন ওয়েবসাইট কানেকশন কী", "New Website Connection Key")}
                  </label>
                  <input
                    id="rotated-connection-key"
                    type="password"
                    value={rotatedKey}
                    onChange={(e) => setRotatedKey(e.target.value)}
                    placeholder="mos_live_..."
                    className="h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <p className="text-[11px] text-muted-foreground">
                    {t(
                      "School Settings → External Website থেকে নতুন কী পেস্ট করুন। আপনার ইমেইল ও পাসওয়ার্ড যাচাই হলে এটি স্বয়ংক্রিয়ভাবে সংরক্ষিত হবে।",
                      "Paste the newly rotated key from School Settings → External Website. It will be saved automatically once your email & password are verified.",
                    )}
                  </p>
                </div>
              )}
            </div>

            <Button
              type="submit"
              disabled={submittingLogin}
              className="h-11 w-full gap-2 rounded-xl"
            >
              {submittingLogin ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <KeyRound className="h-4 w-4" />
              )}
              {submittingLogin
                ? t("যাচাই হচ্ছে...", "Verifying...")
                : t("সাইন ইন করুন", "Sign In")}
            </Button>
          </form>
        ) : (
          /* Case 2: Initial Pairing OR Authenticated Connection Dashboard */
          <div className="space-y-6">
            {state?.live && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                    <div>
                      <p className="text-sm font-semibold text-emerald-950">
                        {t("সংযুক্ত:", "Connected to")} {state.live.school.name} (
                        {state.live.school.code})
                      </p>
                      <p className="text-xs text-emerald-800">
                        {t("লগইন ইমেইল:", "Signed in as")} {state.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href="/admission/apply"
                      className="rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground"
                    >
                      {t("ভর্তি ফর্ম খুলুন", "Open Admission Form")}
                    </Link>
                    <Link
                      href="/admission/track"
                      className="rounded-lg border bg-background px-3.5 py-2 text-xs font-semibold"
                    >
                      {t("ট্র্যাক পেজ", "Track Page")}
                    </Link>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-background/90 p-3.5">
                    <p className="text-[11px] uppercase text-muted-foreground">
                      {t("অনলাইন ভর্তি", "Online Admission")}
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {state.live.hasOnlineAdmission
                        ? t("চালু আছে", "Enabled")
                        : t("বন্ধ আছে", "Disabled")}
                    </p>
                  </div>
                  <div className="rounded-xl bg-background/90 p-3.5">
                    <p className="text-[11px] uppercase text-muted-foreground">
                      {t("ভর্তি ফি", "Admission Fee")}
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      ৳{state.live.admissionFee.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-xl bg-background/90 p-3.5">
                    <p className="text-[11px] uppercase text-muted-foreground">
                      {t("সক্রিয় শ্রেণি", "Active Classes")}
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {t(
                        `${state.live.activeClassesCount}টি শ্রেণি সিংক হয়েছে`,
                        `${state.live.activeClassesCount} classes synced`,
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSaveConnection}
              className="space-y-5 rounded-2xl border bg-background p-6 shadow-sm md:p-8"
            >
              <div className="flex items-center gap-2.5 border-b pb-4">
                <Link2 className="h-5 w-5 text-primary" />
                <div>
                  <h2 className="font-semibold">
                    {state?.paired
                      ? t("ব্যাকএন্ড সংযোগ হালনাগাদ করুন", "Update Backend Connection")
                      : t("প্রাথমিক ওয়েবসাইট সংযোগ", "Initial Website Pairing")}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {t(
                      "Management Dashboard → Settings → External Website থেকে Backend API URL, School ID এবং Website Connection Key পেস্ট করুন।",
                      "Paste the Backend API URL, School ID, and Website Connection Key from Management Dashboard → Settings → External Website.",
                    )}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="apiBaseUrl" className="text-sm font-medium">
                  {t("ব্যাকএন্ড API URL", "Backend API URL")}
                </label>
                <input
                  id="apiBaseUrl"
                  type="url"
                  required
                  value={apiBaseUrl}
                  onChange={(e) => setApiBaseUrl(e.target.value)}
                  placeholder="https://api.yourmanagement.com/api/v1"
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="schoolId" className="text-sm font-medium">
                    {t("প্রতিষ্ঠান আইডি (School ID)", "School ID")}
                  </label>
                  <input
                    id="schoolId"
                    type="number"
                    min={1}
                    required
                    value={schoolId}
                    onChange={(e) => setSchoolId(e.target.value)}
                    placeholder={t("যেমন: 1", "e.g. 1")}
                    className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="connectionKey"
                    className="text-sm font-medium"
                  >
                    {t("ওয়েবসাইট কানেকশন কী", "Website Connection Key")}
                  </label>
                  <input
                    id="connectionKey"
                    type="password"
                    required={!state?.connection?.hasConnectionKey}
                    value={connectionKey}
                    onChange={(e) => setConnectionKey(e.target.value)}
                    placeholder={
                      state?.connection?.keyPreview
                        ? t(
                            `সংরক্ষিত (${state.connection.keyPreview}) — অপরিবর্তিত রাখতে খালি রাখুন`,
                            `Saved (${state.connection.keyPreview}) — leave blank to keep`,
                          )
                        : "mos_live_..."
                    }
                    className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              {state?.requiresSetupToken && (
                <div className="space-y-2">
                  <label htmlFor="setupToken" className="text-sm font-medium">
                    {t("সেটআপ টোকেন (Setup Token)", "Bootstrap Setup Token")}
                  </label>
                  <input
                    id="setupToken"
                    type="password"
                    required
                    value={setupToken}
                    onChange={(e) => setSetupToken(e.target.value)}
                    placeholder={t(
                      "LANDING_SETUP_TOKEN লিখুন",
                      "Enter LANDING_SETUP_TOKEN",
                    )}
                    className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              )}

              <Button
                type="submit"
                disabled={savingConnection}
                className="h-11 w-full gap-2 rounded-xl"
              >
                {savingConnection ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4" />
                )}
                {savingConnection
                  ? t("যাচাই ও সংরক্ষণ হচ্ছে...", "Testing & Saving...")
                  : t("সংযোগ যাচাই ও সংরক্ষণ করুন", "Test & Save Connection")}
              </Button>
            </form>

            {state?.authenticated && state?.connection && (
              <div className="space-y-3 rounded-2xl border bg-background p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold">
                      {t(
                        "সার্ভারলেস / Vercel এনভায়রনমেন্ট ভেরিয়েবল",
                        "Serverless / Vercel Environment Variables",
                      )}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {t(
                        "কোল্ড স্টার্ট বা রিডিপ্লয়মেন্টের পরেও সংযোগ অটুট রাখতে নিচের ভেরিয়েবলগুলো Vercel Project Settings-এ যুক্ত করুন।",
                        "Add these variables in Vercel Project Settings so your connection persists across cold starts and redeployments.",
                      )}
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => void handleCopyEnvSnippet()}
                    className="gap-1.5"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copiedEnv
                      ? t(".env কপি হয়েছে!", "Copied .env!")
                      : t(".env কপি করুন", "Copy .env Snippet")}
                  </Button>
                </div>
                <pre className="overflow-x-auto rounded-xl bg-muted/40 p-3 font-mono text-xs text-foreground">
                  {`BACKEND_API_URL=${apiBaseUrl || state.connection.apiBaseUrl}
SCHOOL_ID=${schoolId || state.connection.schoolId}
WEBSITE_CONNECTION_KEY=${connectionKey.trim() || "<your-mos_live_key>"}
LANDING_SESSION_SECRET=<random-32-char-secret>`}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
