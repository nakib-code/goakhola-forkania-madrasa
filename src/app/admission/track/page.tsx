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
import { type FormEvent, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { tl, useLanguage } from "@/providers/language-provider";

const ADMISSION_STATUS_LABELS: Record<string, { bn: string; en: string }> = {
  PENDING: { bn: "পর্যালোচনাধীন (অপেক্ষমাণ)", en: "Under Review (Pending)" },
  APPROVED: { bn: "ভর্তি অনুমোদিত", en: "Admission Approved" },
  REJECTED: { bn: "আবেদন বাতিল", en: "Application Rejected" },
};

const PAYMENT_STATUS_LABELS: Record<string, { bn: string; en: string }> = {
  PENDING: { bn: "যাচাইয়ের অপেক্ষায়", en: "Awaiting Verification" },
  PAID: { bn: "পরিশোধিত ও যাচাইকৃত", en: "Paid & Verified" },
  VERIFIED: { bn: "যাচাইকৃত", en: "Verified" },
  FAILED: { bn: "বাতিল — পুনরায় TrxID দিন", en: "Failed — Resubmit TrxID" },
  REJECTED: { bn: "বাতিল — পুনরায় TrxID দিন", en: "Rejected — Resubmit TrxID" },
  CANCELLED: { bn: "বাতিল", en: "Cancelled" },
};

const PAYMENT_METHOD_LABELS: Record<string, { bn: string; en: string }> = {
  BKASH: { bn: "বিকাশ (bKash)", en: "bKash" },
  NAGAD: { bn: "নগদ (Nagad)", en: "Nagad" },
  ROCKET: { bn: "রকেট (Rocket)", en: "Rocket" },
  CASH: { bn: "অফিসে নগদ", en: "Cash at Office" },
};

const ACCOUNT_TYPE_LABELS: Record<string, { bn: string; en: string }> = {
  PERSONAL: { bn: "পার্সোনাল (Send Money)", en: "Personal (Send Money)" },
  MERCHANT: { bn: "মার্চেন্ট (Payment)", en: "Merchant (Payment)" },
  AGENT: { bn: "এজেন্ট (Cash Out)", en: "Agent (Cash Out)" },
};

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
  approvedStudent?: {
    studentId: string;
    rollNumber: number | null;
    className: string | null;
    sectionName: string | null;
  } | null;
  payment: {
    amount: number;
    paymentMethod: string;
    status: string;
    transactionId: string | null;
    remarks: string | null;
  } | null;
}

function TrackAdmissionInner() {
  const { t, isBn } = useLanguage();
  const searchParams = useSearchParams();
  const initialAppNo = searchParams.get("appNo") ?? "";
  const initialPhone = searchParams.get("phone") ?? "";
  const [applicationNo, setApplicationNo] = useState(initialAppNo);
  const [guardianPhone, setGuardianPhone] = useState(initialPhone);
  const [loading, setLoading] = useState(
    Boolean(initialAppNo && initialPhone),
  );
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackResult | null>(null);
  const [verifiedContact, setVerifiedContact] = useState("");

  const [selectedTrxMethod, setSelectedTrxMethod] = useState<
    "BKASH" | "NAGAD" | "ROCKET" | null
  >(null);
  const [trxId, setTrxId] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [submittingTrx, setSubmittingTrx] = useState(false);
  const [trxMessage, setTrxMessage] = useState<string | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<{
    bkashNumber: string | null;
    bkashType?: string;
    nagadNumber: string | null;
    nagadType?: string;
    rocketNumber: string | null;
    rocketType?: string;
    instruction: string | null;
  } | null>(null);
  const autoTrackedRef = useRef(false);

  const fetchTrack = useCallback(async (appNo: string, contact: string) => {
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
      throw new Error(
        json?.message ||
          tl("আবেদন খুঁজে পাওয়া যায়নি", "Application not found"),
      );
    }
    return json.data as TrackResult;
  }, []);

  useEffect(() => {
    const prefillAppNo = searchParams.get("appNo");
    const prefillPhone = searchParams.get("phone");

    if (prefillAppNo && prefillPhone && !autoTrackedRef.current) {
      autoTrackedRef.current = true;
      fetchTrack(prefillAppNo, prefillPhone)
        .then((data) => {
          setResult(data);
          setVerifiedContact(prefillPhone.trim());
        })
        .catch((err) =>
          setError(
            err instanceof Error
              ? err.message
              : tl("ট্র্যাক করা যায়নি", "Failed to track application"),
          ),
        )
        .finally(() => setLoading(false));
    }
  }, [searchParams, fetchTrack]);

  const configuredTrxMethods: Array<"BKASH" | "NAGAD" | "ROCKET"> = [];
  if (paymentMethods?.bkashNumber) configuredTrxMethods.push("BKASH");
  if (paymentMethods?.nagadNumber) configuredTrxMethods.push("NAGAD");
  if (paymentMethods?.rocketNumber) configuredTrxMethods.push("ROCKET");

  const defaultTrxMethod: "BKASH" | "NAGAD" | "ROCKET" = (() => {
    const pm = result?.payment?.paymentMethod;
    if (pm === "BKASH" || pm === "NAGAD" || pm === "ROCKET") {
      if (
        configuredTrxMethods.length === 0 ||
        configuredTrxMethods.includes(pm)
      ) {
        return pm;
      }
    }
    return configuredTrxMethods[0] ?? "BKASH";
  })();

  const trxMethod: "BKASH" | "NAGAD" | "ROCKET" =
    selectedTrxMethod &&
    (configuredTrxMethods.length === 0 ||
      configuredTrxMethods.includes(selectedTrxMethod))
      ? selectedTrxMethod
      : defaultTrxMethod;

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

  const handleTrack = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setTrxMessage(null);
    setResult(null);
    setLoading(true);
    try {
      const data = await fetchTrack(applicationNo, guardianPhone);
      setSelectedTrxMethod(null);
      setResult(data);
      setVerifiedContact(guardianPhone.trim());
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : tl("ট্র্যাক করা যায়নি", "Failed to track application"),
      );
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
      const contact = (verifiedContact || guardianPhone).trim();
      const isEmail = contact.includes("@");
      const res = await fetch("/api/admission/track/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationNo: result.applicationNo,
          ...(isEmail
            ? { studentEmail: contact }
            : { guardianPhone: contact }),
          paymentMethod: trxMethod,
          transactionId: trxId.trim(),
          ...(senderPhone.trim() ? { senderPhone: senderPhone.trim() } : {}),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          json?.message ||
            tl("TrxID জমা দেওয়া যায়নি", "Failed to submit Transaction ID"),
        );
        return;
      }
      setTrxId("");
      setSenderPhone("");
      setTrxMessage(
        tl(
          "Transaction ID সফলভাবে জমা হয়েছে — যাচাইয়ের অপেক্ষায় আছে।",
          "Transaction ID submitted successfully — pending staff verification.",
        ),
      );
      const refreshed = await fetchTrack(result.applicationNo, contact);
      setResult(refreshed);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : tl("TrxID জমা দেওয়া যায়নি", "Failed to submit Transaction ID"),
      );
    } finally {
      setSubmittingTrx(false);
    }
  };

  const formatAccountType = (type?: string) => {
    const key = type ?? "PERSONAL";
    const entry = ACCOUNT_TYPE_LABELS[key];
    return entry ? (isBn ? entry.bn : entry.en) : key;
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
            {t("ভর্তি তথ্য পাতায় ফিরুন", "Back to Admission Info")}
          </Link>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            {t("ভর্তি আবেদন ট্র্যাক করুন", "Track Admission Application")}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t(
              "আপনার আবেদন নম্বর এবং অভিভাবকের মোবাইল নম্বর দিয়ে আবেদনের বর্তমান অবস্থা দেখুন ও পেমেন্ট TrxID জমা দিন।",
              "Enter your application number and guardian phone number to check status and submit your payment TrxID.",
            )}
          </p>
        </div>

        <form
          onSubmit={handleTrack}
          className="space-y-4 rounded-2xl border bg-background p-6 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="track-appNo" className="text-sm font-medium">
                {t("আবেদন নম্বর *", "Application Number *")}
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
                {t("অভিভাবকের মোবাইল নম্বর *", "Guardian Phone Number *")}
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
            {loading
              ? t("খোঁজা হচ্ছে...", "Searching...")
              : t("আবেদন খুঁজুন", "Track Application")}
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
                  {t("আবেদন নম্বর", "Application No")}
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
                {ADMISSION_STATUS_LABELS[result.status]
                  ? isBn
                    ? ADMISSION_STATUS_LABELS[result.status].bn
                    : ADMISSION_STATUS_LABELS[result.status].en
                  : result.status}
              </span>
            </div>

            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("শিক্ষার্থী", "Student")}
                </p>
                <p className="font-medium">{result.student.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("প্রতিষ্ঠান", "Institution")}
                </p>
                <p className="font-medium">{result.school.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("শ্রেণি ও শিক্ষাবর্ষ", "Class & Academic Year")}
                </p>
                <p className="font-medium">
                  {result.academic.class?.name ?? "—"} ({result.academic.year})
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  {t("জমার তারিখ", "Submitted On")}
                </p>
                <p className="font-medium">
                  {new Date(result.createdAt).toLocaleDateString(
                    isBn ? "bn-BD" : "en-BD",
                  )}
                </p>
              </div>
            </div>

            {result.status === "APPROVED" && result.approvedStudent && (
              <div className="space-y-2 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
                <p className="font-semibold text-emerald-800">
                  {t(
                    "অভিনন্দন! আপনার ভর্তি নিশ্চিত হয়েছে",
                    "Congratulations! Your admission has been approved",
                  )}
                </p>
                <div className="grid gap-3 pt-1 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-emerald-700">
                      {t("শিক্ষার্থী আইডি", "Student ID")}
                    </p>
                    <p className="font-mono font-bold">
                      {result.approvedStudent.studentId}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-emerald-700">
                      {t("শ্রেণি ও শাখা", "Class & Section")}
                    </p>
                    <p className="font-semibold">
                      {result.approvedStudent.className ?? "—"}
                      {result.approvedStudent.sectionName
                        ? ` (${result.approvedStudent.sectionName})`
                        : ""}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-emerald-700">
                      {t("রোল নম্বর", "Roll Number")}
                    </p>
                    <p className="font-mono font-bold">
                      {result.approvedStudent.rollNumber ??
                        t("নির্ধারিত হয়নি", "Not assigned")}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {result.rejectionReason && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <strong>{t("বাতিলের কারণ:", "Rejection Reason:")}</strong>{" "}
                {result.rejectionReason}
              </div>
            )}

            {result.payment && (
              <div className="space-y-4 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">
                    {t("পেমেন্ট:", "Payment:")} ৳
                    {Number(result.payment.amount).toLocaleString(
                      isBn ? "bn-BD" : "en-BD",
                    )}{" "}
                    (
                    {PAYMENT_METHOD_LABELS[result.payment.paymentMethod]
                      ? isBn
                        ? PAYMENT_METHOD_LABELS[result.payment.paymentMethod].bn
                        : PAYMENT_METHOD_LABELS[result.payment.paymentMethod].en
                      : result.payment.paymentMethod}
                    )
                  </p>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      result.payment.status === "PAID" ||
                      result.payment.status === "VERIFIED"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : result.payment.status === "FAILED" ||
                            result.payment.status === "REJECTED"
                          ? "border-red-200 bg-red-50 text-red-700"
                          : "border-amber-200 bg-amber-50 text-amber-800"
                    }`}
                  >
                    {PAYMENT_STATUS_LABELS[result.payment.status]
                      ? isBn
                        ? PAYMENT_STATUS_LABELS[result.payment.status].bn
                        : PAYMENT_STATUS_LABELS[result.payment.status].en
                      : result.payment.status}
                  </span>
                </div>

                {result.payment.transactionId && (
                  <p className="text-xs text-muted-foreground">
                    {t("জমাকৃত TrxID:", "Submitted TrxID:")}{" "}
                    <code className="font-mono font-semibold text-foreground">
                      {result.payment.transactionId}
                    </code>
                  </p>
                )}

                {result.payment.remarks && (
                  <p className="text-xs text-muted-foreground">
                    {t("মন্তব্য:", "Remarks:")} {result.payment.remarks}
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
                        {t(
                          "মোবাইল ব্যাংকিং Transaction ID (TrxID) জমা দিন",
                          "Submit Mobile Banking Transaction ID (TrxID)",
                        )}
                      </p>
                      {paymentMethods &&
                        (paymentMethods.bkashNumber ||
                          paymentMethods.nagadNumber ||
                          paymentMethods.rocketNumber) && (
                          <div className="space-y-2 rounded-lg border border-primary/15 bg-primary/5 p-3">
                            <p className="text-xs font-medium text-primary">
                              {t(
                                `নিচের নম্বরে ৳${result.payment.amount} পাঠিয়ে TrxID জমা দিন:`,
                                `Send ৳${result.payment.amount} to one of the numbers below and submit your TrxID:`,
                              )}
                            </p>
                            <div className="grid gap-2 text-xs sm:grid-cols-3">
                              {paymentMethods.bkashNumber && (
                                <div className="rounded-md bg-background p-2">
                                  <span className="text-muted-foreground">
                                    bKash ·{" "}
                                    {formatAccountType(paymentMethods.bkashType)}
                                  </span>
                                  <p className="font-mono font-semibold">
                                    {paymentMethods.bkashNumber}
                                  </p>
                                </div>
                              )}
                              {paymentMethods.nagadNumber && (
                                <div className="rounded-md bg-background p-2">
                                  <span className="text-muted-foreground">
                                    Nagad ·{" "}
                                    {formatAccountType(paymentMethods.nagadType)}
                                  </span>
                                  <p className="font-mono font-semibold">
                                    {paymentMethods.nagadNumber}
                                  </p>
                                </div>
                              )}
                              {paymentMethods.rocketNumber && (
                                <div className="rounded-md bg-background p-2">
                                  <span className="text-muted-foreground">
                                    Rocket ·{" "}
                                    {formatAccountType(paymentMethods.rocketType)}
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
                            setSelectedTrxMethod(
                              e.target.value as "BKASH" | "NAGAD" | "ROCKET",
                            )
                          }
                          className="h-10 rounded-lg border bg-background px-3 text-sm"
                        >
                          {(() => {
                            const configured: Array<{
                              value: "BKASH" | "NAGAD" | "ROCKET";
                              label: string;
                            }> = [];
                            if (paymentMethods?.bkashNumber)
                              configured.push({ value: "BKASH", label: "bKash" });
                            if (paymentMethods?.nagadNumber)
                              configured.push({ value: "NAGAD", label: "Nagad" });
                            if (paymentMethods?.rocketNumber)
                              configured.push({
                                value: "ROCKET",
                                label: "Rocket",
                              });
                            const options =
                              configured.length > 0
                                ? configured
                                : [
                                    { value: "BKASH" as const, label: "bKash" },
                                    { value: "NAGAD" as const, label: "Nagad" },
                                    { value: "ROCKET" as const, label: "Rocket" },
                                  ];
                            return options.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ));
                          })()}
                        </select>
                        <input
                          required
                          value={trxId}
                          onChange={(e) => setTrxId(e.target.value)}
                          placeholder={t("ট্রানজেকশন আইডি (TrxID)", "Transaction ID")}
                          className="h-10 rounded-lg border bg-background px-3 text-sm"
                        />
                        <input
                          value={senderPhone}
                          onChange={(e) => setSenderPhone(e.target.value)}
                          placeholder={t(
                            "প্রেরকের নম্বর (ঐচ্ছিক)",
                            "Sender Phone (Optional)",
                          )}
                          className="h-10 rounded-lg border bg-background px-3 text-sm"
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={submittingTrx}
                        className="h-10 rounded-lg"
                      >
                        {submittingTrx
                          ? t("জমা হচ্ছে...", "Submitting...")
                          : t("TrxID জমা দিন", "Submit TrxID")}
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
