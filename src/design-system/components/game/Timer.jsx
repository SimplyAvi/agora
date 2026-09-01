import React from "react";
import { Icon } from "../core/Icon.jsx";

export function Timer({ seconds = 0, total, paused, size = "md", style, ...rest }) {
  const m = Math.floor(Math.max(0, seconds) / 60);
  const s = Math.max(0, seconds) % 60;
  const urgent = total ? seconds / total <= 0.25 : seconds <= 10;
  const big = size === "lg";
  const color = paused ? "var(--text-subtle)" : urgent ? "var(--danger)" : "var(--text-strong)";
  return (
    <div
      {...rest}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: big ? "var(--space-5) var(--space-6)" : "var(--space-3) var(--space-5)",
        background: paused
          ? "var(--surface-muted)"
          : urgent
            ? "var(--danger-soft)"
            : "var(--surface-card)",
        border: `1px solid ${paused ? "var(--border-hairline)" : urgent ? "var(--terracotta-300)" : "var(--border-hairline)"}`,
        borderRadius: "var(--radius-pill)",
        ...style,
      }}
    >
      <Icon name={paused ? "pause" : "timer"} size={big ? 20 : 15} style={{ color }} />
      <span
        className="ds-tabular"
        style={{
          font: "var(--font-mono)",
          fontWeight: 600,
          fontSize: big ? 28 : 15,
          lineHeight: 1,
          color,
        }}
      >
        {m}:{String(s).padStart(2, "0")}
      </span>
    </div>
  );
}
