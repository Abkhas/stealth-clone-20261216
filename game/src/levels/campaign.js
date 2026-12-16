// The night's rounds: seven named floors of the tidal lock house.
import { ROUND1 } from "./round1.js";
import { ROUND2 } from "./round2.js";
import { ROUND3 } from "./round3.js";
import { ROUND4 } from "./round4.js";
import { ROUND5 } from "./round5.js";
import { ROUND6 } from "./round6.js";
import { ROUND7 } from "./round7.js";

export const CAMPAIGN = [ROUND1, ROUND2, ROUND3, ROUND4, ROUND5, ROUND6, ROUND7];
export const TOTAL_KEEPERS = CAMPAIGN.reduce((n, r) => n + r.keepers.length, 0);
export const SITE_SYSTEMS = ["pump beat", "tide bell", "lamp-tender", "sluice cart", "bank chest", "carry multiplier"];
export function campaignCountsLine() {
  return `${CAMPAIGN.length} rounds · ${TOTAL_KEEPERS} keepers · ${SITE_SYSTEMS.length} lock systems · one way out, by the tide gate`;
}
