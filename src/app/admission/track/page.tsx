"use client";

import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Loader2,
  Search,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { type FormEvent, Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

interface TrackResult {
  applicationNo: string;
  status: string;
  rejectionReason: string | null;
  createdAt: string;
  student: { name: string; guardianPhone: string | null };
  school: { name: string; code: string };
  academic: {
    year: string;
    class: { name: string } | null;
    section: { name: string } | null;
  };
  payment: {
    amount: number;
    paymentMethod: string;
    status: string;
    transactionId: string | null;
    remarks: string | null;
  } | null;
}

function TrackAdmissionInner() {
  const searchParams = useSearchParams();
  const [applicationNo, setApplicationNo] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackResult | null>(null);

  const [trxMethod, setTrxMethod] = useState<"BKASH" | "NAGAD" | "ROCKET">(
    "BKASH",
  );
  const [trxId, setTrxId] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [submittingTrx, setSubmittingTrx] = useState(false);
  const [trxMessage, setTrxMessage] = useState<string | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<{
    bkashNumber: string | null;
    nagadNumber: string | null;
    rocketNumber: string | null;
    instruction: string | null;
  } | null>(null);

  useEffect(() => {
    const prefill = searchParams.get("appNo");
    if (prefill) setApplicationNo(prefill);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    fetch("/api/admission/config", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json?.data?.paymentMethods) {
          setPaymentMethods(json.data.paymentMethods);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const fetchTrack = async (appNo: string, contact: string) => {
    const isEmail = contact.includes("@");
    const res = await fetch("/api/admission/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        applicationNo: appNo.trim(),
        ...(isEmail ? { studentEmail: contact.trim() } : { guardianPhone: contact.trim() }),
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json?.message || "আবেদন খুঁজে পাওয়া যায়নি");
    }
    return json.data as TrackResult;
  };

  const handleTrack = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setTrxMessage(null);
    setResult(null);
    setLoading(true);
    try {
      const data = await fetchTrack(applicationNo, guardianPhone);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ট্র্যাক করা যায়নি");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitTrx = async (e: FormEvent) => {
    e.preventDefault();
    if (!result) return;
    setError(null);
    setTrxMessage(null);
    setSubmittingTrx(true);
    try {
      const isEmail = guardianPhone.includes("@");
      const res = await fetch("/api/admission/track/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationNo: result.applicationNo,
          ...(isEmail
            ? { studentEmail: guardianPhone.trim() }
            : { guardianPhone: guardianPhone.trim() }),
          paymentMethod: trxMethod,
          transactionId: trxId.trim(),
          ...(senderPhone.trim() ? { senderPhone: senderPhone.trim() } : {}),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json?.message || "TrxID জমা দেওয়া যায়নি");
        return;
      }
      setTrxId("");
      setSenderPhone("");
      setTrxMessage("Transaction ID সফলভাবে জমা হয়েছে — যাচাইয়ের অপেক্ষায় আছে।");
      const refreshed = await fetchTrack(result.applicationNo, guardianPhone);
      setResult(refreshed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "TrxID জমা দেওয়া যায়নি");
    } finally {
      setSubmittingTrx(false);
    }
  };

  return (
    <main className="min-h-[75vh] bg-muted/20 px-4 py-12">
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <Link
            href="/admission"
            className="mb-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            ভর্তি তথ্য পাতায় ফিরুন
          </Link>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            ভর্তি আবেদন ট্র্যাক করুন
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            আপনার আবেদন নম্বর এবং অভিভাবকের মোবাইল নম্বর দিয়ে আবেদনের বর্তমান
            অবস্থা দেখুন ও পেমেন্ট TrxID জমা দিন।
          </p>
        </div>

        <form
          onSubmit={handleTrack}
          className="space-y-4 rounded-2xl border bg-background p-6 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="track-appNo" className="text-sm font-medium">
                আবেদন নম্বর *
              </label>
              <input
                id="track-appNo"
                required
                value={applicationNo}
                onChange={(e) => setApplicationNo(e.target.value)}
                placeholder="ADM-..."
                className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="track-phone" className="text-sm font-medium">
                অভিভাবকের মোবাইল নম্বর *
              </label>
              <input
                id="track-phone"
                required
                value={guardianPhone}
                onChange={(e) => setGuardianPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="h-11 w-full gap-2 rounded-xl"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            {loading ? "খোঁজা হচ্ছে..." : "আবেদন খুঁজুন"}
          </Button>
        </form>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {trxMessage && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            {trxMessage}
          </div>
        )}

        {result && (
          <div className="space-y-5 rounded-2xl border bg-background p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
              <div>
                <p className="text-xs uppercase text-muted-foreground">
                  Application No
                </p>
                <p className="font-mono text-lg font-bold">
                  {result.applicationNo}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  result.status === "APPROVED"
                    ? "bg-emerald-50 text-emerald-700"
                    : result.status === "REJECTED"
                      ? "bg-red-50 text-red-700"
                      : "bg-amber-50 text-amber-700"
                }`}
              >
                {result.status === "APPROVED" ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : result.status === "REJECTED" ? (
                  <XCircle className="h-3.5 w-3.5" />
                ) : (
                  <Clock3 className="h-3.5 w-3.5" />
                )}
                {result.status}
              </span>
            </div>

            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">শিক্ষার্থী</p>
                <p className="font-medium">{result.student.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">প্রতিষ্ঠান</p>
                <p className="font-medium">{result.school.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">শ্রেণি ও শিক্ষাবর্ষ</p>
                <p className="font-medium">
                  {result.academic.class?.name ?? "—"} ({result.academic.year})
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">জমার তারিখ</p>
                <p className="font-medium">
                  {new Date(result.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {result.rejectionReason && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <strong>বাতিলের কারণ:</strong> {result.rejectionReason}
              </div>
            )}

            {result.payment && (
              <div className="space-y-4 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">
                    পেমেন্ট: ৳{result.payment.amount} ({result.payment.paymentMethod})
                  </p>
                  <span className="rounded-full border px-2.5 py-0.5 text-xs font-medium">
                    {result.payment.status}
                  </span>
                </div>

                {result.payment.transactionId && (
                  <p className="text-xs text-muted-foreground">
                    জমাকৃত TrxID:{" "}
                    <code className="font-mono font-semibold text-foreground">
                      {result.payment.transactionId}
                    </code>
                  </p>
                )}

                {result.payment.remarks && (
                  <p className="text-xs text-muted-foreground">
                    মন্তব্য: {result.payment.remarks}
                  </p>
                )}

                {result.status === "PENDING" &&
                  result.payment.paymentMethod !== "CASH" &&
                  result.payment.status !== "PAID" && (
                    <form
                      onSubmit={handleSubmitTrx}
                      className="space-y-3 rounded-xl border bg-muted/20 p-4"
                    >
                      <p className="text-sm font-semibold">
                        মোবাইল ব্যাংকিং Transaction ID (TrxID) জমা দিন
                      </p>
                      {paymentMethods &&
                        (paymentMethods.bkashNumber ||
                          paymentMethods.nagadNumber ||
                          paymentMethods.rocketNumber) && (
                          <div className="space-y-2 rounded-lg border border-primary/15 bg-primary/5 p-3">
                            <p className="text-xs font-medium text-primary">
                              নিচের নম্বরে ৳{result.payment.amount} পাঠিয়ে TrxID
                              জমা দিন:
                            </p>
                            <div className="grid gap-2 text-xs sm:grid-cols-3">
                              {paymentMethods.bkashNumber && (
                                <div className="rounded-md bg-background p-2">
                                  <span className="text-muted-foreground">
                                    bKash
                                  </span>
                                  <p className="font-mono font-semibold">
                                    {paymentMethods.bkashNumber}
                                  </p>
                                </div>
                              )}
                              {paymentMethods.nagadNumber && (
                                <div className="rounded-md bg-background p-2">
                                  <span className="text-muted-foreground">
                                    Nagad
                                  </span>
                                  <p className="font-mono font-semibold">
                                    {paymentMethods.nagadNumber}
                                  </p>
                                </div>
                              )}
                              {paymentMethods.rocketNumber && (
                                <div className="rounded-md bg-background p-2">
                                  <span className="text-muted-foreground">
                                    Rocket
                                  </span>
                                  <p className="font-mono font-semibold">
                                    {paymentMethods.rocketNumber}
                                  </p>
                                </div>
                              )}
                            </div>
                            {paymentMethods.instruction && (
                              <p className="text-xs text-muted-foreground">
                                {paymentMethods.instruction}
                              </p>
                            )}
                          </div>
                        )}
                      <div className="grid gap-3 sm:grid-cols-3">
                        <select
                          value={trxMethod}
                          onChange={(e) =>
                            setTrxMethod(
                              e.target.value as "BKASH" | "NAGAD" | "ROCKET",
                            )
                          }
                          className="h-10 rounded-lg border bg-background px-3 text-sm"
                        >
                          <option value="BKASH">bKash</option>
                          <option value="NAGAD">Nagad</option>
                          <option value="ROCKET">Rocket</option>
                        </select>
                        <input
                          required
                          value={trxId}
                          onChange={(e) => setTrxId(e.target.value)}
                          placeholder="Transaction ID"
                          className="h-10 rounded-lg border bg-background px-3 text-sm"
                        />
                        <input
                          value={senderPhone}
                          onChange={(e) => setSenderPhone(e.target.value)}
                          placeholder="প্রেরকের নম্বর (ঐচ্ছিক)"
                          className="h-10 rounded-lg border bg-background px-3 text-sm"
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={submittingTrx}
                        className="h-10 rounded-lg"
                      >
                        {submittingTrx ? "জমা হচ্ছে..." : "TrxID জমা দিন"}
                      </Button>
                    </form>
                  )}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default function TrackAdmissionPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
        </main>
      }
    >
      <TrackAdmissionInner />
    </Suspense>
  );
}
