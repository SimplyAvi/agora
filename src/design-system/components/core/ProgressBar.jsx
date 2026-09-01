import React from "react";

const TONES = {
  money: "var(--money)",
  debt: "var(--debt)",
  knowledge: "var(--knowledge)",
  collab: "var(--collab)",
  insight: "var(--insight)",
  accent: "var(--accent)",
  ink: "var(--ink-700)",
};

export function ProgressBar({
  value,
  max = 100,
  tone = "accent",
  size = "md",
  label,
  valueLabel,
  segments,
  style,
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const h = size === "sm" ? 4 : size === "lg" ? 12 : 8;
  return (
    <div
      {...rest}
      style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", ...style }}
    >
      {(label || valueLabel) && (
        <div
          style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-4)" }}
        >
          {label && (
            <span style={{ font: "var(--text-label)", color: "var(--text-muted)" }}>
              {label}
            </span>
          )}
          {valueLabel && (
            <span
              style={{
                font: "var(--text-tally-sm)",
                fontSize: 13,
                color: "var(--text-strong)",
              }}
              className="ds-tabular"
            >
              {valueLabel}
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemax={max}
        style={{
          position: "relative",
          height: h,
          background: "var(--surface-sunken)",
          borderRadius: "var(--radius-pill)",
          boxShadow: "var(--shadow-inset-sunken)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: TONES[tone] || TONES.accent,
            borderRadius: "var(--radius-pill)",
            transition: `width var(--dur-scene) var(--ease-bounce)`,
          }}
        />
        {(segments || []).map((s, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${(s / max) * 100}%`,
              width: 1,
              background: "rgba(16,22,31,.22)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
