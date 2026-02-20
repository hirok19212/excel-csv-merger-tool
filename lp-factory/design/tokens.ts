export const presetTokens = {
  b2b_clean: {
    bg: "#F8FAFC",
    surface: "#FFFFFF",
    text: "#0F172A",
    accent: "#0EA5E9",
  },
  d2c_fresh: {
    bg: "#FFF7ED",
    surface: "#FFFFFF",
    text: "#1C1917",
    accent: "#F97316",
  },
  premium_bold: {
    bg: "#111827",
    surface: "#1F2937",
    text: "#F9FAFB",
    accent: "#EAB308",
  },
} as const;

export type PresetName = keyof typeof presetTokens;
