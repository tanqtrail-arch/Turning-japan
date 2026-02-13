import type { Scenario } from "../../types";
import { bakumatsu } from "./bakumatsu";
import { sengoku } from "./sengoku";
import { showa } from "./showa";

export const SCENARIOS: Record<string, Scenario[]> = {
  bakumatsu,
  sengoku,
  showa,
};
