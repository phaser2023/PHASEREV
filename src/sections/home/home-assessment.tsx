"use client";

import Link from "next/link";
import { homePageCopy } from "@/constants/homepage";
import { assessmentPreview } from "@/constants/assessment";
import { AssessmentPreviewSection } from "@/sections/landing/assessment-preview-section";

export function HomeAssessment() {
  const copy = homePageCopy.assessment;

  return (
    <section
      id="assessment"
      className="relative box-border h-svh max-h-svh overflow-hidden pt-[4.25rem] sm:pt-[4.75rem]"
    >
      <div className="mx-auto grid h-full min-h-0 max-w-[1440px] grid-rows-[auto_minmax(0,1fr)] gap-4 px-5 pb-4 sm:px-6 sm:pb-5 lg:grid-cols-12 lg:grid-rows-1 lg:gap-8 lg:px-10 lg:pb-6">
        <div className="flex min-h-0 flex-col justify-start lg:col-span-4 lg:pr-4">
          <p className="home-eyebrow">{copy.eyebrow}</p>
          <h2 className="font-display mt-3 text-[clamp(1.5rem,2.8vw,2.75rem)] leading-[1.02] uppercase text-[#f2f3f3]">
            {copy.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8e979d]">{copy.footnote}</p>
          <Link href="#assessment-start" className="home-btn home-btn-primary mt-5 inline-flex">
            {assessmentPreview.cta}
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="home-assessment-shell min-h-0 lg:col-span-8">
          <AssessmentPreviewSection
            headline={assessmentPreview.headline}
            subheadline={assessmentPreview.subheadline}
            duration={assessmentPreview.duration}
            cta={assessmentPreview.cta}
            hideHeader
            embedded
          />
        </div>
      </div>
    </section>
  );
}
