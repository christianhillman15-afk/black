import { cn } from "@/lib/utils";
import type { ClientStatus, LeadStatus } from "@/lib/data";

const CLIENT_STYLES: Record<ClientStatus, string> = {
  active: "bg-accent-50 text-accent-700 ring-accent-600/20",
  paused: "bg-amber-50 text-amber-700 ring-amber-600/20",
  onboarding: "bg-brand-50 text-brand-700 ring-brand-600/20",
};

const LEAD_STYLES: Record<LeadStatus, string> = {
  new: "bg-brand-50 text-brand-700 ring-brand-600/20",
  contacted: "bg-violet-50 text-violet-700 ring-violet-600/20",
  qualified: "bg-cyan-50 text-cyan-700 ring-cyan-600/20",
  won: "bg-accent-50 text-accent-700 ring-accent-600/20",
  lost: "bg-ink-100 text-ink-500 ring-ink-400/20",
};

export function StatusBadge({ status }: { status: ClientStatus | LeadStatus }) {
  const style =
    status in CLIENT_STYLES
      ? CLIENT_STYLES[status as ClientStatus]
      : LEAD_STYLES[status as LeadStatus];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset",
        style,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}
