import { Bell, Menu, Search } from "lucide-react";

interface TopbarProps {
  title: string;
  subtitle?: string;
  onMenu: () => void;
  actions?: React.ReactNode;
}

export function Topbar({ title, subtitle, onMenu, actions }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/85 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-4 px-5 sm:px-7">
        <button
          type="button"
          onClick={onMenu}
          className="grid h-10 w-10 place-items-center rounded-lg text-ink-600 hover:bg-ink-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="truncate font-display text-lg font-bold text-ink-900">{title}</h1>
          {subtitle && <p className="truncate text-sm text-ink-500">{subtitle}</p>}
        </div>

        <div className="hidden items-center rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm text-ink-400 md:flex">
          <Search className="mr-2 h-4 w-4" />
          <input
            type="text"
            placeholder="Search clients, leads…"
            className="w-44 bg-transparent outline-none placeholder:text-ink-400"
          />
        </div>

        <button
          type="button"
          className="relative grid h-10 w-10 place-items-center rounded-lg text-ink-600 hover:bg-ink-100"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-brand-600 ring-2 ring-white" />
        </button>

        {actions}
      </div>
    </header>
  );
}
