const COMPANIES = [
  "Blackstone Builders",
  "Summit Roofing",
  "Evergreen Landscaping",
  "Apex HVAC",
  "Harbor Plumbing",
  "Ironclad Garage",
  "Northstar Electric",
  "Meridian Remodel",
];

export function LogoCloud() {
  return (
    <section className="border-y border-ink-100 bg-ink-50/50 py-10">
      <div className="container-page">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-ink-400">
          Powering growth for local service brands nationwide
        </p>
        <div className="relative mt-7 overflow-hidden mask-fade-x">
          <div className="flex w-max animate-marquee items-center gap-12">
            {[...COMPANIES, ...COMPANIES].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap font-display text-lg font-bold text-ink-400/80"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
