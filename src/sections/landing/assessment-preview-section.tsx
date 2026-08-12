"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader } from "@/components/motion";
import { CTAButton } from "@/components/buttons/cta-button";
import { MemberPreviewGate } from "@/components/membership/member-preview-gate";
import { panelSwap, transition } from "@/animations";
import {
  assessmentActivityLevels,
  assessmentGoals,
  assessmentStepsMeta,
} from "@/constants/assessment";
import {
  bmiToGaugePercent,
  calculateBmi,
  cmFromIn,
  getBmiCategory,
  getBmiLabel,
  inFromCm,
  kgFromLb,
  lbFromKg,
} from "@/lib/bmi";
import { cn } from "@/lib/utils";
import { useMemberAccess } from "@/hooks/use-member-access";
import { useUserDataStore } from "@/stores/user-data-store";

interface AssessmentPreviewSectionProps {
  headline: string;
  subheadline: string;
  duration: string;
  cta: string;
  hideHeader?: boolean;
  embedded?: boolean;
}

type UnitSystem = "metric" | "imperial";

interface AssessmentState {
  unitSystem: UnitSystem;
  heightCm: number;
  weightKg: number;
  age: number;
  targetWeightKg: number;
  goalId: string;
  activityId: string;
}

const DEFAULT_STATE: AssessmentState = {
  unitSystem: "metric",
  heightCm: 175,
  weightKg: 76,
  age: 28,
  targetWeightKg: 72,
  goalId: assessmentGoals[0].id,
  activityId: assessmentActivityLevels[2].id,
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function MetricField({
  label,
  value,
  unit,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between gap-4">
        <label className="text-sm text-text-secondary">{label}</label>
        <div className="flex items-baseline gap-1.5">
          <input
            type="number"
            value={Math.round(value * 10) / 10}
            min={min}
            max={max}
            step={step}
            onChange={(event) => onChange(clamp(Number(event.target.value), min, max))}
            className="w-20 border-b border-white/[0.12] bg-transparent pb-1 text-right font-mono text-2xl font-semibold tracking-tight text-text-primary outline-none transition-colors focus:border-accent-green/50"
          />
          <span className="pb-1 text-sm text-text-muted">{unit}</span>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/[0.08] accent-accent-green [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent-green"
      />
    </div>
  );
}

function OptionCard({
  selected,
  title,
  description,
  onClick,
}: {
  selected: boolean;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full rounded-xl border px-4 py-4 text-left transition-all duration-200",
        selected
          ? "border-accent-green/35 bg-accent-green/[0.06] ring-1 ring-accent-green/20"
          : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.14] hover:bg-white/[0.035]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-text-primary">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-text-secondary">{description}</p>
        </div>
        <span
          className={cn(
            "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
            selected
              ? "border-accent-green bg-accent-green text-primary-foreground"
              : "border-white/[0.12] bg-transparent",
          )}
        >
          {selected && <Check className="h-3 w-3" strokeWidth={2.5} />}
        </span>
      </div>
    </button>
  );
}

function BmiPanel({ bmi }: { bmi: number }) {
  const category = getBmiCategory(bmi);
  const gauge = bmiToGaugePercent(bmi);

  return (
    <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium tracking-[0.14em] text-text-muted uppercase">
            Current BMI
          </p>
          <p className="mt-2 font-mono text-4xl font-semibold tracking-tight">{bmi.toFixed(1)}</p>
          <p className="mt-1 text-sm text-accent-green">{getBmiLabel(category)}</p>
        </div>
        <div className="w-28 pt-1">
          <div className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
            <m.div
              className="absolute inset-y-0 left-0 rounded-full bg-accent-green"
              initial={false}
              animate={{ width: `${gauge}%` }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[10px] text-text-muted">
            <span>16</span>
            <span>35</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function getRecommendedPath(goalId: string, activityId: string) {
  if (goalId === "performance" || activityId === "athlete") {
    return {
      title: "Performance stack",
      pillars: ["Rev Sport", "Rev Physical", "Rev Nutrition"],
      copy: "Periodized training with fueling and recovery aligned to your sport demands.",
    };
  }
  if (goalId === "lose-fat") {
    return {
      title: "Fat loss protocol",
      pillars: ["Rev Nutrition", "Rev Physical", "Rev Mental"],
      copy: "Calorie-aware nutrition with resistance training and adherence support.",
    };
  }
  if (goalId === "build-muscle") {
    return {
      title: "Hypertrophy path",
      pillars: ["Rev Physical", "Rev Nutrition", "Rev Recovery"],
      copy: "Progressive overload with protein-forward meal structure and sleep hygiene.",
    };
  }
  if (goalId === "recompose") {
    return {
      title: "Recomposition track",
      pillars: ["Rev Physical", "Rev Nutrition", "Rev Mental"],
      copy: "Training volume and macros tuned for lean mass gain while trimming fat.",
    };
  }
  return {
    title: "Balanced wellness",
    pillars: ["Rev Physical", "Rev Nutrition", "Rev Mental"],
    copy: "Sustainable habits across movement, food, and mental clarity.",
  };
}

export function AssessmentPreviewSection({
  headline,
  subheadline,
  duration,
  cta,
  hideHeader = false,
  embedded = false,
}: AssessmentPreviewSectionProps) {
  const { isMember, user } = useMemberAccess();
  const saveAssessment = useUserDataStore((state) => state.saveAssessment);
  const [stepIndex, setStepIndex] = useState(0);
  const [state, setState] = useState<AssessmentState>(DEFAULT_STATE);

  const step = assessmentStepsMeta[stepIndex];
  const progress = ((stepIndex + 1) / assessmentStepsMeta.length) * 100;
  const bmi = calculateBmi(state.weightKg, state.heightCm);
  const weightDelta = state.targetWeightKg - state.weightKg;

  const displayHeight =
    state.unitSystem === "metric" ? state.heightCm : inFromCm(state.heightCm);
  const displayWeight =
    state.unitSystem === "metric" ? state.weightKg : lbFromKg(state.weightKg);
  const displayTarget =
    state.unitSystem === "metric" ? state.targetWeightKg : lbFromKg(state.targetWeightKg);

  const heightBounds =
    state.unitSystem === "metric"
      ? { min: 140, max: 210, step: 1, unit: "cm" }
      : { min: 55, max: 83, step: 1, unit: "in" };
  const weightBounds =
    state.unitSystem === "metric"
      ? { min: 40, max: 160, step: 0.5, unit: "kg" }
      : { min: 90, max: 350, step: 1, unit: "lb" };

  const recommendation = useMemo(
    () => getRecommendedPath(state.goalId, state.activityId),
    [state.activityId, state.goalId],
  );

  const setUnitSystem = (unitSystem: UnitSystem) => {
    setState((prev) => ({ ...prev, unitSystem }));
  };

  const setDisplayHeight = (value: number) => {
    setState((prev) => ({
      ...prev,
      heightCm: prev.unitSystem === "metric" ? value : cmFromIn(value),
    }));
  };

  const setDisplayWeight = (value: number) => {
    setState((prev) => ({
      ...prev,
      weightKg: prev.unitSystem === "metric" ? value : kgFromLb(value),
    }));
  };

  const setDisplayTarget = (value: number) => {
    setState((prev) => ({
      ...prev,
      targetWeightKg: prev.unitSystem === "metric" ? value : kgFromLb(value),
    }));
  };

  const canContinue =
    step?.id === "body"
      ? bmi !== null && state.age >= 16
      : step?.id === "goal"
        ? state.goalId.length > 0
        : step?.id === "activity"
          ? state.activityId.length > 0
          : true;

  const goNext = () => {
    if (!canContinue) return;
    const nextIndex = Math.min(stepIndex + 1, assessmentStepsMeta.length - 1);
    const nextStep = assessmentStepsMeta[nextIndex];

    if (nextStep?.id === "results" && isMember && user && bmi !== null) {
      saveAssessment(user.id, {
        unitSystem: state.unitSystem,
        heightCm: state.heightCm,
        weightKg: state.weightKg,
        age: state.age,
        targetWeightKg: state.targetWeightKg,
        goalId: state.goalId,
        activityId: state.activityId,
        bmi,
        completedAt: new Date().toISOString(),
      });
    }

    setStepIndex(nextIndex);
  };

  const goBack = () => {
    setStepIndex((index) => Math.max(index - 1, 0));
  };

  const content = (
    <>
      {!hideHeader && (
        <AnimatedSectionHeader eyebrow="Assessment" title={headline} subtitle={subheadline} />
      )}

      <m.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "overflow-hidden rounded-lg border border-white/[0.08] bg-[#0c1012] shadow-[0_24px_80px_rgba(0,0,0,0.35)]",
          hideHeader ? "mt-0" : "mt-12",
          embedded && "flex h-full min-h-0 flex-col",
        )}
        id="assessment-start"
      >
        <div
          className={cn(
            "grid lg:grid-cols-[240px_minmax(0,1fr)]",
            embedded && "h-full min-h-0 flex-1",
          )}
        >
          {/* Step rail */}
          <aside
            className={cn(
              "border-b border-white/[0.06] bg-white/[0.015] p-4 lg:border-r lg:border-b-0 lg:p-6",
              embedded && "min-h-0 overflow-y-auto",
            )}
          >
              <div className="flex items-center justify-between text-xs text-text-muted">
                <span>{duration}</span>
                <span className="font-mono">
                  {String(stepIndex + 1).padStart(2, "0")} / {assessmentStepsMeta.length}
                </span>
              </div>
              <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <m.div
                  className="h-full rounded-full bg-accent-green"
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              <ol className="mt-8 space-y-2">
                {assessmentStepsMeta.map((item, index) => {
                  const isActive = index === stepIndex;
                  const isComplete = index < stepIndex;
                  return (
                    <li
                      key={item.id}
                      className={cn(
                        "flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors",
                        isActive && "bg-white/[0.04]",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[11px]",
                          isComplete
                            ? "border-accent-green/40 bg-accent-green/15 text-accent-green"
                            : isActive
                              ? "border-white/[0.14] bg-white/[0.06] text-text-primary"
                              : "border-white/[0.08] text-text-muted",
                        )}
                      >
                        {isComplete ? <Check className="h-3.5 w-3.5" /> : index + 1}
                      </span>
                      <div>
                        <p
                          className={cn(
                            "text-sm font-medium",
                            isActive ? "text-text-primary" : "text-text-secondary",
                          )}
                        >
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-text-muted">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </aside>

            {/* Step panel */}
            <div
              className={cn(
                "flex flex-col p-4 sm:p-6 lg:p-8",
                embedded ? "min-h-0 flex-1 overflow-y-auto" : "min-h-[480px]",
              )}
            >
              <AnimatePresence mode="wait">
                <m.div
                  key={step?.id}
                  variants={panelSwap}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="flex min-h-0 flex-1 flex-col"
                >
                  {step?.id === "body" && (
                    <div className="space-y-8">
                      <div>
                        <h3 className="font-heading text-2xl font-semibold tracking-tight">
                          Body metrics
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-text-secondary">
                          We use height and weight to calculate BMI and calibrate your baseline.
                        </p>
                      </div>

                      <div className="inline-flex rounded-full border border-white/[0.08] bg-white/[0.02] p-1">
                        {(["metric", "imperial"] as const).map((unit) => (
                          <button
                            key={unit}
                            type="button"
                            onClick={() => setUnitSystem(unit)}
                            className={cn(
                              "relative rounded-full px-4 py-1.5 text-sm transition-colors",
                              state.unitSystem === unit
                                ? "text-text-primary"
                                : "text-text-secondary hover:text-text-primary",
                            )}
                          >
                            {state.unitSystem === unit && (
                              <m.span
                                layoutId="assessment-unit"
                                className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-white/[0.06]"
                                transition={transition.spring}
                              />
                            )}
                            <span className="relative capitalize">{unit}</span>
                          </button>
                        ))}
                      </div>

                      <div className="grid gap-8 sm:grid-cols-2">
                        <MetricField
                          label="Height"
                          value={displayHeight}
                          unit={heightBounds.unit}
                          min={heightBounds.min}
                          max={heightBounds.max}
                          step={heightBounds.step}
                          onChange={setDisplayHeight}
                        />
                        <MetricField
                          label="Weight"
                          value={displayWeight}
                          unit={weightBounds.unit}
                          min={weightBounds.min}
                          max={weightBounds.max}
                          step={weightBounds.step}
                          onChange={setDisplayWeight}
                        />
                      </div>

                      <MetricField
                        label="Age"
                        value={state.age}
                        unit="yrs"
                        min={16}
                        max={80}
                        step={1}
                        onChange={(age) => setState((prev) => ({ ...prev, age }))}
                      />

                      {bmi !== null && <BmiPanel bmi={bmi} />}
                    </div>
                  )}

                  {step?.id === "goal" && (
                    <div className="space-y-8">
                      <div>
                        <h3 className="font-heading text-2xl font-semibold tracking-tight">
                          Target & direction
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-text-secondary">
                          Choose what you are optimizing for and where you want the scale to land.
                        </p>
                      </div>

                      <MetricField
                        label="Target weight"
                        value={displayTarget}
                        unit={weightBounds.unit}
                        min={weightBounds.min}
                        max={weightBounds.max}
                        step={weightBounds.step}
                        onChange={setDisplayTarget}
                      />

                      <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3">
                        <p className="text-xs text-text-muted uppercase tracking-wide">Delta</p>
                        <p className="mt-1 font-mono text-lg text-text-primary">
                          {weightDelta === 0
                            ? "At target weight"
                            : state.unitSystem === "metric"
                              ? `${weightDelta > 0 ? "+" : ""}${weightDelta.toFixed(1)} kg`
                              : `${weightDelta > 0 ? "+" : "-"}${lbFromKg(Math.abs(weightDelta)).toFixed(1)} lb`}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <p className="text-sm text-text-secondary">Primary goal</p>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {assessmentGoals.map((goal) => (
                            <OptionCard
                              key={goal.id}
                              selected={state.goalId === goal.id}
                              title={goal.label}
                              description={goal.description}
                              onClick={() => setState((prev) => ({ ...prev, goalId: goal.id }))}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {step?.id === "activity" && (
                    <div className="space-y-8">
                      <div>
                        <h3 className="font-heading text-2xl font-semibold tracking-tight">
                          Training load
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-text-secondary">
                          Weekly activity shapes calorie targets, session density, and recovery.
                        </p>
                      </div>

                      <div className="space-y-3">
                        {assessmentActivityLevels.map((level) => (
                          <OptionCard
                            key={level.id}
                            selected={state.activityId === level.id}
                            title={level.label}
                            description={level.description}
                            onClick={() =>
                              setState((prev) => ({ ...prev, activityId: level.id }))
                            }
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {step?.id === "results" && bmi !== null && (
                    <MemberPreviewGate
                      className="rounded-xl"
                      title="Your personalized profile"
                      description="Complete the steps above, then sign in to reveal your BMI summary, recommended pillar path, and saved results."
                      primaryCta={{ label: "Sign in to reveal", href: "/login" }}
                      secondaryCta={{ label: "View memberships", href: "/pricing" }}
                    >
                      <div className="space-y-8">
                        <div>
                          <h3 className="font-heading text-2xl font-semibold tracking-tight">
                            Your baseline profile
                          </h3>
                          <p className="mt-2 max-w-lg text-sm leading-relaxed text-text-secondary">
                            A starting snapshot — your coach refines this after onboarding.
                          </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                            <p className="text-[11px] tracking-wide text-text-muted uppercase">BMI</p>
                            <p className="mt-2 font-mono text-3xl font-semibold">{bmi.toFixed(1)}</p>
                            <p className="mt-1 text-sm text-accent-green">
                              {getBmiLabel(getBmiCategory(bmi))}
                            </p>
                          </div>
                          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                            <p className="text-[11px] tracking-wide text-text-muted uppercase">
                              Current
                            </p>
                            <p className="mt-2 font-mono text-3xl font-semibold">
                              {state.unitSystem === "metric"
                                ? `${state.weightKg.toFixed(1)}`
                                : lbFromKg(state.weightKg).toFixed(0)}
                            </p>
                            <p className="mt-1 text-sm text-text-secondary">
                              {state.unitSystem === "metric" ? "kg" : "lb"}
                            </p>
                          </div>
                          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                            <p className="text-[11px] tracking-wide text-text-muted uppercase">
                              Target
                            </p>
                            <p className="mt-2 font-mono text-3xl font-semibold">
                              {state.unitSystem === "metric"
                                ? `${state.targetWeightKg.toFixed(1)}`
                                : lbFromKg(state.targetWeightKg).toFixed(0)}
                            </p>
                            <p className="mt-1 text-sm text-text-secondary">
                              {state.unitSystem === "metric" ? "kg" : "lb"}
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl border border-accent-champagne/20 bg-accent-champagne-muted p-5">
                          <p className="text-[11px] font-medium tracking-[0.14em] text-accent-champagne uppercase">
                            Recommended path
                          </p>
                          <h4 className="mt-2 text-lg font-semibold">{recommendation.title}</h4>
                          <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-secondary">
                            {recommendation.copy}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {recommendation.pillars.map((pillar) => (
                              <span
                                key={pillar}
                                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-text-secondary"
                              >
                                {pillar}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                          <CTAButton label={cta} href="/pricing" />
                          <CTAButton label="Meet coaches" href="/coaches" variant="secondary" />
                        </div>
                      </div>
                    </MemberPreviewGate>
                  )}
                </m.div>
              </AnimatePresence>

              {step?.id !== "results" && (
                <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-6">
                  <button
                    type="button"
                    onClick={goBack}
                    disabled={stepIndex === 0}
                    className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text-primary disabled:pointer-events-none disabled:opacity-30"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={!canContinue}
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent-green px-5 text-sm font-medium text-primary-foreground transition-all hover:bg-accent-primary-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              {step?.id === "results" && (
                <div className="mt-8 border-t border-white/[0.06] pt-6">
                  <button
                    type="button"
                    onClick={() => setStepIndex(0)}
                    className="text-sm text-text-secondary transition-colors hover:text-text-primary"
                  >
                    Restart assessment
                  </button>
                  <p className="mt-3 text-xs text-text-muted">
                    {isMember
                      ? "Your results are saved to your profile."
                      : "Sign in to save your profile and unlock personalized recommendations."}{" "}
                    <Link href="/pricing" className="text-accent-green/80 hover:text-accent-green">
                      View memberships
                    </Link>
                  </p>
                </div>
              )}
            </div>
          </div>
        </m.div>
    </>
  );

  if (embedded) {
    return <div className="h-full min-h-0">{content}</div>;
  }

  return (
    <Section variant="muted" id="assessment">
      <Container size="wide">{content}</Container>
    </Section>
  );
}
