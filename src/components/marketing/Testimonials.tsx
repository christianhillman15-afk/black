import { Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { colorFor, initials } from "@/lib/utils";

const TESTIMONIALS = [
  {
    quote:
      "We went from chasing referrals to a booked calendar. LaunchLeads fills our Woodbridge pipeline every single week — the cost per lead is less than half what we paid before.",
    name: "Ray Blackstone",
    role: "Owner, Blackstone Builders LLC",
  },
  {
    quote:
      "As an agency we manage 40+ clients. Being able to spin up a new location in a minute and watch leads flow the same day is a genuine unfair advantage.",
    name: "Mara Ellison",
    role: "Founder, Launch Media",
  },
  {
    quote:
      "The exclusivity is the whole thing. Every lead is ours alone, already qualified. Our close rate jumped to 34% almost overnight.",
    name: "Devin Cross",
    role: "GM, Summit Roofing Co.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Loved by operators</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink-900 text-balance sm:text-4xl">
            Results teams can feel
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 shadow-soft">
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-ink-700">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    className={
                      "grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white " +
                      colorFor(t.name)
                    }
                  >
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink-900">{t.name}</p>
                    <p className="text-xs text-ink-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
