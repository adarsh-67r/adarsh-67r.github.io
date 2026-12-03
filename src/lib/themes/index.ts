import type { ThemeRegistrationRaw } from "shiki"

import nagiAsaJson from "./nagi-asa.json"
import nagiJson from "./nagi.json"

// Nagi's VS Code theme files, used as-is by Shiki
export const nagi = nagiJson as unknown as ThemeRegistrationRaw
export const nagiAsa = nagiAsaJson as unknown as ThemeRegistrationRaw
