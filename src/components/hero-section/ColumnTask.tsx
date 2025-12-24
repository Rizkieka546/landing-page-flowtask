export default function KanbanColumn({
  title,
  count,
  active,
  children,
}: {
  title: string;
  count: number;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg p-3 bg-neutral-100 dark:bg-neutral-800/50">
      <div className="flex items-center gap-2 mb-3">
        <div
          className={`w-2 h-2 rounded-full ${
            active ? "bg-emerald-500" : "bg-neutral-400"
          }`}
        />
        <span className="text-xs font-medium text-neutral-900 dark:text-neutral-100">
          {title}
        </span>
        <span className="ml-auto text-xs text-neutral-500 dark:text-neutral-400">
          {count}
        </span>
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
