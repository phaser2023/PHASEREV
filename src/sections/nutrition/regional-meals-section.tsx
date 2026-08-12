"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container, Section } from "@/components/layout";
import { AnimatedSectionHeader, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { ProgressFill } from "@/components/motion/progress-fill";
import { MemberPreviewGate } from "@/components/membership/member-preview-gate";
import { useMemberAccess } from "@/hooks/use-member-access";
import { cn } from "@/lib/utils";
import { panelSwap, transition } from "@/animations";

const MealRecommendationGlobe = dynamic(
  () =>
    import("@/components/globe/meal-recommendation-globe").then(
      (mod) => mod.MealRecommendationGlobe,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="relative flex min-h-[320px] items-center justify-center bg-bg-secondary sm:min-h-[380px] lg:h-full lg:min-h-0">
        <div className="absolute h-[74%] w-[74%] rounded-full border border-white/[0.04] animate-breathe-ring" />
        <div className="h-12 w-12 animate-pulse rounded-full bg-white/[0.04]" />
      </div>
    ),
  },
);

interface RegionalMeal {
  id: string;
  title: string;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  tags: readonly string[];
}

interface NutritionRegion {
  id: string;
  name: string;
  cuisine: string;
  description: string;
  lat: number;
  lng: number;
  coverage: readonly { lat: number; lng: number }[];
  meals: readonly RegionalMeal[];
}

interface RegionalMealsSectionProps {
  title: string;
  subtitle?: string;
  regions: readonly NutritionRegion[];
  defaultRegionId: string;
}

const MACRO_MAX = { protein: 55, carbs: 75, fat: 35 } as const;

function RegionTab({
  label,
  active,
  onClick,
  tabRef,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  tabRef?: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={active ? tabRef : undefined}
      type="button"
      onClick={onClick}
      className={cn(
        "relative shrink-0 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors duration-200",
        active ? "text-text-primary" : "text-text-secondary hover:text-text-primary",
      )}
    >
      {active && (
        <m.span
          layoutId="regional-tab"
          className="absolute inset-0 rounded-full bg-white/[0.07] ring-1 ring-white/[0.08]"
          transition={transition.spring}
        />
      )}
      <span className="relative">{label}</span>
    </button>
  );
}

function RegionNavButton({
  direction,
  onClick,
  label,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  label: string;
}) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.025] text-text-secondary shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-200 hover:border-accent-green/30 hover:bg-accent-green/[0.07] hover:text-accent-green active:scale-95"
    >
      <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} />
    </button>
  );
}

function MealRow({ meal, index }: { meal: RegionalMeal; index: number }) {
  const macros = [
    { label: "Protein", value: meal.protein, max: MACRO_MAX.protein },
    { label: "Carbs", value: meal.carbs, max: MACRO_MAX.carbs },
    { label: "Fat", value: meal.fat, max: MACRO_MAX.fat },
  ] as const;

  return (
    <StaggerItem>
      <article className="group relative overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 transition-all duration-300 hover:border-white/[0.1] hover:bg-white/[0.035]">
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-accent-green/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="flex gap-4">
          <span className="pt-0.5 font-mono text-[11px] text-text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-4">
              <h4 className="text-[15px] font-semibold leading-snug">{meal.title}</h4>
              <div className="shrink-0 text-right">
                <p className="font-mono text-xl font-semibold tracking-tight leading-none">
                  {meal.calories}
                </p>
                <p className="mt-0.5 text-[10px] tracking-wide text-text-muted uppercase">kcal</p>
              </div>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{meal.description}</p>

            <div className="mt-5 grid grid-cols-3 gap-4">
              {macros.map((macro) => (
                <div key={macro.label}>
                  <div className="mb-1.5 flex items-center justify-between gap-1">
                    <span className="text-[10px] text-text-muted">{macro.label}</span>
                    <span className="font-mono text-[10px] text-text-secondary">{macro.value}g</span>
                  </div>
                  <ProgressFill
                    percent={Math.min((macro.value / macro.max) * 100, 100)}
                    className="h-1"
                  />
                </div>
              ))}
            </div>

            {meal.tags.length > 0 && (
              <p className="mt-4 text-[11px] tracking-wide text-text-muted">
                {meal.tags.join(" · ")}
              </p>
            )}
          </div>
        </div>
      </article>
    </StaggerItem>
  );
}

function RegionalMealPanel({
  selected,
  avgCalories,
}: {
  selected: NutritionRegion;
  avgCalories: number;
}) {
  return (
    <AnimatePresence mode="wait">
      <m.div
        key={selected.id}
        variants={panelSwap}
        initial="initial"
        animate="animate"
        exit="exit"
        className="flex h-full min-h-0 flex-col overflow-hidden lg:absolute lg:inset-0"
      >
        <header className="shrink-0 border-b border-white/[0.06] px-6 pt-6 pb-6 sm:px-8 sm:pt-8 lg:px-8 lg:pt-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] text-accent-green uppercase">
                {selected.cuisine}
              </p>
              <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
                {selected.name}
              </h3>
            </div>
            <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center">
              <span className="rounded-md border border-accent-green/20 bg-accent-green/[0.06] px-2.5 py-1 text-[10px] font-medium text-accent-green">
                ~{avgCalories} kcal avg
              </span>
            </div>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary">
            {selected.description}
          </p>
        </header>

        <div className="shrink-0 px-6 pt-6 sm:px-8 lg:px-8">
          <p className="text-xs font-medium tracking-wide text-text-muted uppercase">
            Recommended meals
          </p>
        </div>

        <div
          data-lenis-prevent
          data-lenis-prevent-wheel
          className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-6 pb-6 sm:px-8 lg:px-8 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.14)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/15 [&::-webkit-scrollbar-track]:bg-transparent"
        >
          <Stagger className="mt-4 space-y-3">
            {selected.meals.map((meal, index) => (
              <MealRow key={meal.id} meal={meal} index={index} />
            ))}
          </Stagger>
        </div>
      </m.div>
    </AnimatePresence>
  );
}

export function RegionalMealsSection({
  title,
  subtitle,
  regions,
  defaultRegionId,
}: RegionalMealsSectionProps) {
  const { isMember } = useMemberAccess();
  const [selectedId, setSelectedId] = useState(defaultRegionId);
  const activeTabRef = useRef<HTMLButtonElement>(null);
  const selected = regions.find((r) => r.id === selectedId) ?? regions[0];

  const selectedIndex = regions.findIndex((region) => region.id === selectedId);

  const goToRegion = useCallback(
    (index: number) => {
      const region = regions[index];
      if (region) setSelectedId(region.id);
    },
    [regions],
  );

  const goToPrevious = useCallback(() => {
    const nextIndex = (selectedIndex - 1 + regions.length) % regions.length;
    goToRegion(nextIndex);
  }, [goToRegion, regions.length, selectedIndex]);

  const goToNext = useCallback(() => {
    const nextIndex = (selectedIndex + 1) % regions.length;
    goToRegion(nextIndex);
  }, [goToRegion, regions.length, selectedIndex]);

  useEffect(() => {
    activeTabRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [selectedId]);

  if (!selected) return null;

  const avgCalories = Math.round(
    selected.meals.reduce((sum, meal) => sum + meal.calories, 0) / selected.meals.length,
  );

  return (
    <Section variant="bordered" id="regional">
      <Container size="wide">
        <AnimatedSectionHeader
          eyebrow="Regional nutrition"
          title={title}
          subtitle={subtitle}
          className="max-w-3xl"
        />

        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-bg-elevated shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
            {/* Region selector */}
            <div className="border-b border-white/[0.06] bg-white/[0.015] px-3 py-3 sm:px-4">
              <div className="flex gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {regions.map((region) => (
                  <RegionTab
                    key={region.id}
                    label={region.name}
                    active={region.id === selectedId}
                    onClick={() => setSelectedId(region.id)}
                    tabRef={activeTabRef}
                  />
                ))}
              </div>
            </div>

            <div className="grid min-h-0 lg:h-[560px] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:overflow-hidden">
              {/* Globe stage */}
              <div className="relative min-h-[320px] border-b border-white/[0.06] sm:min-h-[380px] lg:h-full lg:min-h-0 lg:border-r lg:border-b-0">
                <MealRecommendationGlobe
                  className="lg:absolute lg:inset-0"
                  regions={regions}
                  selectedId={selectedId}
                  selectedName={selected.name}
                  selectedCuisine={selected.cuisine}
                />

                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-3 sm:pl-4">
                  <div className="pointer-events-auto">
                    <RegionNavButton
                      direction="prev"
                      onClick={goToPrevious}
                      label="Previous region"
                    />
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center pr-3 sm:pr-4">
                  <div className="pointer-events-auto">
                    <RegionNavButton
                      direction="next"
                      onClick={goToNext}
                      label="Next region"
                    />
                  </div>
                </div>
              </div>

              {/* Recommendations panel — fixed height on desktop, meals scroll inside */}
              <div className="relative min-h-0 overflow-hidden lg:h-full">
                {isMember ? (
                  <RegionalMealPanel selected={selected} avgCalories={avgCalories} />
                ) : (
                  <MemberPreviewGate
                    className="h-full min-h-[420px] lg:absolute lg:inset-0"
                    compact
                    title="Your regional meal plan"
                    description="Sign in to view macro-balanced meals tailored to your selected region and saved to your profile."
                    primaryCta={{ label: "Sign in", href: "/login" }}
                    secondaryCta={{ label: "View memberships", href: "/pricing" }}
                  >
                    <RegionalMealPanel selected={selected} avgCalories={avgCalories} />
                  </MemberPreviewGate>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
