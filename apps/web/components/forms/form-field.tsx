import * as LabelPrimitive from "@radix-ui/react-label";

export function FormField({
  label,
  hint,
  children
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <div className="flex items-center justify-between gap-3">
        <LabelPrimitive.Root className="text-sm font-medium text-white">{label}</LabelPrimitive.Root>
        {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
      </div>
      {children}
    </label>
  );
}
