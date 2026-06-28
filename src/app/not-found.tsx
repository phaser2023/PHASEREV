import Link from "next/link";
import { Container } from "@/components/layout";
import { CTAButton } from "@/components/buttons/cta-button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5 pt-24 pb-16">
      <Container size="narrow">
        <div className="text-center">
          <p className="font-mono text-sm text-text-muted">404</p>
          <h1 className="mt-3 text-2xl font-semibold">Page not found</h1>
          <p className="mt-2 text-sm text-text-secondary">
            This page doesn&apos;t exist yet.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CTAButton label="Return home" href="/" />
            <Link href="/ecosystem" className="inline-flex h-11 items-center px-4 text-sm text-text-secondary hover:text-text-primary">
              Browse pillars
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
