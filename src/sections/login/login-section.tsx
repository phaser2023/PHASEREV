"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Container } from "@/components/layout";
import { Reveal } from "@/components/motion";
import { validateMemberCredentials } from "@/lib/auth";
import { TEST_MEMBER_CREDENTIALS } from "@/constants/test-auth";
import { useSessionStore } from "@/stores/session-store";
import { useUserDataStore } from "@/stores/user-data-store";

export function LoginSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get("returnUrl") || "/rev/overview";

  const setUser = useSessionStore((state) => state.setUser);
  const ensureProfile = useUserDataStore((state) => state.ensureProfile);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const user = validateMemberCredentials(email, password);

    if (!user) {
      setError("Email or password is incorrect.");
      setLoading(false);
      return;
    }

    setUser(user);
    ensureProfile(user.id);
    router.push(returnUrl);
  };

  const fillDemoCredentials = () => {
    setEmail(TEST_MEMBER_CREDENTIALS.email);
    setPassword(TEST_MEMBER_CREDENTIALS.password);
    setError(null);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-5 pt-16 pb-12">
      <Container size="narrow">
        <div className="mx-auto w-full max-w-md">
          <Reveal>
            <div className="mb-8 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
              <p className="mt-2 text-sm text-text-secondary">
                Access your personalized Rev dashboard
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form className="surface space-y-4 p-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium text-text-secondary"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="h-10 border-white/[0.1] bg-white/[0.03]"
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-medium text-text-secondary"
                >
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  className="h-10 border-white/[0.1] bg-white/[0.03]"
                />
              </div>

              {error && (
                <p className="rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2 text-sm text-red-300">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="h-10 w-full rounded-lg bg-accent-green text-primary-foreground hover:bg-accent-primary-hover"
              >
                {loading ? "Signing in…" : "Sign in"}
              </Button>
            </form>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.015] p-4">
              <p className="text-[11px] font-medium tracking-wide text-text-muted uppercase">
                Frontend validation account
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                Use this demo member to preview personalized data before backend integration.
              </p>
              <dl className="mt-3 space-y-1 font-mono text-xs text-text-secondary">
                <div className="flex justify-between gap-4">
                  <dt className="text-text-muted">Email</dt>
                  <dd>{TEST_MEMBER_CREDENTIALS.email}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-text-muted">Password</dt>
                  <dd>{TEST_MEMBER_CREDENTIALS.password}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="mt-4 text-sm text-accent-green transition-colors hover:text-accent-primary-hover"
              >
                Fill demo credentials
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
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
