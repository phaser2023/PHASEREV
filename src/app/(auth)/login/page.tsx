import { Suspense } from "react";
import { LoginSection } from "@/sections/login/login-section";
import { PageSkeleton } from "@/components/skeletons/page-skeleton";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <PageSkeleton />
        </div>
      }
    >
      <LoginSection />
    </Suspense>
  );
}
