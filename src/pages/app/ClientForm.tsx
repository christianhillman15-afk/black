import { useEffect, useMemo, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { CheckCircle2, MapPin, Sparkles, Target, TrendingUp, Users } from "lucide-react";
import { Topbar } from "@/components/app/Topbar";
import { Field, Select, TextInput, Textarea } from "@/components/ui/Field";
import type { AppOutletContext } from "@/components/app/AppLayout";
import { citiesFor, US_STATES } from "@/lib/data";
import { useClients } from "@/lib/store";
import { formatNumber } from "@/lib/utils";

interface FormState {
  name: string;
  state: string;
  city: string;
  radius: string;
  description: string;
}

const INITIAL: FormState = {
  name: "",
  state: "Virginia",
  city: "Woodbridge",
  radius: "50",
  description: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

export default function ClientForm() {
  const { openSidebar } = useOutletContext<AppOutletContext>();
  const { addClient } = useClients();
  const navigate = useNavigate();

  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    document.title = "New client · LaunchLeads";
  }, []);

  const cities = useMemo(() => citiesFor(form.state), [form.state]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      // keep city valid when the state changes
      if (key === "state") {
        const list = citiesFor(value as string);
        if (!list.includes(next.city)) next.city = list[0];
      }
      return next;
    });
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  const radiusNum = Number(form.radius) || 0;
  const services = useMemo(
    () =>
      form.description
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    [form.description],
  );

  // A stable, deterministic reach estimate derived from the inputs.
  const reach = useMemo(() => {
    const base = 1850; // households per sq mile density factor
    const area = Math.PI * radiusNum * radiusNum;
    const serviceFactor = 0.6 + Math.min(services.length, 5) * 0.08;
    return Math.round((area * base * serviceFactor) / 1000) * 1000;
  }, [radiusNum, services.length]);

  const estLeads = Math.max(0, Math.round((reach / 100000) * 42));

  function validate(): boolean {
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "Enter the client's business name.";
    if (!form.state) next.state = "Select a state.";
    if (!form.city) next.city = "Select a city.";
    if (!radiusNum || radiusNum < 1 || radiusNum > 500)
      next.radius = "Enter a radius between 1 and 500 miles.";
    if (services.length === 0) next.description = "Add at least one target service.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    addClient({
      name: form.name,
      state: form.state,
      city: form.city,
      radius: radiusNum,
      description: form.description,
    });
    setSaved(true);
    window.setTimeout(() => navigate("/app/clients"), 900);
  }

  return (
    <>
      <Topbar
        title="New client"
        subtitle="Set up a targeted lead-generation campaign"
        onMenu={openSidebar}
      />

      <div className="p-5 sm:p-7">
        <form
          onSubmit={handleSubmit}
          className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]"
        >
          {/* Details card */}
          <div className="surface-card overflow-hidden">
            <div className="bg-ink-900 px-6 py-4">
              <h2 className="font-display text-base font-bold text-white">Details</h2>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <Field label="Client Name" htmlFor="name" error={errors.name}>
                <TextInput
                  id="name"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Blackstone Builders LLC"
                  invalid={!!errors.name}
                  autoComplete="organization"
                />
              </Field>

              <Field label="State" htmlFor="state" error={errors.state}>
                <Select
                  id="state"
                  value={form.state}
                  onChange={(e) => set("state", e.target.value)}
                  invalid={!!errors.state}
                >
                  {US_STATES.map((s) => (
                    <option key={s} value={s}>
                      US - {s}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field label="City" htmlFor="city" error={errors.city}>
                <Select
                  id="city"
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  invalid={!!errors.city}
                >
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field
                label="Radius (miles)"
                htmlFor="radius"
                error={errors.radius}
                hint="How far from the city center to target, in miles."
              >
                <TextInput
                  id="radius"
                  type="number"
                  min={1}
                  max={500}
                  value={form.radius}
                  onChange={(e) => set("radius", e.target.value)}
                  invalid={!!errors.radius}
                />
              </Field>

              <Field
                label="Description"
                htmlFor="description"
                error={errors.description}
                hint="Comma-separated services, e.g. Painting, Interior Painting, Exterior Painting."
              >
                <Textarea
                  id="description"
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  placeholder="Painting, Interior Painting, Exterior Painting, Residential Painting"
                  invalid={!!errors.description}
                />
                {services.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {services.map((s, i) => (
                      <span
                        key={`${s}-${i}`}
                        className="rounded-lg border border-brand-100 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </Field>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-ink-100 bg-ink-50/50 px-6 py-4 sm:px-8">
              <button
                type="button"
                className="btn-ghost"
                onClick={() => navigate("/app/clients")}
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary" disabled={saved}>
                {saved ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Saved
                  </>
                ) : (
                  "Save & launch"
                )}
              </button>
            </div>
          </div>

          {/* Live preview */}
          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="surface-card p-6">
              <span className="eyebrow">
                <Sparkles className="h-3.5 w-3.5 text-brand-600" />
                Live estimate
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink-900">
                {form.name.trim() || "Your client"}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-500">
                <MapPin className="h-4 w-4" />
                {form.city}, {form.state} · {radiusNum || 0} mile radius
              </p>

              <div className="mt-6 space-y-3">
                <PreviewStat
                  icon={<Users className="h-4 w-4" />}
                  label="Estimated reach"
                  value={`${formatNumber(reach)} households`}
                />
                <PreviewStat
                  icon={<TrendingUp className="h-4 w-4" />}
                  label="Projected leads / mo"
                  value={`${formatNumber(estLeads)}`}
                />
                <PreviewStat
                  icon={<Target className="h-4 w-4" />}
                  label="Target services"
                  value={`${services.length || 0} selected`}
                />
              </div>

              <div className="mt-6 overflow-hidden rounded-xl bg-ink-900 p-5 text-white">
                <p className="text-xs font-medium text-ink-300">Coverage area</p>
                <RadiusViz radius={radiusNum} />
                <p className="mt-3 text-center text-xs text-ink-400">
                  ~{formatNumber(Math.round(Math.PI * radiusNum * radiusNum))} sq mi coverage
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-100 bg-brand-50/70 p-5">
              <p className="text-sm font-semibold text-brand-800">What happens next?</p>
              <ul className="mt-3 space-y-2 text-sm text-brand-900/80">
                {[
                  "We map demand across your service area",
                  "Ads and landing pages go live within 24h",
                  "Exclusive leads flow into your dashboard",
                ].map((step) => (
                  <li key={step} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </form>
      </div>

      {saved && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white shadow-glow">
          <CheckCircle2 className="h-4 w-4 text-accent-400" />
          Client created — launching campaign…
        </div>
      )}
    </>
  );
}

function PreviewStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-ink-100 bg-ink-50/60 px-4 py-3">
      <span className="flex items-center gap-2 text-sm text-ink-600">
        <span className="text-brand-600">{icon}</span>
        {label}
      </span>
      <span className="text-sm font-bold text-ink-900">{value}</span>
    </div>
  );
}

function RadiusViz({ radius }: { radius: number }) {
  const pct = Math.max(0.14, Math.min(1, radius / 100));
  const size = 40 + pct * 96;
  return (
    <div className="mt-3 grid h-40 place-items-center">
      <div className="relative grid place-items-center">
        <span
          className="absolute rounded-full bg-brand-500/20"
          style={{ height: size + 40, width: size + 40 }}
        />
        <span
          className="absolute rounded-full bg-brand-500/30 ring-1 ring-brand-400/40"
          style={{ height: size, width: size }}
        />
        <span className="relative grid h-8 w-8 place-items-center rounded-full bg-accent-500 ring-4 ring-ink-900">
          <MapPin className="h-4 w-4 text-ink-900" />
        </span>
      </div>
    </div>
  );
}
