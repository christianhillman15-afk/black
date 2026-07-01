import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { RotateCcw, Save } from "lucide-react";
import { Topbar } from "@/components/app/Topbar";
import { Field, Select, TextInput } from "@/components/ui/Field";
import type { AppOutletContext } from "@/components/app/AppLayout";
import { useClients } from "@/lib/store";

export default function Settings() {
  const { openSidebar } = useOutletContext<AppOutletContext>();
  const { resetClients } = useClients();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    document.title = "Settings · LaunchLeads";
  }, []);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  return (
    <>
      <Topbar title="Settings" subtitle="Manage your workspace" onMenu={openSidebar} />

      <div className="p-5 sm:p-7">
        <div className="mx-auto max-w-3xl space-y-6">
          <form onSubmit={handleSave} className="surface-card overflow-hidden">
            <div className="border-b border-ink-100 px-6 py-5">
              <h2 className="font-display text-base font-bold text-ink-900">Workspace</h2>
              <p className="text-sm text-ink-500">These details appear on client reports.</p>
            </div>
            <div className="space-y-6 p-6">
              <Field label="Agency name" htmlFor="agency">
                <TextInput id="agency" defaultValue="Launch Media" />
              </Field>
              <Field label="Billing email" htmlFor="email">
                <TextInput id="email" type="email" defaultValue="Christian@wearelaunchmedia.com" />
              </Field>
              <Field label="Default radius (miles)" htmlFor="radius">
                <TextInput id="radius" type="number" defaultValue={50} min={1} max={500} />
              </Field>
              <Field label="Reporting timezone" htmlFor="tz">
                <Select id="tz" defaultValue="America/New_York">
                  <option value="America/New_York">Eastern (America/New_York)</option>
                  <option value="America/Chicago">Central (America/Chicago)</option>
                  <option value="America/Denver">Mountain (America/Denver)</option>
                  <option value="America/Los_Angeles">Pacific (America/Los_Angeles)</option>
                </Select>
              </Field>
            </div>
            <div className="flex items-center justify-end gap-3 border-t border-ink-100 bg-ink-50/50 px-6 py-4">
              <button type="submit" className="btn-primary">
                <Save className="h-4 w-4" />
                {saved ? "Saved" : "Save changes"}
              </button>
            </div>
          </form>

          <div className="surface-card p-6">
            <h2 className="font-display text-base font-bold text-ink-900">Demo data</h2>
            <p className="mt-1 text-sm text-ink-500">
              This is a product demo. Reset the client workspace back to its original sample data at
              any time.
            </p>
            <button
              type="button"
              onClick={resetClients}
              className="btn-outline mt-4"
            >
              <RotateCcw className="h-4 w-4" />
              Reset demo data
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
