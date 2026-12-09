import { meetAdapter } from "./meet/adapter.js";

const ADAPTERS = [meetAdapter];

export const detectAdapter = (location) =>
  ADAPTERS.find((a) => a.matches(location)) ?? null;
