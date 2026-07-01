import { useCallback, useEffect, useState } from "react";
import { SEED_CLIENTS, type Client } from "./data";

const STORAGE_KEY = "launchleads.clients.v1";

type Listener = () => void;
const listeners = new Set<Listener>();

function read(): Client[] {
  if (typeof window === "undefined") return SEED_CLIENTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_CLIENTS;
    const parsed = JSON.parse(raw) as Client[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_CLIENTS;
  } catch {
    return SEED_CLIENTS;
  }
}

function write(clients: Client[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
  } catch {
    /* storage may be unavailable — degrade gracefully */
  }
  listeners.forEach((fn) => fn());
}

function makeId(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 24);
  return `cl_${slug || "client"}_${Math.abs(hashString(name + Date.now())) % 100000}`;
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

export type NewClientInput = Pick<
  Client,
  "name" | "state" | "city" | "radius" | "description"
> & { monthlyBudget?: number };

/** React hook exposing the persisted client list with CRUD operations. */
export function useClients() {
  const [clients, setClients] = useState<Client[]>(() => read());

  useEffect(() => {
    const sync = () => setClients(read());
    listeners.add(sync);
    window.addEventListener("storage", sync);
    return () => {
      listeners.delete(sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const addClient = useCallback((input: NewClientInput): Client => {
    const now = new Date().toISOString();
    const client: Client = {
      id: makeId(input.name),
      name: input.name.trim(),
      state: input.state,
      city: input.city,
      radius: input.radius,
      description: input.description.trim(),
      status: "onboarding",
      monthlyBudget: input.monthlyBudget ?? 3500,
      leads30d: 0,
      costPerLead: 0,
      conversionRate: 0,
      createdAt: now,
    };
    write([client, ...read()]);
    return client;
  }, []);

  const updateClient = useCallback((id: string, patch: Partial<Client>) => {
    write(read().map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }, []);

  const removeClient = useCallback((id: string) => {
    write(read().filter((c) => c.id !== id));
  }, []);

  const resetClients = useCallback(() => {
    write(SEED_CLIENTS);
  }, []);

  return { clients, addClient, updateClient, removeClient, resetClients };
}
