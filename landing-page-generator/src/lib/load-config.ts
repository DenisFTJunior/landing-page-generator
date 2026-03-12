import { validateConfig } from "@/schemas/sections";
import type { LandingPageConfig } from "@/types/sections";

export function loadConfig(data: unknown): LandingPageConfig {
  const result = validateConfig(data);
  if (!result.success) {
    throw new Error(
      `Invalid landing page config:\n${JSON.stringify(result.errors, null, 2)}`
    );
  }
  return result.data as LandingPageConfig;
}
