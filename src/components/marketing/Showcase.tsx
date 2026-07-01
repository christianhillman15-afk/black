import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { LEADS_TREND } from "@/lib/data";

const HIGHLIGHTS = [
  "Real-time lead feed with source attribution",
  "Per-client cost-per-lead and conversion tracking",
  "Radius heatmaps that show where demand lives",
];

export function Showcase() {
  return (
    <section id="results" className="py-20 sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow">One source of truth</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink-900 text-balance sm:text-4xl">
            A dashboard that actually tells you what's working
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">
            Stop stitching together spreadsheets and ad managers. See every client's performance,
            spend, and pipeline in one clean view that updates as leads arrive.
          </p>
          <ul className="mt-7 space-y-3">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-start gap-3 text-ink-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
                <span className="text-[0.98rem]">{h}</span>
              </li>
            ))}
          </ul>
          <Link to="/app" className="btn-dark mt-8 px-6 py-3 text-base">
            Explore the dashboard
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="surface-card p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-ink-500">Leads delivered</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-ink-900">3,241</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent-50 px-3 py-1 text-sm font-semibold text-accent-700">
                <ArrowUpRight className="h-4 w-4" /> +12.7%
              </span>
            </div>

            <div className="mt-6 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={LEADS_TREND} margin={{ top: 8, right: 6, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="leadFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1f41f5" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#1f41f5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#818fac", fontSize: 12 }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#818fac", fontSize: 12 }}
                    width={44}
                  />
                  <Tooltip
                    cursor={{ stroke: "#d4d9e3", strokeWidth: 1 }}
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #eceef2",
                      boxShadow: "0 12px 32px -16px rgba(15,23,41,0.25)",
                      fontSize: 13,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="leads"
                    stroke="#1f41f5"
                    strokeWidth={3}
                    fill="url(#leadFill)"
                    dot={false}
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-ink-100 pt-4">
              <MiniStat label="Cost / lead" value="$23.80" />
              <MiniStat label="Conv. rate" value="29.4%" />
              <MiniStat label="Active clients" value="6" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-ink-500">{label}</p>
      <p className="mt-1 text-lg font-bold text-ink-900">{value}</p>
    </div>
  );
}
