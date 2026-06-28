"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Container } from "@/components/layout";
import { Reveal } from "@/components/motion";

export function LoginSection() {
  return (
    <div className="flex min-h-screen items-center justify-center px-5 pt-16 pb-12">
      <Container size="narrow">
        <div className="mx-auto w-full max-w-md">
          <Reveal>
            <div className="mb-8 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
              <p className="mt-2 text-sm text-text-secondary">
                Access your Rev dashboard
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form className="surface space-y-4 p-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="h-10 border-white/[0.1] bg-white/[0.03]"
                />
              </div>
              <div>
                <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="h-10 border-white/[0.1] bg-white/[0.03]"
                />
              </div>
              <Button
                type="submit"
                className="h-10 w-full rounded-lg bg-accent-green text-bg-primary hover:bg-[#9eff5f]"
              >
                Sign in
              </Button>
            </form>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/[0.08]" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-bg-primary px-3 text-xs text-text-muted">or</span>
              </div>
            </div>

            <Button
              variant="outline"
              className="h-10 w-full rounded-lg border-white/[0.1] bg-transparent hover:bg-white/[0.03]"
            >
              Continue with Google
            </Button>

            <p className="mt-6 text-center text-sm text-text-secondary">
              No account?{" "}
              <Link href="/pricing" className="text-text-primary hover:underline">
                View memberships
              </Link>
            </p>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
