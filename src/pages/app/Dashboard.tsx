import { useEffect } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  MapPin,
  Target,
  Users,
} from "lucide-react";
import { Topbar } from "@/components/app/Topbar";
import { StatusBadge } from "@/components/app/StatusBadge";
import type { AppOutletContext } from "@/components/app/AppLayout";
import { useClients } from "@/lib/store";
import { LEADS_TREND, SEED_LEADS, SOURCE_BREAKDOWN } from "@/lib/data";
import { colorFor, formatCurrency, formatNumber, initials, relativeTime } from "@/lib/utils";

export default function Dashboard() {
  const { openSidebar } = useOutletContext<AppOutletContext>();
  const { clients } = useClients();

  useEffect(() => {
    document.title = "Dashboard · LaunchLeads";
  }, []);

  const totalLeads = clients.reduce((sum, c) => sum + c.leads30d, 0);
  const totalSpend = clients.reduce((sum, c) => sum + c.monthlyBudget, 0);
  const activeClients = clients.filter((c) => c.status === "active").length;
  const avgCPL =
    clients.filter((c) => c.costPerLead > 0).reduce((s, c) => s + c.costPerLead, 0) /
    Math.max(1, clients.filter((c) => c.costPerLead > 0).length);

  return (
    <>
      <Topbar
        title="Dashboard"
        subtitle="Portfolio performance across all clients"
        onMenu={openSidebar}
      />
      <div className="space-y-6 p-5 sm:p-7">
        {/* KPI cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            icon={<Users className="h-5 w-5" />}
            label="Leads (30d)"
            value={formatNumber(totalLeads)}
            delta="+18.2%"
            up
          />
          <KpiCard
            icon={<DollarSign className="h-5 w-5" />}
            label="Monthly spend"
            value={formatCurrency(totalSpend)}
            delta="+4.1%"
            up
          />
          <KpiCard
            icon={<Target className="h-5 w-5" />}
            label="Avg cost / lead"
            value={formatCurrency(Math.round(avgCPL))}
            delta="-6.3%"
            up
          />
          <KpiCard
            icon={<MapPin className="h-5 w-5" />}
            label="Active clients"
            value={String(activeClients)}
            delta={`${clients.length} total`}
          />
        </div>

        {/* Charts */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="surface-card p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-bold text-ink-900">Leads & conversions</h2>
                <p className="text-sm text-ink-500">Last 6 months</p>
              </div>
              <div className="flex items-center gap-4 text-xs font-medium">
                <Legend color="#1f41f5" label="Leads" />
                <Legend color="#10b981" label="Conversions" />
              </div>
            </div>
            <div className="mt-5 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={LEADS_TREND} margin={{ top: 8, right: 6, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dashLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1f41f5" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#1f41f5" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="dashConv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "#818fac", fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: "#818fac", fontSize: 12 }} width={40} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="leads" stroke="#1f41f5" strokeWidth={3} fill="url(#dashLeads)" dot={false} />
                  <Area type="monotone" dataKey="conversions" stroke="#10b981" strokeWidth={3} fill="url(#dashConv)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="surface-card p-6">
            <h2 className="font-display text-base font-bold text-ink-900">Lead sources</h2>
            <p className="text-sm text-ink-500">Share of delivered leads</p>
            <div className="mt-2 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={SOURCE_BREAKDOWN}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={48}
                    outerRadius={72}
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {SOURCE_BREAKDOWN.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-3 space-y-2">
              {SOURCE_BREAKDOWN.map((s) => (
                <li key={s.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-ink-600">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                    {s.name}
                  </span>
                  <span className="font-semibold text-ink-900">{s.value}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Client table + activity */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="surface-card overflow-hidden lg:col-span-2">
            <div className="flex items-center justify-between border-b border-ink-100 px-6 py-4">
              <h2 className="font-display text-base font-bold text-ink-900">Top clients</h2>
              <Link to="/app/clients" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                View all
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-ink-400">
                    <th className="px-6 py-3 font-semibold">Client</th>
                    <th className="px-6 py-3 font-semibold">Leads</th>
                    <th className="px-6 py-3 font-semibold">CPL</th>
                    <th className="px-6 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {clients.slice(0, 5).map((c) => (
                    <tr key={c.id} className="transition hover:bg-ink-50/60">
                      <td className="px-6 py-3.5">
                        <Link to={`/app/clients`} className="flex items-center gap-3">
                          <span className={`grid h-9 w-9 place-items-center rounded-lg text-xs font-bold text-white ${colorFor(c.name)}`}>
                            {initials(c.name)}
                          </span>
                          <span>
                            <span className="block font-semibold text-ink-900">{c.name}</span>
                            <span className="block text-xs text-ink-500">
                              {c.city}, {c.state} · {c.radius}mi
                            </span>
                          </span>
                        </Link>
                      </td>
                      <td className="px-6 py-3.5 font-semibold text-ink-900">{formatNumber(c.leads30d)}</td>
                      <td className="px-6 py-3.5 text-ink-600">
                        {c.costPerLead ? formatCurrency(c.costPerLead) : "—"}
                      </td>
                      <td className="px-6 py-3.5">
                        <StatusBadge status={c.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="surface-card p-6">
            <h2 className="font-display text-base font-bold text-ink-900">Recent leads</h2>
            <ul className="mt-4 space-y-4">
              {SEED_LEADS.slice(0, 6).map((lead) => (
                <li key={lead.id} className="flex items-start gap-3">
                  <span className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${colorFor(lead.name)}`}>
                    {initials(lead.name)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-ink-900">{lead.name}</p>
                    <p className="truncate text-xs text-ink-500">
                      {lead.service} · {lead.city}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-ink-400">{relativeTime(lead.createdAt)}</span>
                </li>
              ))}
            </ul>
            <Link to="/app/leads" className="btn-outline mt-5 w-full py-2.5 text-sm">
              View lead pipeline
            </Link>
          </div>
        </div>

        {/* small monthly spend bar */}
        <div className="surface-card p-6">
          <h2 className="font-display text-base font-bold text-ink-900">Monthly ad spend</h2>
          <p className="text-sm text-ink-500">Trailing six months</p>
          <div className="mt-5 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={LEADS_TREND} margin={{ top: 8, right: 6, left: 0, bottom: 0 }}>
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "#818fac", fontSize: 12 }} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#818fac", fontSize: 12 }}
                  width={44}
                  tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`}
                />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(31,65,245,0.05)" }} />
                <Bar dataKey="spend" radius={[6, 6, 0, 0]} fill="#3763ff" barSize={34} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );
}

const tooltipStyle = {
  borderRadius: 12,
  border: "1px solid #eceef2",
  boxShadow: "0 12px 32px -16px rgba(15,23,41,0.25)",
  fontSize: 13,
} as const;

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5 text-ink-500">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

function KpiCard({
  icon,
  label,
  value,
  delta,
  up,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  delta: string;
  up?: boolean;
}) {
  const isPct = delta.includes("%");
  return (
    <div className="surface-card p-5">
      <div className="flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
          {icon}
        </span>
        {isPct ? (
          <span
            className={
              "inline-flex items-center gap-0.5 text-sm font-semibold " +
              (up ? "text-accent-600" : "text-rose-500")
            }
          >
            {up ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
            {delta}
          </span>
        ) : (
          <span className="text-sm font-medium text-ink-400">{delta}</span>
        )}
      </div>
      <p className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink-900">{value}</p>
      <p className="mt-0.5 text-sm text-ink-500">{label}</p>
    </div>
  );
}
