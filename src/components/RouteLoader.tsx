import { Logo } from "@/components/Logo";

/** Lightweight full-screen fallback shown while a lazy route chunk loads. */
export function RouteLoader() {
  return (
    <div className="grid min-h-screen place-items-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <Logo mark wordmark={false} className="animate-pulse" />
        <span className="h-1 w-24 overflow-hidden rounded-full bg-ink-100">
          <span className="block h-full w-1/2 animate-[marquee_1.1s_ease-in-out_infinite] rounded-full bg-brand-500" />
        </span>
      </div>
    </div>
  );
}
