import { Reveal } from "@/components/Reveal";

const STATS = [
  { value: "3.4M+", label: "Qualified leads delivered" },
  { value: "$28", label: "Average cost per lead" },
  { value: "31%", label: "Average conversion rate" },
  { value: "1,200+", label: "Local businesses served" },
];

export function Stats() {
  return (
    <section className="border-y border-ink-100 bg-gradient-to-b from-white to-ink-50/60 py-14">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <p className="font-display text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 text-sm font-medium text-ink-500">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
