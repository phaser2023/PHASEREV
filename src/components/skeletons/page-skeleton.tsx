import { Container } from "@/components/layout";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={`animate-pulse rounded-lg bg-white/[0.04] ${className ?? ""}`} />
  );
}

export function PageSkeleton() {
  return (
    <div className="min-h-[50vh] pt-24 pb-16">
      <Container>
        <Skeleton className="h-4 w-28" />
        <Skeleton className="mt-6 h-10 w-2/3" />
        <Skeleton className="mt-4 h-5 w-1/2" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-xl" />
          ))}
        </div>
      </Container>
    </div>
  );
}
