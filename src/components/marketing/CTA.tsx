import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function CTA() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink-900 px-8 py-16 text-center shadow-glow sm:px-16">
            <div className="pointer-events-none absolute inset-0 opacity-40">
              <div className="absolute left-[15%] top-[-30%] h-[300px] w-[300px] rounded-full bg-brand-500 blur-[120px]" />
              <div className="absolute right-[10%] bottom-[-40%] h-[320px] w-[320px] rounded-full bg-accent-500 blur-[130px]" />
            </div>
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white text-balance sm:text-4xl">
                Ready to fill your pipeline?
              </h2>
              <p className="mt-4 text-lg text-ink-300 text-balance">
                Set up your first client in under a minute and see estimated reach for your service
                area — no credit card required.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link to="/app/clients/new" className="btn-primary px-6 py-3 text-base">
                  Get started free
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/app"
                  className="btn px-6 py-3 text-base text-white ring-1 ring-inset ring-white/20 hover:bg-white/10"
                >
                  See the dashboard
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
