import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, TrendingUp, Users } from "lucide-react";
import { formatNumber } from "@/lib/utils";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-70" />
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand-200/50 blur-[120px]" />
        <div className="absolute right-[8%] top-[30%] h-[320px] w-[320px] rounded-full bg-accent-200/50 blur-[110px]" />
      </div>

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5 text-brand-600" />
              Lead generation, engineered
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-900 text-balance sm:text-5xl lg:text-6xl"
          >
            Turn your service area into a{" "}
            <span className="relative whitespace-nowrap text-brand-600">
              lead machine
              <svg
                className="absolute -bottom-2 left-0 w-full text-brand-300"
                viewBox="0 0 300 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C60 3 120 3 180 6C230 8.5 270 8 298 4"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-lg leading-relaxed text-ink-600 text-balance"
          >
            LaunchLeads finds high-intent customers around every location you serve. Set your city,
            radius, and services — we handle the targeting, ad delivery, and a real-time pipeline of
            qualified leads.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/app/clients/new" className="btn-primary px-6 py-3 text-base">
              Set up your first client
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/app" className="btn-outline px-6 py-3 text-base">
              View live dashboard
            </Link>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-ink-500"
          >
            <Stat icon={<Users className="h-4 w-4 text-brand-600" />} value="1,200+" label="local businesses" />
            <Stat icon={<MapPin className="h-4 w-4 text-brand-600" />} value="48 states" label="covered" />
            <Stat icon={<TrendingUp className="h-4 w-4 text-accent-600" />} value="3.4M+" label="leads delivered" />
          </motion.div>
        </motion.div>

        <HeroPreview />
      </div>
    </section>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <span>
        <span className="font-bold text-ink-900">{value}</span> {label}
      </span>
    </div>
  );
}

function HeroPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 6 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
      style={{ perspective: 1000 }}
    >
      {/* floating metric chips */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="absolute -left-4 top-16 z-20 hidden rounded-2xl border border-ink-100 bg-white/95 px-4 py-3 shadow-card backdrop-blur sm:block"
      >
        <p className="text-xs font-medium text-ink-500">New lead today</p>
        <p className="mt-0.5 text-lg font-bold text-ink-900">{formatNumber(138)}</p>
        <div className="mt-1 flex items-center gap-1 text-xs font-semibold text-accent-600">
          <TrendingUp className="h-3.5 w-3.5" /> +18.2%
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute -right-3 bottom-10 z-20 hidden rounded-2xl border border-ink-100 bg-white/95 px-4 py-3 shadow-card backdrop-blur sm:block"
      >
        <p className="text-xs font-medium text-ink-500">Cost / lead</p>
        <p className="mt-0.5 text-lg font-bold text-ink-900">$22.00</p>
        <p className="mt-1 text-xs font-medium text-ink-400">Woodbridge, VA · 50mi</p>
      </motion.div>

      {/* the product card */}
      <div className="surface-card overflow-hidden">
        <div className="flex items-center gap-2 bg-ink-900 px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="ml-3 text-sm font-semibold text-white">Client · Details</span>
        </div>
        <div className="space-y-4 p-6">
          <PreviewField label="Client Name" value="Blackstone Builders LLC" />
          <div className="grid grid-cols-2 gap-4">
            <PreviewField label="State" value="US — Virginia" select />
            <PreviewField label="City" value="Woodbridge" select />
          </div>
          <PreviewField label="Radius (miles)" value="50" />
          <div>
            <p className="mb-1.5 text-xs font-medium text-ink-500">Target services</p>
            <div className="flex flex-wrap gap-2">
              {["Painting", "Interior", "Exterior", "Residential"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-brand-100 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-accent-50 px-4 py-3">
            <div>
              <p className="text-xs font-medium text-accent-700">Estimated reach</p>
              <p className="text-sm font-bold text-ink-900">312,000 households</p>
            </div>
            <button className="btn-primary px-4 py-2 text-xs" type="button" tabIndex={-1}>
              Launch campaign
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function PreviewField({ label, value, select }: { label: string; value: string; select?: boolean }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-ink-500">{label}</p>
      <div className="flex items-center justify-between rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-sm font-medium text-ink-800">
        <span className="truncate">{value}</span>
        {select && (
          <svg className="h-4 w-4 shrink-0 text-ink-400" viewBox="0 0 24 24" fill="none">
            <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </div>
    </div>
  );
}
