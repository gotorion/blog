// Secondary badge adapted from shadcn/ui.
export default function Badge({ children }) {
  return (
    <span data-slot="badge" className="inline-flex min-h-6 items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs font-medium">
      {children}
    </span>
  );
}
