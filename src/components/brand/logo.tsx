import { cn } from "@/lib/utils";

/** Logo ML Assist: mark "sparkle/leaf" hijau + biru tua, wordmark biru tua. */
export function Logo({
  className,
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-blue-dark">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
          <path
            d="M12 2c.5 3.5 2.5 5.5 6 6-3.5.5-5.5 2.5-6 6-.5-3.5-2.5-5.5-6-6 3.5-.5 5.5-2.5 6-6Z"
            fill="#15a06b"
          />
          <circle cx="18.5" cy="18.5" r="2.2" fill="#4fa3e3" />
        </svg>
      </span>
      {showWordmark && (
        <span className="text-lg font-semibold tracking-tight text-blue-dark">
          <span className="text-brand-strong">ML</span> Assist
        </span>
      )}
    </span>
  );
}
