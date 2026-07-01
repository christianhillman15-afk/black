import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Radio,
  Settings,
  LifeBuoy,
  PlusCircle,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/app/clients", label: "Clients", icon: Users, end: false },
  { to: "/app/leads", label: "Leads", icon: Radio, end: false },
  { to: "/app/settings", label: "Settings", icon: Settings, end: false },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-ink-900/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-ink-100 bg-white transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-ink-100 px-5">
          <Link to="/" aria-label="LaunchLeads home">
            <Logo />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-lg text-ink-500 hover:bg-ink-100 lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 pt-5">
          <Link to="/app/clients/new" className="btn-primary w-full py-2.5" onClick={onClose}>
            <PlusCircle className="h-4 w-4" />
            New client
          </Link>
        </div>

        <nav className="flex-1 space-y-1 px-4 py-5">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                  isActive
                    ? "bg-brand-50 text-brand-700"
                    : "text-ink-600 hover:bg-ink-50 hover:text-ink-900",
                )
              }
            >
              <item.icon className="h-[18px] w-[18px]" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-ink-100 p-4">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-600 hover:bg-ink-50"
          >
            <LifeBuoy className="h-[18px] w-[18px]" />
            Help & support
          </a>
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-ink-50 px-3 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">
              LM
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink-900">Launch Media</p>
              <p className="truncate text-xs text-ink-500">Agency workspace</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
