"use client";

import { ArrowRight, BookOpenCheck, Palette } from "lucide-react";
import Link from "next/link";
import { tr, type L, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { ColorKey, TONE, type Tone } from "./health";
import { Card } from "./ui";

/** The project's three aims. Shared by the home page, Research page and README so the wording stays the same. */
export const MISSION: { lead: L; pillars: { tone: Tone; title: L; text: L }[] } = {
  lead: {
    en: "Prevo doesn't only warn people about illness. It aims to prevent or slow illness down, and to educate today's population and the next generation, so that fewer people get ill in the first place.",
    th: "Prevo ไม่ได้แค่เตือนเรื่องโรค แต่มุ่งป้องกันหรือชะลอการเจ็บป่วย และให้ความรู้แก่ประชาชนวันนี้และคนรุ่นต่อไป เพื่อให้มีคนป่วยน้อยลงตั้งแต่ต้น",
  },
  pillars: [
    {
      tone: "caution",
      title: { en: "Warn", th: "เตือน" },
      text: { en: "Spot risks early with colour-coded symptom levels and environment alerts.", th: "รู้ความเสี่ยงได้เร็วด้วยระดับอาการและการแจ้งเตือนสิ่งแวดล้อมที่ใช้สีบอกความรุนแรง" },
    },
    {
      tone: "safe",
      title: { en: "Prevent", th: "ป้องกัน" },
      text: { en: "Simple daily habits and evidence-based advice that lower risk and help slow illness down.", th: "นิสัยประจำวันง่าย ๆ และคำแนะนำตามหลักฐานที่ช่วยลดความเสี่ยงและชะลอการเจ็บป่วย" },
    },
    {
      tone: "learn",
      title: { en: "Educate", th: "ให้ความรู้" },
      text: { en: "Learn why, not just what, then pass it on to family, friends and younger students.", th: "เรียนรู้ว่า “ทำไม” ไม่ใช่แค่ “ทำอะไร” แล้วส่งต่อให้ครอบครัว เพื่อน และน้อง ๆ" },
    },
  ],
};

export function MissionCard({ lang, showKey = true, className }: { lang: Lang; showKey?: boolean; className?: string }) {
  const th = lang === "th";
  return (
    <Card className={cn("p-5 sm:p-6", className)}>
      <p className="text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">{th ? "พันธกิจของเรา" : "Our mission"}</p>
      <h2 className="mt-1 text-xl font-bold tracking-tight">{th ? "เตือน · ป้องกัน · ให้ความรู้" : "Warn · Prevent · Educate"}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{tr(MISSION.lead, lang)}</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {MISSION.pillars.map((p) => {
          const s = TONE[p.tone];
          const I = s.icon;
          return (
            <li key={p.title.en} className={cn("rounded-2xl border p-4", s.box)}>
              <p className={cn("flex items-center gap-2 font-semibold", s.title)}>
                <span className={cn("grid size-7 place-items-center rounded-lg", s.tag)}>
                  <I className="size-4" aria-hidden />
                </span>
                {tr(p.title, lang)}
              </p>
              <p className="mt-2 text-sm leading-relaxed">{tr(p.text, lang)}</p>
            </li>
          );
        })}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <Link href="/prevention#teach" className="inline-flex items-center gap-1 font-medium text-brand-600 hover:underline dark:text-brand-400">
          <BookOpenCheck className="size-4" /> {th ? "เรียนรู้และส่งต่อความรู้" : "Learn it, then teach it"} <ArrowRight className="size-4" />
        </Link>
      </div>
      {showKey && (
        <details className="mt-4 rounded-2xl border border-soft p-4 text-sm">
          <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold [&::-webkit-details-marker]:hidden">
            <Palette className="size-4 text-brand-600 dark:text-brand-400" /> {th ? "คู่มือสี: แต่ละสีหมายถึงอะไร" : "Colour guide: what each colour means"}
          </summary>
          <ColorKey lang={lang} className="mt-3" />
        </details>
      )}
    </Card>
  );
}
