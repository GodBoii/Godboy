export const storageKey = "prajwal-sky";
export type Mode = "Auto" | "Day" | "Afternoon" | "Night";

// Also runs before first paint, so keep this function self-contained.
export function resolveSky(value: string | null, hour: number) {
  const mode: Mode = value === "Day" || value === "Afternoon" || value === "Night" ? value : "Auto";
  const automatic = hour < 6 || hour >= 18 ? "Night" : hour < 12 ? "Day" : "Afternoon";
  return { mode, sky: mode === "Auto" ? automatic : mode };
}
