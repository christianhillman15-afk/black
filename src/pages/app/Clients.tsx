import { useEffect, useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { MapPin, PlusCircle, Search, Trash2 } from "lucide-react";
import { Topbar } from "@/components/app/Topbar";
import { StatusBadge } from "@/components/app/StatusBadge";
import type { AppOutletContext } from "@/components/app/AppLayout";
import { useClients } from "@/lib/store";
import type { ClientStatus } from "@/lib/data";
import { colorFor, formatCurrency, formatNumber, initials } from "@/lib/utils";

const FILTERS: Array<{ key: "all" | ClientStatus; label: string }> = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "onboarding", label: "Onboarding" },
  { key: "paused", label: "Paused" },
];

export default function Clients() {
  const { openSidebar } = useOutletContext<AppOutletContext>();
  const { clients, removeClient } = useClients();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | ClientStatus>("all");

  useEffect(() => {
    document.title = "Clients · LaunchLeads";
  }, []);

  const filtered = useMemo(() => {
    return clients.filter((c) => {
      const matchesQuery =
        !query ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.city.toLowerCase().includes(query.toLowerCase()) ||
        c.state.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === "all" || c.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [clients, query, filter]);

  return (
    <>
      <Topbar
        title="Clients"
        subtitle={`${clients.length} businesses in your workspace`}
        onMenu={openSidebar}
        actions={
          <Link to="/app/clients/new" className="btn-primary hidden py-2.5 sm:inline-flex">
            <PlusCircle className="h-4 w-4" />
            New client
          </Link>
        }
      />

      <div className="space-y-5 p-5 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center rounded-xl border border-ink-200 bg-white px-3 py-2.5 sm:w-80">
            <Search className="mr-2 h-4 w-4 text-ink-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or location…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-ink-400"
            />
          </div>
          <div className="flex items-center gap-1 rounded-xl border border-ink-100 bg-white p-1">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition " +
                  (filter === f.key
                    ? "bg-ink-900 text-white"
                    : "text-ink-600 hover:bg-ink-100")
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((c) => (
              <div
                key={c.id}
                className="group flex flex-col rounded-2xl border border-ink-100 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`grid h-11 w-11 place-items-center rounded-xl text-sm font-bold text-white ${colorFor(c.name)}`}>
                      {initials(c.name)}
                    </span>
                    <div>
                      <p className="font-display font-bold text-ink-900">{c.name}</p>
                      <p className="flex items-center gap-1 text-xs text-ink-500">
                        <MapPin className="h-3.5 w-3.5" />
                        {c.city}, {c.state} · {c.radius}mi
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={c.status} />
                </div>

                <p className="mt-4 line-clamp-2 text-sm text-ink-600">{c.description}</p>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-ink-100 pt-4">
                  <Metric label="Leads 30d" value={formatNumber(c.leads30d)} />
                  <Metric label="CPL" value={c.costPerLead ? formatCurrency(c.costPerLead) : "—"} />
                  <Metric label="Budget" value={formatCurrency(c.monthlyBudget)} />
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <Link to="/app/clients/new" className="btn-outline flex-1 py-2 text-sm">
                    Manage
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeClient(c.id)}
                    className="grid h-9 w-9 place-items-center rounded-xl border border-ink-200 text-ink-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
                    aria-label={`Remove ${c.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-ink-400">{label}</p>
      <p className="mt-0.5 text-sm font-bold text-ink-900">{value}</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="surface-card flex flex-col items-center justify-center px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
        <Search className="h-6 w-6" />
      </span>
      <h3 className="mt-5 font-display text-lg font-bold text-ink-900">No clients found</h3>
      <p className="mt-1 max-w-sm text-sm text-ink-500">
        Try a different search or filter, or add a new client to get started.
      </p>
      <Link to="/app/clients/new" className="btn-primary mt-6 py-2.5">
        <PlusCircle className="h-4 w-4" />
        New client
      </Link>
    </div>
  );
}
