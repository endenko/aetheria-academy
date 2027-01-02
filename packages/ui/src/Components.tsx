"use client";
import React from "react";
import type {
  CharacterAnimationState,
  CharacterId,
  ContentStatus,
  SubjectId,
} from "@aetheria/shared-types";
import { SUBJECT_THEMES } from "@aetheria/design-system";
import { ACADEMY_CHARACTERS } from "@aetheria/animation-engine";
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  Maximize2,
  Bookmark,
  Download,
  HelpCircle,
  Award,
  BookOpen,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { CharacterAvatar } from "./Characters";
import { MathFormula } from "./MathFormula";

export interface AcademyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "gold" | "ghost" | "burgundy";
  size?: "md" | "lg";
}

export function AcademyButton({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: AcademyButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8E7] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none";
  const sizes = size === "lg" ? "min-h-[52px] px-6 text-base rounded-2xl" : "min-h-[44px] px-4 text-sm sm:text-base rounded-xl";
  const variants: Record<NonNullable<AcademyButtonProps["variant"]>, string> = {
    primary: "bg-[#426B57] text-[#FFF8E7] hover:bg-[#355847] border border-[#2F4E3E] shadow-[0_2px_0_#274234] active:translate-y-[1px]",
    secondary: "bg-[#F4E4C1] text-[#243447] hover:bg-[#EAD4A5] border border-[#C99A43] shadow-[0_2px_0_rgba(116,81,60,0.22)] active:translate-y-[1px]",
    gold: "bg-gradient-to-b from-[#D7AC54] to-[#C29137] text-[#243447] hover:from-[#CCA048] hover:to-[#B5852E] border border-[#9E7328] shadow-[0_2px_0_#7F5B1E] active:translate-y-[1px]",
    burgundy: "bg-[#8C3B47] text-[#FFF8E7] hover:bg-[#75303A] border border-[#61252E] shadow-[0_2px_0_#4E1D24] active:translate-y-[1px]",
    ghost: "bg-transparent text-[#243447] hover:bg-[#F4E4C1]/65 border border-transparent hover:border-[#C99A43]/60",
  };
  return (
    <button className={`${base} ${sizes} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function AcademyCard({
  children,
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-gradient-to-b from-[#FFFDF7] to-[#FBF4E4] border border-[#C99A43]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_12px_28px_-14px_rgba(36,52,71,0.18)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function ParchmentPanel({
  title,
  subtitle,
  action,
  children,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`relative rounded-3xl bg-gradient-to-br from-[#F7E9C9]/80 via-[#F4E4C1]/60 to-[#FFF8E7]/85 border border-[#C99A43]/75 p-5 sm:p-7 shadow-[inset_0_1px_0_rgba(255,252,240,0.92),inset_0_0_0_4px_rgba(255,248,231,0.45),0_12px_28px_-14px_rgba(116,81,60,0.22)] ${className}`}
    >
      {/* Antique brass corner accents */}
      <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t-2 border-l-2 border-[#C99A43]/80 rounded-tl-sm" />
      <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t-2 border-r-2 border-[#C99A43]/80 rounded-tr-sm" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b-2 border-l-2 border-[#C99A43]/80 rounded-bl-sm" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b-2 border-r-2 border-[#C99A43]/80 rounded-br-sm" />
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#C99A43]/40 pb-3.5">
          <div>
            {title && <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#243447]">{title}</h2>}
            {subtitle && <p className="text-sm text-[#5A4636] mt-0.5">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

const STATUS_BADGE_MAP: Record<ContentStatus, { label: string; cls: string }> = {
  verified: { label: "Đã kiểm chứng", cls: "bg-[#426B57]/15 text-[#2E5240] border-[#426B57]/40" },
  implemented: { label: "Tương tác trực tiếp", cls: "bg-[#A9D9EE]/35 text-[#1F4B66] border-[#5B9EC2]/50" },
  draft: { label: "Bản nháp", cls: "bg-[#F6CD91]/40 text-[#6F4812] border-[#C99A43]/50" },
  planned: { label: "Đang quy hoạch", cls: "bg-[#243447]/10 text-[#243447] border-[#243447]/25" },
};

export function StatusBadge({ status }: { status: ContentStatus }) {
  const cfg = STATUS_BADGE_MAP[status];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cfg.cls}`}>
      {status === "verified" && <CheckCircle2 className="w-3.5 h-3.5" />}
      {cfg.label}
    </span>
  );
}

export function LessonCard({
  title,
  subject,
  grade,
  durationMinutes,
  status,
  summary,
  footer,
}: {
  title: string;
  subject: SubjectId;
  grade: number;
  durationMinutes: number;
  status: ContentStatus;
  summary: string;
  footer?: React.ReactNode;
}) {
  const theme = SUBJECT_THEMES[subject];
  return (
    <AcademyCard className="relative overflow-hidden pl-6 pr-5 py-5 flex flex-col justify-between academy-interactive-card">
      {/* Antique Book Binding Spine */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-2.5 border-r border-[#243447]/15"
        style={{ backgroundColor: theme.accentHex }}
      />
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#243447] border border-[#243447]/15"
            style={{ backgroundColor: theme.accentHex }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            {theme.nameVi} · Lớp {grade}
          </span>
          <StatusBadge status={status} />
        </div>
        <h3 className="font-serif text-lg font-bold text-[#243447] leading-snug">{title}</h3>
        <p className="mt-2 text-sm text-[#4A433B] leading-relaxed">{summary}</p>
      </div>
      <div className="mt-4 pt-3 border-t border-[#C99A43]/30 flex items-center justify-between gap-2">
        <span className="text-xs font-mono text-[#74513C]">{durationMinutes} phút học</span>
        {footer}
      </div>
    </AcademyCard>
  );
}

export function FormulaCard({
  nameVi,
  latex,
  subject,
  grades,
  explanationVi,
  action,
}: {
  nameVi: string;
  latex: string;
  subject: SubjectId;
  grades: number[];
  explanationVi: string;
  action?: React.ReactNode;
}) {
  const theme = SUBJECT_THEMES[subject];
  return (
    <AcademyCard className="p-5 flex flex-col justify-between academy-interactive-card relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1" style={{ backgroundColor: theme.accentHex }} />
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-[#243447] border border-[#243447]/15"
            style={{ backgroundColor: theme.accentHex }}
          >
            {theme.nameVi}
          </span>
          <span className="text-xs font-mono text-[#74513C]">Lớp {grades.join(", ")}</span>
        </div>
        <h3 className="font-serif text-base font-bold text-[#243447]">{nameVi}</h3>
        <div className="my-3 rounded-xl bg-gradient-to-b from-[#FFF9EB] to-[#F4E4C1]/65 border border-[#C99A43]/55 px-3 py-2.5 text-center text-[#243447] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
          <MathFormula latex={latex} displayMode />
        </div>
        <p className="text-sm text-[#4A433B] line-clamp-2">{explanationVi}</p>
      </div>
      {action && <div className="mt-4 pt-3 border-t border-[#C99A43]/30">{action}</div>}
    </AcademyCard>
  );
}

export function SimulationCard({
  code,
  titleVi,
  subject,
  grades,
  interactionVi,
  status,
  mvpBadge,
  action,
}: {
  code: string;
  titleVi: string;
  subject: SubjectId;
  grades: number[];
  interactionVi: string;
  status: ContentStatus;
  mvpBadge?: boolean;
  action?: React.ReactNode;
}) {
  const theme = SUBJECT_THEMES[subject];
  return (
    <AcademyCard className="p-5 flex flex-col justify-between academy-interactive-card relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1.5" style={{ backgroundColor: theme.accentHex }} />
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 pt-1">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-[#243447] text-[#F6CD91] border border-[#C99A43]/50">
              {code}
            </span>
            <span
              className="text-xs font-semibold px-2.5 py-0.5 rounded-full text-[#243447]"
              style={{ backgroundColor: theme.accentHex }}
            >
              {theme.nameVi}
            </span>
            {mvpBadge && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-[#C99A43]/25 text-[#74513C] border border-[#C99A43]/40">
                <Sparkles className="w-3 h-3" /> Trọng tâm
              </span>
            )}
          </div>
          <StatusBadge status={status} />
        </div>
        <h3 className="font-serif text-lg font-bold text-[#243447] leading-snug">{titleVi}</h3>
        <p className="mt-2 text-sm text-[#4A433B] leading-relaxed">{interactionVi}</p>
      </div>
      <div className="mt-4 pt-3 border-t border-[#C99A43]/30 flex items-center justify-between gap-2">
        <span className="text-xs font-mono text-[#74513C]">Lớp {grades.join(", ")}</span>
        {action}
      </div>
    </AcademyCard>
  );
}

export function SubjectCard({
  subject,
  simulationCount,
  formulaCount,
  descriptionVi,
  action,
}: {
  subject: SubjectId;
  simulationCount: number;
  formulaCount: number;
  descriptionVi: string;
  action?: React.ReactNode;
}) {
  const theme = SUBJECT_THEMES[subject];
  return (
    <AcademyCard className="p-5 overflow-hidden relative flex flex-col justify-between academy-interactive-card">
      <div
        className="h-2.5 w-full absolute top-0 left-0 border-b border-[#243447]/10"
        style={{ backgroundColor: theme.accentHex }}
      />
      {/* Subtle architectural watermark corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -bottom-6 w-28 h-28 rounded-full opacity-20"
        style={{ backgroundColor: theme.accentHex }}
      />
      <div>
        <div className="flex items-start justify-between gap-3 pt-1.5">
          <div>
            <p className="text-xs font-semibold text-[#74513C]">{theme.locationVi}</p>
            <h3 className="font-serif text-xl font-bold text-[#243447] mt-0.5">{theme.nameVi}</h3>
          </div>
          <CharacterAvatar character={theme.characterId} state="Idle" size={64} />
        </div>
        <p className="mt-3 text-sm text-[#4A433B] leading-relaxed relative z-10">{descriptionVi}</p>
        <div className="mt-4 flex items-center gap-2.5 text-xs font-mono text-[#243447] relative z-10">
          <span className="rounded-lg bg-[#FFF8E7] border border-[#C99A43]/50 px-2.5 py-1 font-semibold">
            {simulationCount} mô phỏng
          </span>
          <span className="rounded-lg bg-[#FFF8E7] border border-[#C99A43]/50 px-2.5 py-1 font-semibold">
            {formulaCount} công thức
          </span>
        </div>
      </div>
      {action && <div className="mt-4 relative z-10">{action}</div>}
    </AcademyCard>
  );
}

export function ProgressRing({
  percent,
  size = 76,
  label,
}: {
  percent: number;
  size?: number;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const stroke = 7;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - clamped / 100);
  return (
    <div className="inline-flex flex-col items-center gap-1">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label={`Tiến độ ${clamped}%`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F4E4C1" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#426B57"
          strokeWidth={stroke}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <text
          x="50%"
          y="53%"
          textAnchor="middle"
          className="fill-[#243447] font-mono text-sm font-bold"
        >
          {clamped}%
        </text>
      </svg>
      {label && <span className="text-xs font-medium text-[#5A4636]">{label}</span>}
    </div>
  );
}

export function AchievementBadge({
  titleVi,
  descriptionVi,
  unlocked,
  xpBonus,
}: {
  titleVi: string;
  descriptionVi: string;
  unlocked: boolean;
  xpBonus: number;
}) {
  return (
    <div
      className={`rounded-2xl border p-4 flex items-start gap-3 transition-all ${
        unlocked
          ? "bg-gradient-to-br from-[#FFFDF7] to-[#F7EED8] border-[#C99A43] ring-1 ring-[#C99A43]/40 shadow-[0_8px_22px_-12px_rgba(201,154,67,0.7)]"
          : "bg-[#F4E4C1]/30 border-[#C99A43]/30 opacity-75"
      }`}
    >
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
          unlocked
            ? "bg-gradient-to-b from-[#F6CD91] to-[#C99A43] text-[#243447] border-[#9E7328] shadow-sm"
            : "bg-[#243447]/15 text-[#74513C] border-transparent"
        }`}
      >
        <Award className="w-6 h-6" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-serif font-bold text-[#243447] text-sm">{titleVi}</h4>
            <span className="text-xs font-mono text-[#426B57] font-semibold">+{xpBonus} XP</span>
          </div>
          {unlocked && (
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#426B57] text-[#FFF8E7]">
              ✓ Đã đạt
            </span>
          )}
        </div>
        <p className="text-xs text-[#5A4636] mt-1 leading-relaxed">{descriptionVi}</p>
      </div>
    </div>
  );
}

export function CharacterDialogue({
  character,
  state = "Explaining",
  message,
  action,
}: {
  character: CharacterId;
  state?: CharacterAnimationState;
  message: string;
  action?: React.ReactNode;
}) {
  const profile = ACADEMY_CHARACTERS[character];
  return (
    <div className="rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/60 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm">
      <CharacterAvatar character={character} state={state} size={74} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-serif font-bold text-[#243447]">{profile.nameVi}</span>
          <span className="text-xs rounded-full bg-[#F4E4C1] px-2.5 py-0.5 text-[#74513C] font-medium">
            {profile.roleVi}
          </span>
        </div>
        <p className="mt-1.5 text-sm sm:text-base text-[#282622] leading-relaxed">“{message}”</p>
        {action && <div className="mt-3">{action}</div>}
      </div>
    </div>
  );
}

export function ParameterSlider({
  label,
  symbol,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  disabled,
  highlighted,
}: {
  label: string;
  symbol?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (val: number) => void;
  disabled?: boolean;
  highlighted?: boolean;
}) {
  const id = `slider-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div
      className={`rounded-xl p-3 border transition-colors ${
        highlighted
          ? "bg-[#F6CD91]/30 border-[#C99A43] ring-2 ring-[#C99A43]/40"
          : "bg-[#FFF8E7] border-[#C99A43]/35"
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <label htmlFor={id} className="text-sm font-semibold text-[#243447] flex items-center gap-1.5">
          {symbol && (
            <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[#243447] text-[#FFF8E7]">
              {symbol}
            </span>
          )}
          {label}
        </label>
        <div className="flex items-center gap-1">
          <input
            aria-label={`${label} (nhập số)`}
            type="number"
            value={Number(value.toFixed(4))}
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              if (Number.isFinite(parsed)) onChange(parsed);
            }}
            className="w-20 rounded-lg border border-[#C99A43]/60 bg-[#FFFDF7] px-2 py-1 text-right font-mono text-sm font-semibold text-[#243447] focus:outline-none focus:ring-2 focus:ring-[#C99A43]"
          />
          {unit && <span className="text-xs font-mono text-[#74513C] min-w-[28px]">{unit}</span>}
        </div>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#426B57] cursor-pointer h-2 rounded-lg"
      />
      <div className="flex justify-between text-[11px] font-mono text-[#74513C] mt-0.5">
        <span>{min} {unit}</span>
        <span>{max} {unit}</span>
      </div>
    </div>
  );
}

export function ScientificInput({
  label,
  value,
  unit,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  unit?: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-[#243447] mb-1">{label}</span>
      <div className="flex items-center rounded-xl border border-[#C99A43]/60 bg-[#FFFDF7] overflow-hidden focus-within:ring-2 focus-within:ring-[#C99A43]">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3.5 py-2.5 text-base font-mono text-[#282622] bg-transparent focus:outline-none"
        />
        {unit && (
          <span className="px-3 py-2.5 bg-[#F4E4C1]/70 text-xs font-mono font-semibold text-[#74513C] border-l border-[#C99A43]/40">
            {unit}
          </span>
        )}
      </div>
    </label>
  );
}

export function ExperimentToolbar({
  running,
  speed,
  onToggleRun,
  onReset,
  onStep,
  onSpeedChange,
  onSave,
  onExportCsv,
  onToggleFullscreen,
  onHelp,
  extraToggles,
}: {
  running: boolean;
  speed: number;
  onToggleRun: () => void;
  onReset: () => void;
  onStep: () => void;
  onSpeedChange: (speed: number) => void;
  onSave?: () => void;
  onExportCsv?: () => void;
  onToggleFullscreen?: () => void;
  onHelp?: () => void;
  extraToggles?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#243447] text-[#FFF8E7] px-3.5 py-2.5 border border-[#C99A43]/70">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onToggleRun}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-[#426B57] hover:bg-[#355847] text-sm font-semibold cursor-pointer"
        >
          {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {running ? "Tạm dừng" : "Chạy thí nghiệm"}
        </button>
        <button
          type="button"
          onClick={onStep}
          title="Tiến 1 bước thời gian"
          className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-xl bg-[#FFF8E7]/10 hover:bg-[#FFF8E7]/20 text-sm cursor-pointer"
        >
          <StepForward className="w-4 h-4" />
          <span className="hidden sm:inline">Bước</span>
        </button>
        <button
          type="button"
          onClick={onReset}
          title="Đặt lại thí nghiệm"
          className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-xl bg-[#FFF8E7]/10 hover:bg-[#FFF8E7]/20 text-sm cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="hidden sm:inline">Đặt lại</span>
        </button>
        <div className="flex items-center gap-1 bg-[#FFF8E7]/10 rounded-xl px-2 py-1">
          {[0.25, 0.5, 1, 2].map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => onSpeedChange(sp)}
              className={`px-2 py-1 rounded-lg text-xs font-mono cursor-pointer ${
                speed === sp ? "bg-[#C99A43] text-[#243447] font-bold" : "text-[#FFF8E7]/85 hover:bg-[#FFF8E7]/15"
              }`}
            >
              {sp}x
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {extraToggles}
        {onSave && (
          <button
            type="button"
            onClick={onSave}
            className="inline-flex items-center gap-1 min-h-[38px] px-3 rounded-xl bg-[#C99A43] text-[#243447] font-semibold text-xs hover:bg-[#B88935] cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5" /> Lưu thí nghiệm
          </button>
        )}
        {onExportCsv && (
          <button
            type="button"
            onClick={onExportCsv}
            title="Xuất dữ liệu CSV"
            className="inline-flex items-center gap-1 min-h-[38px] px-2.5 rounded-xl bg-[#FFF8E7]/10 hover:bg-[#FFF8E7]/20 text-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> CSV
          </button>
        )}
        {onToggleFullscreen && (
          <button
            type="button"
            onClick={onToggleFullscreen}
            title="Toàn màn hình"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FFF8E7]/10 hover:bg-[#FFF8E7]/20 cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        )}
        {onHelp && (
          <button
            type="button"
            onClick={onHelp}
            title="Hướng dẫn nhanh"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#FFF8E7]/10 hover:bg-[#FFF8E7]/20 cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export function BookNavigation({
  steps,
  activeIndex,
  onSelect,
}: {
  steps: Array<{ id: string; label: string }>;
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <nav aria-label="Tiến trình bài học" className="flex flex-wrap gap-2">
      {steps.map((st, idx) => (
        <button
          key={st.id}
          type="button"
          onClick={() => onSelect(idx)}
          className={`min-h-[40px] px-3.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
            idx === activeIndex
              ? "bg-[#243447] text-[#FFF8E7] border-[#C99A43]"
              : idx < activeIndex
              ? "bg-[#426B57]/15 text-[#2E5240] border-[#426B57]/40"
              : "bg-[#FFF8E7] text-[#5A4636] border-[#C99A43]/40 hover:bg-[#F4E4C1]"
          }`}
        >
          {st.label}
        </button>
      ))}
    </nav>
  );
}
