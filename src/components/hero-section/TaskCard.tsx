export default function TaskCard({
  title,
  tag,
  color,
  progress,
  done,
}: {
  title: string;
  tag: string;
  color: "emerald" | "blue" | "purple" | "orange";
  progress?: number;
  done?: boolean;
}) {
  const colorMap = {
    emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    purple: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    orange: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  };

  return (
    <div
      className={`
        rounded-lg p-2.5
        bg-white border border-neutral-200
        dark:bg-neutral-900 dark:border-neutral-800
        ${done ? "opacity-60" : ""}
      `}
    >
      <p
        className={`
          text-xs font-medium mb-2
          text-neutral-900 dark:text-neutral-100
          ${done ? "line-through" : ""}
        `}
      >
        {title}
      </p>

      <div className="flex items-center justify-between">
        <span className={`text-[10px] px-1.5 py-0.5 rounded ${colorMap[color]}`}>
          {tag}
        </span>

        {progress && (
          <div className="w-12 h-1 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}