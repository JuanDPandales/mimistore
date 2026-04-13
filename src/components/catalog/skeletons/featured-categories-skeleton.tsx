import { Skeleton } from "@/components/ui/skeleton";

export function FeaturedCategoriesSkeleton() {
  return (
    <div className="flex flex-wrap gap-2 mb-10" aria-hidden>
      <Skeleton className="h-9 w-16 rounded-full" />
      {Array.from({ length: 7 }).map((_, i) => (
        <Skeleton key={i} className="h-9 w-24 rounded-full" />
      ))}
    </div>
  );
}
