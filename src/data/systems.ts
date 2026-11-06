import type { SystemMap } from "../types/atlas";
import { crePortfolio } from "./crePortfolio";
import { everon } from "./everon";
import { ghostsOfLivesPast } from "./ghostsOfLivesPast";
import { missionCorridor } from "./missionCorridor";

// The ordered set of systems the atlas can switch between.
// Add a new SystemMap here and it appears in the switcher automatically.
export const SYSTEMS: SystemMap[] = [
  missionCorridor,
  crePortfolio,
  everon,
  ghostsOfLivesPast,
];

export const getSystem = (id: string): SystemMap =>
  SYSTEMS.find((s) => s.id === id) ?? SYSTEMS[0];
