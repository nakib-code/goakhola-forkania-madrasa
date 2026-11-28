"use client";

import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Search,
  Send,
} from "lucide-react";
import Link from "next/link";
import { type FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { tl, useLanguage } from "@/providers/language-provider";

const ACCOUNT_TYPE_LABELS: Record<string, { bn: string; en: string }> = {
  PERSONAL: { bn: "পার্সোনাল (Send Money)", en: "Personal (Send Money)" },
  MERCHANT: { bn: "মার্চেন্ট (Payment)", en: "Merchant (Payment)" },
  AGENT: { bn: "এজেন্ট (Cash Out)", en: "Agent (Cash Out)" },
};

interface ClassOption {
  id: number;
  name: string;
  code: string;
  resolvedAdmissionFee?: number;
  feeSummary?: {
    admission: number;
    monthly: number | null;
    exam: number | null;
    session: number | null;
  };
}

interface SectionOption {
  id: number;
  name: string;
  code: string;
}

interface AdmissionConfigData {
  connected: boolean;
  school: {
    id: number;
    name: string;
    code: string;
    phone: string | null;
  };
  admissionFee: number;
  hasOnlineAdmission: boolean;
  paymentMethods: {
    bkashNumber: string | null;
    bkashType?: string;
    nagadNumber: string | null;
    nagadType?: string;
    rocketNumber: string | null;
    rocketType?: string;
    instruction: string | null;
  };
  classes: ClassOption[];
}

interface CreatedAdmission {
  applicationNo: string;
  studentName: string;
  payment: {
    amount: number;
    paymentMethod: string;
    status: string;
  } | null;
}

export default function ApplyAdmissionPage() {
  const { t, isBn } = useLanguage();
  const [config, setConfig] = useState<AdmissionConfigData | null>(null);
  const [sections, setSections] = useState<SectionOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [configError, setConfigError] = useState<string | null>(null);

  const createInitialForm = (defaultMethod = "CASH") => ({
    studentName: "",
    nameBangla: "",
    dateOfBirth: "",
    gender: "MALE",
    residentialType: "NON_RESIDENTIAL",
    classId: "",
    sectionId: "",
    academicYear: String(new Date().getFullYear()),
    shift: "MORNING",
    quranWing: "",
    guardianName: "",
    guardianPhone: "",
    guardianRelationship: "FATHER",
    presentAddress: "",
    paymentMethod: defaultMethod,
  });

  const [defaultPaymentMethod, setDefaultPaymentMethod] = useState("CASH");
  const [form, setForm] = useState(() => createInitialForm("CASH"));

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [created, setCreated] = useState<CreatedAdmission | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admission/config", { cache: "no-store" })
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!active) return;
        if (!res.ok || !json?.data?.connected) {
          setConfigError(
            json?.message ||
              tl(
                "অনলাইন ভর্তি সিস্টেম এখনো সংযুক্ত করা হয়নি।",
                "Online admission system is not connected yet.",
              ),
          );
          return;
        }
        const data = json.data as AdmissionConfigData;
        setConfig(data);
        const firstConfiguredMfs = data.paymentMethods.bkashNumber
          ? "BKASH"
          : data.paymentMethods.nagadNumber
            ? "NAGAD"
            : data.paymentMethods.rocketNumber
              ? "ROCKET"
              : "CASH";
        if (
          data.admissionFee > 0 ||
          data.classes.some((c) => (c.resolvedAdmissionFee ?? 0) > 0)
        ) {
          setDefaultPaymentMethod(firstConfiguredMfs);
          setForm((prev) => ({ ...prev, paymentMethod: firstConfiguredMfs }));
        }
      })
      .catch(() => {
        if (active)
          setConfigError(
            tl(
              "ভর্তি তথ্য লোড করা যায়নি।",
              "Failed to load admission configuration.",
            ),
          );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!form.classId) {
      return;
    }
    const controller = new AbortController();
    fetch(`/api/admission/config?classId=${encodeURIComponent(form.classId)}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : { data: { sections: [] } }))
      .then((json) => {
        if (controller.signal.aborted) return;
        setSections(
          Array.isArray(json?.data?.sections) ? json.data.sections : [],
        );
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setSections([]);
        }
      });
    return () => {
      controller.abort();
    };
  }, [form.classId]);

  const selectedClass = config?.classes.find(
    (c) => String(c.id) === form.classId,
  );
  const effectiveAdmissionFee =
    selectedClass?.resolvedAdmissionFee ?? config?.admissionFee ?? 0;

  const formatAccountType = (type?: string) => {
    const key = type ?? "PERSONAL";
    const entry = ACCOUNT_TYPE_LABELS[key];
    return entry ? (isBn ? entry.bn : entry.en) : key;
  };

  const configuredMfsOptions: Array<{ value: string; label: string }> = [];
  if (config?.paymentMethods.bkashNumber) {
    configuredMfsOptions.push({
      value: "BKASH",
      label: t("বিকাশ (bKash)", "bKash"),
    });
  }
  if (config?.paymentMethods.nagadNumber) {
    configuredMfsOptions.push({
      value: "NAGAD",
      label: t("নগদ (Nagad)", "Nagad"),
    });
  }
  if (config?.paymentMethods.rocketNumber) {
    configuredMfsOptions.push({
      value: "ROCKET",
      label: t("রকেট (Rocket)", "Rocket"),
    });
  }
  const paymentMethodOptions = [
    ...(configuredMfsOptions.length > 0
      ? configuredMfsOptions
      : [
          { value: "BKASH", label: t("বিকাশ (bKash)", "bKash") },
          { value: "NAGAD", label: t("নগদ (Nagad)", "Nagad") },
          { value: "ROCKET", label: t("রকেট (Rocket)", "Rocket") },
        ]),
    { value: "CASH", label: t("অফিসে নগদ (Cash)", "Cash at Office") },
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);

    try {
      const payload = {
        studentName: form.studentName.trim(),
        ...(form.nameBangla.trim()
          ? { nameBangla: form.nameBangla.trim() }
          : {}),
        dateOfBirth: form.dateOfBirth,
        gender: form.gender,
        residentialType: form.residentialType,
        classId: Number(form.classId),
        ...(form.sectionId ? { sectionId: Number(form.sectionId) } : {}),
        academicYear: form.academicYear.trim(),
        shift: form.shift,
        ...(form.quranWing ? { quranWing: form.quranWing } : {}),
        guardianName: form.guardianName.trim(),
        guardianPhone: form.guardianPhone.trim(),
        guardianRelationship: form.guardianRelationship,
        ...(form.presentAddress.trim()
          ? { presentAddress: form.presentAddress.trim() }
          : {}),
        ...(effectiveAdmissionFee > 0
          ? { paymentMethod: form.paymentMethod }
          : {}),
      };

      const res = await fetch("/api/admission/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(
          json?.message ||
            tl(
              "আবেদন জমা দেওয়া যায়নি।",
              "Failed to submit admission application.",
            ),
        );
        return;
      }
      setCreated(json.data as CreatedAdmission);
    } catch {
      setSubmitError(
        tl(
          "সার্ভারের সাথে সংযোগ ব্যর্থ হয়েছে।",
          "Failed to connect to the server.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const copyAppNo = async () => {
    if (!created) return;
    try {
      await navigator.clipboard.writeText(created.applicationNo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setSubmitError(
        tl(
          "আবেদন নম্বর কপি করা যায়নি। অনুগ্রহ করে ম্যানুয়ালি কপি করুন।",
          "Failed to copy application number. Please copy it manually.",
        ),
      );
    }
  };

  const handleResetForNewApplication = () => {
    setCreated(null);
    setSubmitError(null);
    setSections([]);
    setForm(createInitialForm(defaultPaymentMethod));
  };

  return (
    <main className="min-h-[75vh] bg-muted/20 px-4 py-12">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href="/admission"
              className="mb-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              {t("ভর্তি তথ্য পাতায় ফিরুন", "Back to Admission Info")}
            </Link>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              {t("অনলাইন ভর্তি আবেদন ফর্ম", "Online Admission Application Form")}
            </h1>
            {config?.school && (
              <p className="mt-1 text-sm text-muted-foreground">
                {config.school.name} ({config.school.code})
              </p>
            )}
          </div>

          <Link
            href="/admission/track"
            className="inline-flex h-10 items-center gap-2 rounded-xl border bg-background px-4 text-sm font-medium hover:bg-muted"
          >
            <Search className="h-4 w-4 text-primary" />
            {t("আবেদন ট্র্যাক করুন", "Track Application")}
          </Link>
        </div>

        {loading ? (
          <div className="flex min-h-56 items-center justify-center gap-2 rounded-2xl border bg-background p-8 text-sm text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            {t("ভর্তি ফর্ম লোড হচ্ছে...", "Loading admission form...")}
          </div>
        ) : configError || !config ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-950">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="space-y-2">
                <p className="font-semibold">
                  {t(
                    "অনলাইন ভর্তি এখনো সক্রিয় হয়নি",
                    "Online Admission Is Not Active Yet",
                  )}
                </p>
                <p className="text-sm opacity-90">
                  {configError ||
                    t(
                      "অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন অথবা মাদরাসা অফিসে যোগাযোগ করুন।",
                      "Please try again later or contact the school office directly.",
                    )}
                </p>
                <p className="text-xs opacity-80">
                  {t(
                    "ভর্তি সংক্রান্ত জরুরি প্রয়োজনে সরাসরি মাদরাসা অফিসে যোগাযোগ করুন।",
                    "For urgent admission inquiries, please contact the institution office.",
                  )}
                </p>
              </div>
            </div>
          </div>
        ) : !config.hasOnlineAdmission ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-950">
            <p className="font-semibold">
              {t(
                "বর্তমানে অনলাইন ভর্তি আবেদন বন্ধ আছে।",
                "Online admission applications are currently closed.",
              )}
            </p>
            <p className="mt-1 text-sm">
              {t(
                "বিস্তারিত জানতে মাদরাসা অফিসে যোগাযোগ করুন।",
                "Please contact the institution office for details.",
              )}
            </p>
          </div>
        ) : config.classes.length === 0 ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-950">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="space-y-1.5">
                <p className="font-semibold">
                  {t(
                    "ভর্তির জন্য এখনো কোনো সক্রিয় শ্রেণি (Class) যুক্ত করা হয়নি।",
                    "No active classes have been configured for admission yet.",
                  )}
                </p>
                <p className="text-sm opacity-90">
                  {t(
                    "স্কুল ম্যানেজমেন্ট ড্যাশবোর্ড থেকে অন্তত একটি সক্রিয় শ্রেণি তৈরি করলে ভর্তি ফর্মটি স্বয়ংক্রিয়ভাবে চালু হয়ে যাবে।",
                    "Once at least one active class is created in the School Management Dashboard, the admission form will become available automatically.",
                  )}
                </p>
              </div>
            </div>
          </div>
        ) : created ? (
          <div className="space-y-6 rounded-2xl border bg-background p-6 shadow-sm md:p-8">
            <div className="flex items-start gap-3 text-emerald-700">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
              <div>
                <h2 className="text-xl font-bold">
                  {t(
                    "ভর্তি আবেদন সফলভাবে জমা হয়েছে!",
                    "Admission Application Submitted Successfully!",
                  )}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t(
                    "নিচের আবেদন নম্বরটি সংরক্ষণ করুন। এটি দিয়ে আপনার আবেদনের অবস্থা ও পেমেন্ট যাচাই করতে পারবেন।",
                    "Save the application number below. You can use it to track your application status and verify payment.",
                  )}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-muted/30 p-4">
              <div>
                <p className="text-xs uppercase text-muted-foreground">
                  {t("আবেদন নম্বর", "Application Number")}
                </p>
                <p className="mt-0.5 font-mono text-lg font-bold text-primary">
                  {created.applicationNo}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={copyAppNo}
                className="gap-1.5"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied
                  ? t("কপি হয়েছে", "Copied")
                  : t("নম্বর কপি করুন", "Copy Number")}
              </Button>
            </div>

            {created.payment &&
              created.payment.amount > 0 &&
              created.payment.paymentMethod !== "CASH" && (
                <div className="space-y-3 rounded-xl border border-primary/20 bg-primary/5 p-5">
                  <h3 className="font-semibold text-primary">
                    {t(
                      `ভর্তি ফি পেমেন্ট নির্দেশনা (৳${created.payment.amount})`,
                      `Admission Fee Payment Instructions (৳${created.payment.amount})`,
                    )}
                  </h3>
                  <div className="grid gap-2 text-sm sm:grid-cols-3">
                    {config.paymentMethods.bkashNumber && (
                      <div className="rounded-lg bg-background p-3">
                        <span className="text-xs text-muted-foreground">
                          bKash · {formatAccountType(config.paymentMethods.bkashType)}
                        </span>
                        <p className="font-mono font-semibold">
                          {config.paymentMethods.bkashNumber}
                        </p>
                      </div>
                    )}
                    {config.paymentMethods.nagadNumber && (
                      <div className="rounded-lg bg-background p-3">
                        <span className="text-xs text-muted-foreground">
                          Nagad · {formatAccountType(config.paymentMethods.nagadType)}
                        </span>
                        <p className="font-mono font-semibold">
                          {config.paymentMethods.nagadNumber}
                        </p>
                      </div>
                    )}
                    {config.paymentMethods.rocketNumber && (
                      <div className="rounded-lg bg-background p-3">
                        <span className="text-xs text-muted-foreground">
                          Rocket · {formatAccountType(config.paymentMethods.rocketType)}
                        </span>
                        <p className="font-mono font-semibold">
                          {config.paymentMethods.rocketNumber}
                        </p>
                      </div>
                    )}
                  </div>
                  {config.paymentMethods.instruction && (
                    <p className="rounded-lg bg-background/80 p-3 text-xs text-foreground">
                      {config.paymentMethods.instruction}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {t(
                      "টাকা পাঠানোর পর নিচের বাটনে গিয়ে আপনার Transaction ID (TrxID) জমা দিন।",
                      "After sending the fee, click the button below to submit your Transaction ID (TrxID).",
                    )}
                  </p>
                </div>
              )}

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/admission/track?appNo=${encodeURIComponent(created.applicationNo)}&phone=${encodeURIComponent(form.guardianPhone.trim())}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground"
              >
                <Search className="h-4 w-4" />
                {t("আবেদন ট্র্যাক ও TrxID জমা দিন", "Track Application & Submit TrxID")}
              </Link>
              <Button
                type="button"
                variant="outline"
                onClick={handleResetForNewApplication}
                className="h-11 rounded-xl"
              >
                {t("নতুন আবেদন করুন", "Submit Another Application")}
              </Button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border bg-background p-6 shadow-sm md:p-8"
          >
            {submitError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
                {submitError}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="studentName" className="text-sm font-medium">
                  {t("শিক্ষার্থীর নাম (ইংরেজি) *", "Student Full Name (English) *")}
                </label>
                <input
                  id="studentName"
                  required
                  value={form.studentName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, studentName: e.target.value }))
                  }
                  placeholder="Abdullah Al Mamun"
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="nameBangla" className="text-sm font-medium">
                  {t(
                    "শিক্ষার্থীর নাম (বাংলা — ঐচ্ছিক)",
                    "Student Name (Bangla — Optional)",
                  )}
                </label>
                <input
                  id="nameBangla"
                  value={form.nameBangla}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, nameBangla: e.target.value }))
                  }
                  placeholder="আব্দুল্লাহ আল মামুন"
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="dateOfBirth" className="text-sm font-medium">
                  {t("জন্ম তারিখ *", "Date of Birth *")}
                </label>
                <input
                  id="dateOfBirth"
                  type="date"
                  required
                  value={form.dateOfBirth}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, dateOfBirth: e.target.value }))
                  }
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gender" className="text-sm font-medium">
                  {t("লিঙ্গ *", "Gender *")}
                </label>
                <select
                  id="gender"
                  value={form.gender}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, gender: e.target.value }))
                  }
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm"
                >
                  <option value="MALE">{t("ছাত্র (পুরুষ)", "Male")}</option>
                  <option value="FEMALE">{t("ছাত্রী (মহিলা)", "Female")}</option>
                  <option value="OTHER">{t("অন্যান্য", "Other")}</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="classId" className="text-sm font-medium">
                  {t("শ্রেণি / জামাত *", "Class / Grade *")}
                </label>
                <select
                  id="classId"
                  required
                  value={form.classId}
                  onChange={(e) => {
                    const nextClassId = e.target.value;
                    if (!nextClassId) setSections([]);
                    setForm((p) => ({
                      ...p,
                      classId: nextClassId,
                      sectionId: "",
                    }));
                  }}
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm"
                >
                  <option value="">
                    {t("শ্রেণি নির্বাচন করুন", "Select class...")}
                  </option>
                  {config.classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sectionId" className="text-sm font-medium">
                  {t("শাখা (ঐচ্ছিক)", "Section (Optional)")}
                </label>
                <select
                  id="sectionId"
                  value={form.sectionId}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, sectionId: e.target.value }))
                  }
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm"
                >
                  <option value="">
                    {t("শাখা নির্বাচন করুন", "Select section...")}
                  </option>
                  {(form.classId ? sections : []).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="residentialType"
                  className="text-sm font-medium"
                >
                  {t("আবাসিক ধরন *", "Residential Type *")}
                </label>
                <select
                  id="residentialType"
                  value={form.residentialType}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, residentialType: e.target.value }))
                  }
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm"
                >
                  <option value="NON_RESIDENTIAL">
                    {t("অনাবাসিক", "Non-Residential (Day)")}
                  </option>
                  <option value="RESIDENTIAL">
                    {t("আবাসিক", "Residential (Hostel)")}
                  </option>
                  <option value="DAY_CARE">{t("ডে-কেয়ার", "Day-Care")}</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="quranWing" className="text-sm font-medium">
                  {t("কুরআন বিভাগ (ঐচ্ছিক)", "Quran / Hefz Wing (Optional)")}
                </label>
                <select
                  id="quranWing"
                  value={form.quranWing}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, quranWing: e.target.value }))
                  }
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm"
                >
                  <option value="">{t("প্রযোজ্য নয়", "Not Applicable")}</option>
                  <option value="NOORANI">{t("নূরানী", "Noorani")}</option>
                  <option value="QAIDA">{t("কায়দা", "Qaida")}</option>
                  <option value="AMPARA">{t("আমপারা", "Ampara")}</option>
                  <option value="NAJERA">{t("নাযেরা", "Najera")}</option>
                  <option value="HEFZ">{t("হিফজ", "Hefz")}</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 border-t pt-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="guardianName" className="text-sm font-medium">
                  {t("অভিভাবকের নাম *", "Guardian Name *")}
                </label>
                <input
                  id="guardianName"
                  required
                  value={form.guardianName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, guardianName: e.target.value }))
                  }
                  placeholder={t("অভিভাবকের পূর্ণ নাম", "Guardian full name")}
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="guardianPhone" className="text-sm font-medium">
                  {t("অভিভাবকের মোবাইল নম্বর *", "Guardian Phone Number *")}
                </label>
                <input
                  id="guardianPhone"
                  type="tel"
                  required
                  value={form.guardianPhone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, guardianPhone: e.target.value }))
                  }
                  placeholder="01XXXXXXXXX"
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="presentAddress" className="text-sm font-medium">
                  {t("বর্তমান ঠিকানা", "Present Address")}
                </label>
                <input
                  id="presentAddress"
                  value={form.presentAddress}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, presentAddress: e.target.value }))
                  }
                  placeholder={t(
                    "বাসা, রাস্তা, থানা, জেলা",
                    "House, Road, Thana, District",
                  )}
                  className="h-11 w-full rounded-xl border bg-background px-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {effectiveAdmissionFee > 0 && (
              <div className="space-y-3 rounded-xl border bg-muted/20 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold">
                    {t("ভর্তি আবেদন ফি", "Admission Fee")}
                    {selectedClass ? ` (${selectedClass.name})` : ""}:{" "}
                    <span className="text-primary">
                      ৳{effectiveAdmissionFee.toLocaleString()}
                    </span>
                  </p>
                  {selectedClass?.feeSummary?.monthly ? (
                    <span className="text-xs text-muted-foreground">
                      {t("মাসিক বেতন:", "Monthly Tuition:")} ৳
                      {selectedClass.feeSummary.monthly.toLocaleString()}
                    </span>
                  ) : null}
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="paymentMethod"
                    className="text-xs font-medium text-muted-foreground"
                  >
                    {t("পেমেন্ট মাধ্যম নির্বাচন করুন", "Select Payment Method")}
                  </label>
                  <select
                    id="paymentMethod"
                    value={form.paymentMethod}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, paymentMethod: e.target.value }))
                    }
                    className="h-10 w-full rounded-lg border bg-background px-3 text-sm"
                  >
                    {paymentMethodOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <Button
              type="submit"
              disabled={submitting}
              className="h-12 w-full gap-2 rounded-xl text-base"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {submitting
                ? t("জমা দেওয়া হচ্ছে...", "Submitting...")
                : t("আবেদন জমা দিন", "Submit Application")}
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}
