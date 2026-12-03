// 凪 Nagi palette, from github.com/adarsh-67r/nagi-theme (palette.json, palette-asa.json).
// Prefer the CSS tokens (var(--nagi-*), bg-kori, text-muted-foreground…), which follow light/dark.
// Use these only where CSS variables can't reach: OG images, <meta theme-color>, fixed-colour artwork.

/** Nagi, the dark variant */
export const nagi = {
  yoru: "#070e16",
  umi: "#0a131d",
  kumo: "#0f1a26",
  kage: "#141c26",
  iwa: "#1c2633",
  kiri: "#3a4656",
  suna: "#5f6773",
  hai: "#8d9199",
  shimo: "#c3cad6",
  yuki: "#e1e2e8",
  shiro: "#f4f6fa",
  kori: "#a2c9fd",
  sora: "#c2dcff",
  kasumi: "#bbc7db",
  mizu: "#7fc4c0",
  take: "#9fd3b0",
  kin: "#e8c98a",
  sabi: "#f0b08a",
  beni: "#ffb4ab",
  fuji: "#d6bee4",
  haoriKin: "#c99a3b",
  haoriMidori: "#4f8a62",
  haoriSabi: "#b0603a",
} as const

/** Nagi Asa (朝), the light variant: same names and roles */
export const nagiAsa = {
  yoru: "#e6ebf2",
  umi: "#f4f6fa",
  kumo: "#eceff5",
  kage: "#e1e6ee",
  iwa: "#d4dbe5",
  kiri: "#b8c1cd",
  suna: "#5b5f67",
  hai: "#51545b",
  shimo: "#28313d",
  yuki: "#141c26",
  shiro: "#070e16",
  kori: "#205397",
  sora: "#295da3",
  kasumi: "#3c547c",
  mizu: "#2a5a57",
  take: "#2b5d3b",
  kin: "#6b4e15",
  sabi: "#854017",
  beni: "#982d20",
  fuji: "#713c90",
  haoriKin: "#c99a3b",
  haoriMidori: "#4f8a62",
  haoriSabi: "#b0603a",
} as const
