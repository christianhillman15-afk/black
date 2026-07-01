import {
  Crosshair,
  BarChart3,
  Zap,
  ShieldCheck,
  PhoneCall,
  Layers,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const FEATURES = [
  {
    icon: Crosshair,
    title: "Precision geo-targeting",
    body: "Define a city and radius down to the mile. We map demand across every ZIP in the service area and focus spend where intent is highest.",
    accent: "brand" as const,
  },
  {
    icon: Zap,
    title: "Campaigns in minutes",
    body: "Add a client, pick services, and launch. Ad creative, keywords, and landing pages are generated and live the same day.",
    accent: "accent" as const,
  },
  {
    icon: PhoneCall,
    title: "Qualified, exclusive leads",
    body: "Every lead is verified and routed to one business only. No shared lists — just real prospects ready to book.",
    accent: "brand" as const,
  },
  {
    icon: BarChart3,
    title: "Live performance analytics",
    body: "Track leads, cost per lead, and conversion rate per client in real time. Know exactly what's working, instantly.",
    accent: "accent" as const,
  },
  {
    icon: Layers,
    title: "Multi-client at scale",
    body: "Built for agencies. Manage hundreds of clients and locations from a single, organized workspace.",
    accent: "brand" as const,
  },
  {
    icon: ShieldCheck,
    title: "Spend protection",
    body: "Automated bid guards and fraud filtering keep budgets efficient and protect every dollar from wasted clicks.",
    accent: "accent" as const,
  },
];

export function Features() {
  return (
    <section id="platform" className="py-20 sm:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">The platform</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink-900 text-balance sm:text-4xl">
            Everything you need to fill the pipeline
          </h2>
          <p className="mt-4 text-lg text-ink-600 text-balance">
            One workspace for targeting, launching, and measuring local lead-gen campaigns — without
            juggling five different tools.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.06}>
              <FeatureCard {...feature} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  body,
  accent,
}: {
  icon: typeof Crosshair;
  title: string;
  body: string;
  accent: "brand" | "accent";
}) {
  return (
    <div className="group h-full rounded-2xl border border-ink-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-ink-200 hover:shadow-card">
      <div
        className={
          "grid h-12 w-12 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-105 " +
          (accent === "brand"
            ? "bg-brand-50 text-brand-600"
            : "bg-accent-50 text-accent-600")
        }
      >
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{title}</h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{body}</p>
    </div>
  );
}
