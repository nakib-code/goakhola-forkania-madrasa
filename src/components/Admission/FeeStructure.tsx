"use client";

import { useEffect, useState } from "react";

interface ClassFeeSummary {
  admission: number;
  monthly: number | null;
  exam: number | null;
  session: number | null;
  transport: number | null;
  library: number | null;
  lab: number | null;
  other: number | null;
}

interface LiveClassFee {
  id: number;
  name: string;
  code: string;
  resolvedAdmissionFee?: number;
  feeSummary?: ClassFeeSummary;
}

const fallbackFees: Array<[string, string]> = [
  ["ভর্তি ফি", "৳ ৫,০০০"],
  ["মাসিক বেতন", "৳ ১,৫০০"],
  ["পরীক্ষার ফি", "৳ ৫০০"],
  ["অন্যান্য", "৳ ৩০০"],
];

const formatBDT = (value: number | null | undefined) =>
  value !== null && value !== undefined && Number.isFinite(value)
    ? `৳ ${Number(value).toLocaleString("en-BD")}`
    : "—";

const FeeStructure = () => {
  const [classes, setClasses] = useState<LiveClassFee[]>([]);
  const [defaultAdmissionFee, setDefaultAdmissionFee] = useState<number | null>(
    null,
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/admission/config", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active || !json?.data?.connected) return;
        if (Array.isArray(json.data.classes)) {
          setClasses(json.data.classes);
        }
        if (typeof json.data.admissionFee === "number") {
          setDefaultAdmissionFee(json.data.admissionFee);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const hasLiveClasses = loaded && classes.length > 0;

  return (
    <section className="py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-3xl font-bold">শ্রেণিভিত্তিক ফি কাঠামো</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {hasLiveClasses
                ? "প্রতিষ্ঠানের সর্বশেষ শ্রেণিভিত্তিক ভর্তি ও মাসিক ফি তালিকা।"
                : "ভর্তি ও মাসিক ফি সংক্রান্ত সাধারণ তথ্য।"}
            </p>
          </div>
          {hasLiveClasses &&
            defaultAdmissionFee !== null &&
            defaultAdmissionFee > 0 && (
              <span className="rounded-full border bg-muted/40 px-3 py-1 text-xs font-medium">
                সাধারণ ভর্তি ফি: {formatBDT(defaultAdmissionFee)}
              </span>
            )}
        </div>

        {hasLiveClasses ? (
          <div className="mt-8 overflow-x-auto rounded-xl border bg-background">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">শ্রেণি / জামাত</th>
                  <th className="px-4 py-3 text-right">ভর্তি ফি</th>
                  <th className="px-4 py-3 text-right">মাসিক বেতন</th>
                  <th className="px-4 py-3 text-right">পরীক্ষার ফি</th>
                  <th className="px-4 py-3 text-right">সেশন ফি</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {classes.map((cls) => {
                  const adm =
                    cls.resolvedAdmissionFee ??
                    cls.feeSummary?.admission ??
                    defaultAdmissionFee ??
                    0;
                  return (
                    <tr key={cls.id} className="hover:bg-muted/20">
                      <td className="px-4 py-3.5 font-medium">
                        {cls.name}{" "}
                        <span className="font-mono text-xs text-muted-foreground">
                          ({cls.code})
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold text-primary">
                        {formatBDT(adm)}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {formatBDT(cls.feeSummary?.monthly)}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {formatBDT(cls.feeSummary?.exam)}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {formatBDT(cls.feeSummary?.session)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-8 overflow-hidden rounded-xl border">
            {fallbackFees.map(([name, amount]) => (
              <div
                key={name}
                className="flex justify-between border-b p-5 last:border-0"
              >
                <span>{name}</span>
                <span className="font-semibold">{amount}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeeStructure;
