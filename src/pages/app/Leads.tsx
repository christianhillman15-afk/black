import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Search } from "lucide-react";
import { Topbar } from "@/components/app/Topbar";
import { StatusBadge } from "@/components/app/StatusBadge";
import type { AppOutletContext } from "@/components/app/AppLayout";
import { SEED_LEADS, type LeadStatus } from "@/lib/data";
import { colorFor, formatCurrency, initials, relativeTime } from "@/lib/utils";

const STAGES: Array<{ key: LeadStatus; label: string }> = [
  { key: "new", label: "New" },
  { key: "contacted", label: "Contacted" },
  { key: "qualified", label: "Qualified" },
  { key: "won", label: "Won" },
];

export default function Leads() {
  const { openSidebar } = useOutletContext<AppOutletContext>();
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title = "Leads · LaunchLeads";
  }, []);

  const leads = useMemo(
    () =>
      SEED_LEADS.filter(
        (l) =>
          !query ||
          l.name.toLowerCase().includes(query.toLowerCase()) ||
          l.service.toLowerCase().includes(query.toLowerCase()) ||
          l.clientName.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  const pipelineValue = leads
    .filter((l) => l.status !== "lost")
    .reduce((sum, l) => sum + l.value, 0);

  return (
    <>
      <Topbar
        title="Leads"
        subtitle="Your live pipeline across every client"
        onMenu={openSidebar}
      />

      <div className="space-y-6 p-5 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center rounded-xl border border-ink-200 bg-white px-3 py-2.5 sm:w-80">
            <Search className="mr-2 h-4 w-4 text-ink-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search leads…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
            />
          </div>
          <div className="rounded-xl border border-ink-100 bg-white px-4 py-2.5 text-sm">
            <span className="text-ink-500">Open pipeline value: </span>
            <span className="font-bold text-ink-900">{formatCurrency(pipelineValue)}</span>
          </div>
        </div>

        {/* Kanban */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {STAGES.map((stage) => {
            const stageLeads = leads.filter((l) => l.status === stage.key);
            return (
              <div key={stage.key} className="rounded-2xl border border-ink-100 bg-ink-50/50 p-3">
                <div className="flex items-center justify-between px-2 py-1.5">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={stage.key} />
                  </div>
                  <span className="text-xs font-semibold text-ink-400">{stageLeads.length}</span>
                </div>
                <div className="mt-2 space-y-2.5">
                  {stageLeads.map((lead) => (
                    <article
                      key={lead.id}
                      className="rounded-xl border border-ink-100 bg-white p-3.5 shadow-soft transition hover:shadow-card"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${colorFor(lead.name)}`}>
                          {initials(lead.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-ink-900">{lead.name}</p>
                          <p className="truncate text-xs text-ink-500">{lead.service}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-bold text-ink-900">{formatCurrency(lead.value)}</span>
                        <span className="text-xs text-ink-400">{relativeTime(lead.createdAt)}</span>
                      </div>
                      <p className="mt-2 truncate rounded-md bg-ink-50 px-2 py-1 text-[0.7rem] font-medium text-ink-500">
                        {lead.clientName} · {lead.source}
                      </p>
                    </article>
                  ))}
                  {stageLeads.length === 0 && (
                    <p className="px-2 py-6 text-center text-xs text-ink-400">No leads here yet.</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
