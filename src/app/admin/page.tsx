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

interface ConnectionState {
  authenticated: boolean;
  email: string | null;
  paired: boolean;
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
      setError("Failed to copy .env snippet to clipboard");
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
      setError("Failed to load connection state");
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
        if (active) setError("Failed to load connection state");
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
        setError(json?.message || "Invalid email or password");
        return;
      }
      setPassword("");
      setRotatedKey("");
      setShowKeyRecovery(false);
      setSuccess("Signed in successfully");
      await loadState();
      router.refresh();
    } catch {
      setError("Failed to sign in");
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
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.message || "Connection test failed");
        return;
      }
      setConnectionKey("");
      setSuccess(json?.message || "Connected successfully!");
      await loadState();
      router.refresh();
    } catch {
      setError("Failed to test and save connection");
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
          Loading connection dashboard...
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
              Website Connection Portal
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
              School Management Connection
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
              Sign Out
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

        {/* Case 1: Paired but not signed in -> Email + Password Login */}
        {state?.paired && !state.authenticated ? (
          <form
            onSubmit={handleLogin}
            className="space-y-5 rounded-2xl border bg-background p-6 shadow-sm md:p-8"
          >
            <div className="flex items-center gap-2.5 border-b pb-4">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <div>
                <h2 className="font-semibold">Landing Website Admin Login</h2>
                <p className="text-xs text-muted-foreground">
                  Sign in with the Landing Admin Email &amp; Password configured
                  in your School Management Settings.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="admin-email" className="text-sm font-medium">
                Admin Email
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
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your landing admin password"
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
                  ? "Hide rotated connection key field"
                  : "Connection key rotated in Management Dashboard? Update it here"}
              </button>

              {showKeyRecovery && (
                <div className="space-y-1.5 rounded-xl border bg-muted/30 p-3.5">
                  <label
                    htmlFor="rotated-connection-key"
                    className="text-xs font-medium"
                  >
                    New Website Connection Key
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
                    Paste the newly rotated key from School Settings → External
                    Website. It will be saved automatically once your email &amp;
                    password are verified.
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
              {submittingLogin ? "Verifying..." : "Sign In"}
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
                        Connected to {state.live.school.name} (
                        {state.live.school.code})
                      </p>
                      <p className="text-xs text-emerald-800">
                        Signed in as {state.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href="/admission/apply"
                      className="rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground"
                    >
                      Open Admission Form
                    </Link>
                    <Link
                      href="/admission/track"
                      className="rounded-lg border bg-background px-3.5 py-2 text-xs font-semibold"
                    >
                      Track Page
                    </Link>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-background/90 p-3.5">
                    <p className="text-[11px] uppercase text-muted-foreground">
                      Online Admission
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {state.live.hasOnlineAdmission ? "Enabled" : "Disabled"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-background/90 p-3.5">
                    <p className="text-[11px] uppercase text-muted-foreground">
                      Admission Fee
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      ৳{state.live.admissionFee.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-xl bg-background/90 p-3.5">
                    <p className="text-[11px] uppercase text-muted-foreground">
                      Active Classes
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {state.live.activeClassesCount} classes synced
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
                      ? "Update Backend Connection"
                      : "Initial Website Pairing"}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Paste the Backend API URL, School ID, and Website Connection
                    Key from Management Dashboard → Settings → External Website.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="apiBaseUrl" className="text-sm font-medium">
                  Backend API URL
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
                    School ID
                  </label>
                  <input
                    id="schoolId"
                    type="number"
                    min={1}
                    required
                    value={schoolId}
                    onChange={(e) => setSchoolId(e.target.value)}
                    placeholder="e.g. 1"
                    className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="connectionKey"
                    className="text-sm font-medium"
                  >
                    Website Connection Key
                  </label>
                  <input
                    id="connectionKey"
                    type="password"
                    required={!state?.connection?.hasConnectionKey}
                    value={connectionKey}
                    onChange={(e) => setConnectionKey(e.target.value)}
                    placeholder={
                      state?.connection?.keyPreview
                        ? `Saved (${state.connection.keyPreview}) — leave blank to keep`
                        : "mos_live_..."
                    }
                    className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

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
                  ? "Testing & Saving..."
                  : "Test & Save Connection"}
              </Button>
            </form>

            {state?.authenticated && state?.connection && (
              <div className="space-y-3 rounded-2xl border bg-background p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold">
                      Serverless / Vercel Environment Variables
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Add these variables in Vercel Project Settings so your
                      connection persists across cold starts and redeployments.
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
                    {copiedEnv ? "Copied .env!" : "Copy .env Snippet"}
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
