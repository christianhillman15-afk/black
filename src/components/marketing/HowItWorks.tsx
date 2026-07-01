import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    step: "01",
    title: "Add your client",
    body: "Enter the business name, state, city, service radius, and the services they offer. Setup takes about a minute.",
  },
  {
    step: "02",
    title: "We build the campaign",
    body: "LaunchLeads maps demand across the area, generates targeted ads and landing pages, and pushes everything live.",
  },
  {
    step: "03",
    title: "Leads roll in",
    body: "Verified, exclusive leads land in the dashboard in real time and route straight to your client's phone or CRM.",
  },
  {
    step: "04",
    title: "Optimize & scale",
    body: "Watch cost per lead drop as the system learns. Add more locations and clients whenever you're ready.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-ink-900 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-0 opacity-[0.15]">
        <div className="absolute left-1/2 top-0 h-[400px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500 blur-[130px]" />
      </div>
      <div className="container-page relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-200">
            How it works
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white text-balance sm:text-4xl">
            From setup to booked jobs in four steps
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.08}>
              <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/[0.07]">
                <span className="font-display text-4xl font-extrabold text-brand-400/60">
                  {s.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
