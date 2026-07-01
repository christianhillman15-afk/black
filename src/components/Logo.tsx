import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  mark?: boolean;
  wordmark?: boolean;
  tone?: "light" | "dark";
}

/** The LaunchLeads mark: an upward bar chart paired with a location pin. */
export function Logo({ className, mark = true, wordmark = true, tone = "dark" }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {mark && (
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink-900 shadow-soft">
          <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path d="M18 46V22" stroke="#5d8bff" strokeWidth="6" strokeLinecap="round" />
            <path d="M18 46H42" stroke="#5d8bff" strokeWidth="6" strokeLinecap="round" />
            <path
              d="M44 12C49.5228 12 54 16.4772 54 22C54 28.5 44 38 44 38C44 38 34 28.5 34 22C34 16.4772 38.4772 12 44 12Z"
              fill="#34d399"
            />
            <circle cx="44" cy="21.5" r="3.2" fill="#0f1729" />
          </svg>
        </span>
      )}
      {wordmark && (
        <span
          className={cn(
            "font-display text-lg font-extrabold tracking-tight",
            tone === "dark" ? "text-ink-900" : "text-white",
          )}
        >
          Launch<span className="text-brand-600">Leads</span>
        </span>
      )}
    </span>
  );
}
