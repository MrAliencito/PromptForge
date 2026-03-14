import { Skeleton } from "@promptforge/ui";

export default function Loading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-14 w-72" />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-40 rounded-[28px]" />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Skeleton className="h-[420px] rounded-[32px]" />
        <Skeleton className="h-[420px] rounded-[32px]" />
      </div>
    </div>
  );
}
