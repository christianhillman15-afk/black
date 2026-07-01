import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";

export interface AppOutletContext {
  openSidebar: () => void;
}

export default function AppLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ink-50/50">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-72">
        <Outlet context={{ openSidebar: () => setOpen(true) } satisfies AppOutletContext} />
      </div>
    </div>
  );
}
