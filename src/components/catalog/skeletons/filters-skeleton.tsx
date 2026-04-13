import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface FiltersSkeletonProps {
  className?: string;
}

export function FiltersSkeleton({ className }: FiltersSkeletonProps) {
  return (
    <aside
      className={cn(
        "space-y-6 p-5 bg-white rounded-md border border-border",
        className,
      )}
      aria-hidden
    >
      <div className="flex items-center gap-2">
        <Skeleton className="size-4 shrink-0" />
        <Skeleton className="h-4 w-20" />
      </div>
      <Skeleton className="h-px w-full" />
      <div className="space-y-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-9 w-full rounded-md" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3 w-24" />
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2.5 py-1">
            <Skeleton className="size-4 shrink-0 rounded-sm" />
            <Skeleton className="h-3 flex-1 max-w-[140px]" />
          </div>
        ))}
      </div>
      <div className="space-y-3">
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-6 w-full rounded-md" />
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-10" />
          <Skeleton className="h-3 w-10" />
        </div>
      </div>
    </aside>
  );
}
