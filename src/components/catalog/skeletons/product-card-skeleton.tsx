import { Skeleton } from "@/components/ui/skeleton";

export function ProductCardSkeleton() {
  return (
    <article className="flex flex-col" aria-hidden>
      <Skeleton className="aspect-square w-full rounded-sm mb-3" />
      <div className="flex flex-col gap-2 flex-1">
        <Skeleton className="h-2.5 w-16" />
        <Skeleton className="h-4 w-full max-w-[90%]" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
        <div className="flex items-center gap-2 mt-auto pt-1.5">
          <Skeleton className="h-4 w-14" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    </article>
  );
}
