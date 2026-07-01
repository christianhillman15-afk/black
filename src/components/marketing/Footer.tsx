import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";

const COLUMNS = [
  {
    title: "Platform",
    links: ["Geo-targeting", "Campaign automation", "Lead pipeline", "Analytics", "Integrations"],
  },
  {
    title: "Company",
    links: ["About", "Customers", "Careers", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Blog", "Help center", "Case studies", "API docs", "Status"],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-white">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              Precision local lead generation for service businesses and the agencies that grow them.
            </p>
            <Link to="/app/clients/new" className="btn-primary mt-6 px-5 py-2.5 text-sm">
              Start free
            </Link>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-400">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#platform"
                      className="text-sm text-ink-600 transition hover:text-ink-900"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink-100 pt-6 sm:flex-row">
          <p className="text-sm text-ink-400">
            © {new Date().getFullYear()} LaunchLeads. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-ink-400">
            <a href="#platform" className="hover:text-ink-700">Privacy</a>
            <a href="#platform" className="hover:text-ink-700">Terms</a>
            <a href="#platform" className="hover:text-ink-700">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
