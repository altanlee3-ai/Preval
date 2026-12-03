"use client";

import { AlertTriangle, GraduationCap, Info, OctagonAlert, Radio, ShieldAlert, ShieldCheck, Siren, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { t, tr, type L, type Lang } from "@/lib/i18n";
import { LEVEL_KEYS, LEVEL_STYLE, type Level } from "@/lib/triage";
import { cn, formatDateTime } from "@/lib/utils";
import { Badge } from "./ui";

/* ------------------------------------------------------------------ */
/* Colour-coded warning system                                         */
/* One meaning per colour, used everywhere in the app. Colour is never */
/* the only signal: every tone also has its own icon and a word label, */
/* so it still works for colour-blind users and in print.              */
/* ------------------------------------------------------------------ */

export type Tone = "danger" | "high" | "caution" | "safe" | "info" | "learn";

export const TONE: Record<Tone, { icon: LucideIcon; label: L; meaning: L; box: string; title: string; iconCls: string; tag: string; swatch: string }> = {
  danger: {
    icon: Siren,
    label: { en: "Urgent", th: "เร่งด่วน" },
    meaning: { en: "Danger — get help now", th: "อันตราย — ขอความช่วยเหลือทันที" },
    box: "border-red-300 bg-red-50 text-red-950 dark:border-red-500/50 dark:bg-red-500/15 dark:text-red-50",
    title: "text-red-700 dark:text-red-300",
    iconCls: "text-red-600 dark:text-red-400",
    tag: "bg-red-600 text-white dark:bg-red-500",
    swatch: "bg-red-600",
  },
  high: {
    icon: OctagonAlert,
    label: { en: "Warning", th: "คำเตือน" },
    meaning: { en: "Higher risk — act soon or get advice", th: "ความเสี่ยงสูง — ควรรีบดูแลหรือปรึกษา" },
    box: "border-orange-300 bg-orange-50 text-orange-950 dark:border-orange-500/50 dark:bg-orange-500/15 dark:text-orange-50",
    title: "text-orange-700 dark:text-orange-300",
    iconCls: "text-orange-600 dark:text-orange-400",
    tag: "bg-orange-600 text-white dark:bg-orange-500 dark:text-orange-950",
    swatch: "bg-orange-500",
  },
  caution: {
    icon: AlertTriangle,
    label: { en: "Caution", th: "ควรระวัง" },
    meaning: { en: "Take care — watch and adjust", th: "ควรระวัง — สังเกตและปรับตัว" },
    box: "border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-500/50 dark:bg-amber-500/15 dark:text-amber-50",
    title: "text-amber-800 dark:text-amber-300",
    iconCls: "text-amber-600 dark:text-amber-400",
    tag: "bg-amber-400 text-amber-950",
    swatch: "bg-amber-400",
  },
  safe: {
    icon: ShieldCheck,
    label: { en: "Healthy habit", th: "นิสัยสุขภาพดี" },
    meaning: { en: "Safe — good habits that protect you", th: "ปลอดภัย — นิสัยที่ช่วยปกป้องคุณ" },
    box: "border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-500/50 dark:bg-emerald-500/15 dark:text-emerald-50",
    title: "text-emerald-700 dark:text-emerald-300",
    iconCls: "text-emerald-600 dark:text-emerald-400",
    tag: "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-emerald-950",
    swatch: "bg-emerald-500",
  },
  info: {
    icon: Info,
    label: { en: "Info", th: "ข้อมูล" },
    meaning: { en: "Information — good to know", th: "ข้อมูล — ควรรู้ไว้" },
    box: "border-sky-300 bg-sky-50 text-sky-950 dark:border-sky-500/50 dark:bg-sky-500/15 dark:text-sky-50",
    title: "text-sky-700 dark:text-sky-300",
    iconCls: "text-sky-600 dark:text-sky-400",
    tag: "bg-sky-600 text-white dark:bg-sky-500 dark:text-sky-950",
    swatch: "bg-sky-500",
  },
  learn: {
    icon: GraduationCap,
    label: { en: "Learn", th: "เรียนรู้" },
    meaning: { en: "Learn & share — knowledge to pass on", th: "เรียนรู้และแบ่งปัน — ความรู้ที่ส่งต่อได้" },
    box: "border-indigo-300 bg-indigo-50 text-indigo-950 dark:border-indigo-400/50 dark:bg-indigo-500/15 dark:text-indigo-50",
    title: "text-indigo-700 dark:text-indigo-300",
    iconCls: "text-indigo-600 dark:text-indigo-300",
    tag: "bg-indigo-600 text-white dark:bg-indigo-400 dark:text-indigo-950",
    swatch: "bg-indigo-500",
  },
};

export const LEVEL_TONE: Record<Level, Tone> = { 0: "safe", 1: "caution", 2: "high", 3: "danger" };

/** Small solid tag: icon + word. Shown on every coloured notice so meaning never depends on colour alone. */
export function ToneTag({ tone, lang, label, className }: { tone: Tone; lang: Lang; label?: ReactNode; className?: string }) {
  const s = TONE[tone];
  const I = s.icon;
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wide", s.tag, className)}>
      <I className="size-3" aria-hidden /> {label ?? tr(s.label, lang)}
    </span>
  );
}

/** Colour-coded message box. tone decides colour, icon and the default label. */
export function Notice({ tone, lang, title, children, label, compact, className, alert }: { tone: Tone; lang: Lang; title?: ReactNode; children?: ReactNode; label?: ReactNode | false; compact?: boolean; className?: string; alert?: boolean }) {
  const s = TONE[tone];
  const I = s.icon;
  return (
    <div role={alert ?? tone === "danger" ? "alert" : undefined} className={cn("flex gap-3 rounded-2xl border text-sm", compact ? "p-3" : "p-4", s.box, className)}>
      <I className={cn("mt-0.5 shrink-0", compact ? "size-4" : "size-5", s.iconCls, tone === "danger" && "animate-pulse-soft")} aria-hidden />
      <div className="min-w-0 flex-1">
        {(label !== false || title) && (
          <p className="flex flex-wrap items-center gap-2">
            {label !== false && <ToneTag tone={tone} lang={lang} label={label || undefined} />}
            {title && <span className={cn("font-semibold", s.title)}>{title}</span>}
          </p>
        )}
        {children && <div className={cn("leading-relaxed", (label !== false || title) && "mt-1.5")}>{children}</div>}
      </div>
    </div>
  );
}

/** Legend explaining what each colour means. */
export function ColorKey({ lang, className, tones = ["danger", "high", "caution", "safe", "info", "learn"] }: { lang: Lang; className?: string; tones?: Tone[] }) {
  const th = lang === "th";
  return (
    <div className={className}>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {tones.map((k) => {
          const s = TONE[k];
          const I = s.icon;
          return (
            <li key={k} className={cn("flex items-center gap-2.5 rounded-xl border px-3 py-2 text-sm", s.box)}>
              <span className={cn("grid size-7 shrink-0 place-items-center rounded-lg", s.tag)}>
                <I className="size-4" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className={cn("block font-semibold leading-tight", s.title)}>{tr(s.label, lang)}</span>
                <span className="block text-xs leading-snug opacity-90">{tr(s.meaning, lang)}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-xs text-muted">
        {th
          ? "ทุกสีมาพร้อมไอคอนและคำกำกับเสมอ จึงอ่านได้แม้ผู้ที่มองเห็นสีได้ไม่ชัด"
          : "Every colour always comes with its own icon and word, so the meaning is clear even for colour-blind readers."}
      </p>
    </div>
  );
}

export function LevelIcon({ level, className }: { level: Level; className?: string }) {
  const I = TONE[LEVEL_TONE[level]].icon;
  return <I className={className} />;
}

export function LevelBadge({ level, lang }: { level: Level; lang: Lang }) {
  const s = LEVEL_STYLE[level];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1", s.bg, s.text, s.ring)}>
      <LevelIcon level={level} className="size-3.5" />
      {t(LEVEL_KEYS[level], lang)}
    </span>
  );
}

/** Four-step scale visual: makes it clear these are categories, not probabilities. */
export function LevelScale({ level, lang }: { level: Level; lang: Lang }) {
  return (
    <div>
      <div className="grid grid-cols-4 gap-1.5">
        {([0, 1, 2, 3] as Level[]).map((l) => (
          <motion.div
            key={l}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: l * 0.08 }}
            className={cn("h-2.5 origin-left rounded-full", l <= level ? LEVEL_STYLE[l].dot : "bg-slate-200 dark:bg-slate-700")}
          />
        ))}
      </div>
      <div className="mt-2 grid grid-cols-4 gap-1.5 text-[11px] leading-tight text-muted">
        {([0, 1, 2, 3] as Level[]).map((l) => (
          <span key={l} className={cn(l === level && cn("font-semibold", LEVEL_STYLE[l].text))}>
            {t(LEVEL_KEYS[l], lang)}
          </span>
        ))}
      </div>
    </div>
  );
}

export function DataSourceTag({ live, source, time, lang }: { live: boolean; source: ReactNode; time?: string; lang: Lang }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
      {live ? (
        <Badge tone="green">
          <Radio className="size-3" /> {t("live_data", lang)}
        </Badge>
      ) : (
        <Badge tone="amber">
          <ShieldAlert className="size-3" /> {t("simulated", lang)}
        </Badge>
      )}
      <span>
        {t("source", lang)}: {source}
      </span>
      {time && (
        <span>
          · {t("last_updated", lang)}: {formatDateTime(time, lang)}
        </span>
      )}
    </div>
  );
}

export function Gauge({ value, max, color, label, sub, size = 132 }: { value: number | null; max: number; color: string; label: ReactNode; sub?: ReactNode; size?: number }) {
  const r = (size - 16) / 2;
  const c = Math.PI * r; // half circle
  const pct = value == null ? 0 : Math.min(1, Math.max(0, value / max));
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size / 2 + 14} viewBox={`0 0 ${size} ${size / 2 + 14}`} aria-hidden>
        <path d={`M8 ${size / 2 + 6} A ${r} ${r} 0 0 1 ${size - 8} ${size / 2 + 6}`} fill="none" stroke="var(--surface-2)" strokeWidth="12" strokeLinecap="round" />
        <motion.path
          d={`M8 ${size / 2 + 6} A ${r} ${r} 0 0 1 ${size - 8} ${size / 2 + 6}`}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      <div className="-mt-9 text-center">
        <div className="text-2xl font-bold tabular-nums">{value == null ? "—" : Math.round(value)}</div>
        <div className="text-xs font-semibold" style={{ color: `color-mix(in oklab, ${color} 62%, var(--text))` }}>
          {label}
        </div>
        {sub && <div className="mt-0.5 text-[11px] text-muted">{sub}</div>}
      </div>
    </div>
  );
}

export function EmergencyBox({ lang, children }: { lang: Lang; children?: ReactNode }) {
  return (
    <Notice tone="danger" lang={lang} title={t("emergency_line", lang)} className="border-2">
      {children}
    </Notice>
  );
}

export function SeverityPill({ v }: { v: number }) {
  const c = v >= 7 ? "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300" : v >= 4 ? "bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300";
  return <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums", c)}>{v}/10</span>;
}
