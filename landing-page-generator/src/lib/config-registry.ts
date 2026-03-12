import { loadConfig } from "./load-config";
import type { LandingPageConfig } from "@/types/sections";

import exampleConfig from "@/config/example-landing.json";
import calculadoraConfig from "@/config/calculadora.json";
import wiresConfig from "@/config/wires-landing.json";
import mesaRadionicaPsicologiaConfig from "@/config/mesa-radionica-psicologia.json";

const rawConfigs: unknown[] = [
  exampleConfig,
  calculadoraConfig,
  wiresConfig,
  mesaRadionicaPsicologiaConfig,
];

const configMap = new Map<string, LandingPageConfig>();

for (const raw of rawConfigs) {
  const config = loadConfig(raw);
  configMap.set(config.route, config);
}

export function getConfigByRoute(route: string): LandingPageConfig | undefined {
  return configMap.get(route);
}

export function getAllConfigs(): LandingPageConfig[] {
  return Array.from(configMap.values());
}

export function getAllRoutes(): string[] {
  return Array.from(configMap.keys());
}
