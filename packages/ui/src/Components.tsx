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
    primary: "bg-[#426B57] text-[#FFF8E7] hover:bg-[#355847] border border-[#2F4E3E] shadow-sm",
    secondary: "bg-[#F4E4C1] text-[#243447] hover:bg-[#ECD6A5] border border-[#C99A43]",
    gold: "bg-[#C99A43] text-[#243447] hover:bg-[#B88935] border border-[#9E7328] shadow-sm",
    burgundy: "bg-[#8C3B47] text-[#FFF8E7] hover:bg-[#75303A] border border-[#61252E]",
    ghost: "bg-transparent text-[#243447] hover:bg-[#F4E4C1]/60 border border-transparent hover:border-[#C99A43]/60",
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
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-[#FFFDF7] border border-[#C99A43]/45 shadow-[0_8px_24px_-8px_rgba(36,52,71,0.12)] ${className}`}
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
      className={`rounded-2xl bg-[#F4E4C1]/55 border border-[#C99A43]/60 p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,248,231,0.85),0_8px_20px_-10px_rgba(116,81,60,0.18)] ${className}`}
    >
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#C99A43]/35 pb-3">
          <div>
            {title && <h2 className="font-serif text-xl font-bold text-[#243447]">{title}</h2>}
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
    <AcademyCard className="p-5 flex flex-col justify-between hover:border-[#C99A43] transition-colors">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#243447]"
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
      <div className="mt-4 pt-3 border-t border-[#C99A43]/25 flex items-center justify-between gap-2">
        <span className="text-xs font-mono text-[#74513C]">{durationMinutes} phút học tương tác</span>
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
    <AcademyCard className="p-5 flex flex-col justify-between hover:border-[#C99A43] transition-colors">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-[#243447]"
            style={{ backgroundColor: theme.accentHex }}
          >
            {theme.nameVi}
          </span>
          <span className="text-xs font-mono text-[#74513C]">Lớp {grades.join(", ")}</span>
        </div>
        <h3 className="font-serif text-base font-bold text-[#243447]">{nameVi}</h3>
        <div className="my-3 rounded-xl bg-[#FFF8E7] border border-[#C99A43]/35 px-3 py-2 text-center text-[#243447]">
          <MathFormula latex={latex} displayMode />
        </div>
        <p className="text-sm text-[#4A433B] line-clamp-2">{explanationVi}</p>
      </div>
      {action && <div className="mt-4 pt-3 border-t border-[#C99A43]/25">{action}</div>}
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
    <AcademyCard className="p-5 flex flex-col justify-between hover:border-[#C99A43] transition-colors">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#243447] text-[#FFF8E7]">
              {code}
            </span>
            <span
              className="text-xs font-semibold px-2.5 py-0.5 rounded-full text-[#243447]"
              style={{ backgroundColor: theme.accentHex }}
            >
              {theme.nameVi}
            </span>
            {mvpBadge && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-[#C99A43]/25 text-[#74513C]">
                <Sparkles className="w-3 h-3" /> Trọng tâm
              </span>
            )}
          </div>
          <StatusBadge status={status} />
        </div>
        <h3 className="font-serif text-lg font-bold text-[#243447] leading-snug">{titleVi}</h3>
        <p className="mt-2 text-sm text-[#4A433B] leading-relaxed">{interactionVi}</p>
      </div>
      <div className="mt-4 pt-3 border-t border-[#C99A43]/25 flex items-center justify-between gap-2">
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
    <AcademyCard className="p-5 overflow-hidden relative">
      <div
        className="h-2 w-full absolute top-0 left-0"
        style={{ backgroundColor: theme.accentHex }}
      />
      <div className="flex items-start justify-between gap-3 pt-1">
        <div>
          <p className="text-xs font-semibold text-[#74513C]">{theme.locationVi}</p>
          <h3 className="font-serif text-xl font-bold text-[#243447] mt-0.5">{theme.nameVi}</h3>
        </div>
        <CharacterAvatar character={theme.characterId} state="Idle" size={62} />
      </div>
      <p className="mt-3 text-sm text-[#4A433B] leading-relaxed">{descriptionVi}</p>
      <div className="mt-4 flex items-center gap-3 text-xs font-mono text-[#243447]">
        <span className="rounded-lg bg-[#FFF8E7] border border-[#C99A43]/40 px-2.5 py-1">
          {simulationCount} mô phỏng
        </span>
        <span className="rounded-lg bg-[#FFF8E7] border border-[#C99A43]/40 px-2.5 py-1">
          {formulaCount} công thức
        </span>
      </div>
      {action && <div className="mt-4">{action}</div>}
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
          ? "bg-[#FFF8E7] border-[#C99A43] shadow-sm"
          : "bg-[#F4E4C1]/30 border-[#C99A43]/30 opacity-75"
      }`}
    >
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
          unlocked ? "bg-[#C99A43] text-[#243447]" : "bg-[#243447]/15 text-[#74513C]"
        }`}
      >
        <Award className="w-6 h-6" />
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h4 className="font-serif font-bold text-[#243447] text-sm">{titleVi}</h4>
          <span className="text-xs font-mono text-[#426B57] font-semibold">+{xpBonus} XP</span>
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
