import type { PropsWithChildren } from "react";

type BadgeTone = "blue" | "green" | "yellow" | "red" | "muted";

const tones: Record<BadgeTone, { color: string; border: string; background: string }> = {
  blue: {
    color: "#38bdf8",
    border: "rgba(56,189,248,.35)",
    background: "rgba(56,189,248,.12)"
  },
  green: {
    color: "#86efac",
    border: "rgba(34,197,94,.35)",
    background: "rgba(34,197,94,.12)"
  },
  yellow: {
    color: "#fbbf24",
    border: "rgba(245,158,11,.35)",
    background: "rgba(245,158,11,.12)"
  },
  red: {
    color: "#fca5a5",
    border: "rgba(239,68,68,.35)",
    background: "rgba(239,68,68,.12)"
  },
  muted: {
    color: "#b6c3d9",
    border: "rgba(125,141,170,.28)",
    background: "rgba(125,141,170,.12)"
  }
};

export function Badge({ tone = "muted", children }: PropsWithChildren<{ tone?: BadgeTone }>) {
  const selectedTone = tones[tone];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        borderRadius: 999,
        border: `1px solid ${selectedTone.border}`,
        background: selectedTone.background,
        color: selectedTone.color,
        padding: "4px 8px",
        fontSize: 11,
        fontWeight: 700
      }}
    >
      {children}
    </span>
  );
}
