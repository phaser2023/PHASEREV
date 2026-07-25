"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { CTAButton } from "@/components/buttons/cta-button";
import { useMemberAccess } from "@/hooks/use-member-access";

interface MemberPreviewGateProps {
  children: ReactNode;
  title?: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  className?: string;
  contentClassName?: string;
  compact?: boolean;
}

const DEFAULT_COPY = {
  title: "Your personal view",
  description:
    "Sign in to see data tailored to your profile — macros, meal logs, and recommendations saved to your account.",
  primaryCta: { label: "Sign in", href: "/login" },
  secondaryCta: { label: "View memberships", href: "/pricing" },
} as const;

export function MemberPreviewGate({
  children,
  title = DEFAULT_COPY.title,
  description = DEFAULT_COPY.description,
  primaryCta = DEFAULT_COPY.primaryCta,
  secondaryCta = DEFAULT_COPY.secondaryCta,
  className,
  contentClassName,
  compact = false,
}: MemberPreviewGateProps) {
  const { isMember } = useMemberAccess();
  const pathname = usePathname();

  if (isMember) {
    return <div className={className}>{children}</div>;
  }

  const loginHref =
    primaryCta.href === "/login"
      ? `/login?returnUrl=${encodeURIComponent(pathname)}`
      : primaryCta.href;

  return (
    <div className={cn("relative overflow-hidden rounded-[inherit]", className)}>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none select-none blur-[6px] brightness-[0.55] saturate-50",
          contentClassName,
        )}
      >
        {children}
      </div>

      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-bg-primary via-bg-primary/85 to-bg-primary/20 sm:items-center sm:justify-center sm:bg-bg-primary/55 sm:backdrop-blur-[2px]">
        <div
          className={cn(
            "w-full border-t border-white/[0.06] bg-bg-primary/95 p-6 backdrop-blur-xl sm:max-w-md sm:rounded-2xl sm:border sm:p-8",
            compact && "sm:max-w-sm sm:p-6",
          )}
        >
          <p className="text-[11px] font-medium tracking-[0.14em] text-text-muted uppercase">
            Members only
          </p>
          <h3 className={cn("mt-2 font-semibold tracking-tight", compact ? "text-lg" : "text-xl")}>
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">{description}</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <CTAButton label={primaryCta.label} href={loginHref} size="sm" />
            <CTAButton label={secondaryCta.label} href={secondaryCta.href} variant="secondary" size="sm" />
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-text-muted">
            Preview build — use{" "}
            <Link href="/login" className="text-text-secondary underline-offset-2 hover:text-text-primary hover:underline">
              demo@phaserev.com
            </Link>{" "}
            to explore member features.
          </p>
        </div>
      </div>
    </div>
  );
}
