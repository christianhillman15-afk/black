import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Starter",
    price: "$499",
    cadence: "/mo",
    tagline: "For a single location getting off the ground.",
    features: [
      "1 client workspace",
      "Up to 3 service areas",
      "Real-time lead dashboard",
      "Email + chat support",
    ],
    cta: "Start free trial",
    featured: false,
  },
  {
    name: "Growth",
    price: "$1,290",
    cadence: "/mo",
    tagline: "For growing agencies running multiple clients.",
    features: [
      "Up to 15 client workspaces",
      "Unlimited service areas",
      "Radius demand heatmaps",
      "Spend protection & fraud filtering",
      "CRM & webhook integrations",
      "Priority support",
    ],
    cta: "Start free trial",
    featured: true,
  },
  {
    name: "Agency",
    price: "Custom",
    cadence: "",
    tagline: "For high-volume teams at scale.",
    features: [
      "Unlimited clients & seats",
      "Dedicated success manager",
      "White-label reporting",
      "SSO & advanced permissions",
      "Custom SLAs",
    ],
    cta: "Talk to sales",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-ink-50/60 py-20 sm:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Pricing</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink-900 text-balance sm:text-4xl">
            Simple plans that scale with you
          </h2>
          <p className="mt-4 text-lg text-ink-600 text-balance">
            No long-term contracts. Cancel anytime. Every plan includes exclusive leads and the full
            analytics suite.
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-7 transition",
                  plan.featured
                    ? "border-transparent bg-ink-900 text-white shadow-glow"
                    : "border-ink-100 bg-white shadow-soft hover:-translate-y-1 hover:shadow-card",
                )}
              >
                {plan.featured && (
                  <span className="absolute right-6 top-7 rounded-full bg-brand-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    Most popular
                  </span>
                )}
                <h3
                  className={cn(
                    "font-display text-lg font-bold",
                    plan.featured ? "text-white" : "text-ink-900",
                  )}
                >
                  {plan.name}
                </h3>
                <p className={cn("mt-1 text-sm", plan.featured ? "text-ink-300" : "text-ink-500")}>
                  {plan.tagline}
                </p>
                <div className="mt-5 flex items-end gap-1">
                  <span
                    className={cn(
                      "font-display text-4xl font-extrabold tracking-tight",
                      plan.featured ? "text-white" : "text-ink-900",
                    )}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={cn(
                      "pb-1 text-sm font-medium",
                      plan.featured ? "text-ink-400" : "text-ink-500",
                    )}
                  >
                    {plan.cadence}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={cn(
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                          plan.featured ? "bg-brand-500/25 text-brand-200" : "bg-accent-50 text-accent-600",
                        )}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className={plan.featured ? "text-ink-200" : "text-ink-700"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/app/clients/new"
                  className={cn(
                    "mt-8 w-full",
                    plan.featured ? "btn-primary py-3" : "btn-outline py-3",
                  )}
                >
                  {plan.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
