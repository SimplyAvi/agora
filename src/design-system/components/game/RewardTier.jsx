import React from "react";
import { Icon } from "../core/Icon.jsx";
import { ProgressBar } from "../core/ProgressBar.jsx";

const TIERS = {
  bronze: {
    color: "var(--tier-bronze)",
    range: "250 to 499",
    meaning: "Consistent participation",
  },
  silver: {
    color: "var(--tier-silver)",
    range: "500 to 899",
    meaning: "Strong engagement and learning",
  },
  gold: {
    color: "var(--tier-gold)",
    range: "900 to 1,399",
    meaning: "Excellent performance across games",
  },
  platinum: {
    color: "var(--tier-platinum)",
    range: "1,400 to 1,999",
    meaning: "High mastery or major improvement",
  },
  legendary: {
    color: "var(--tier-legendary)",
    range: "2,000+",
    meaning: "Top yearly achievement or team milestone",
  },
};

export function RewardTier({
  tier = "bronze",
  rewards = [],
  progress,
  target,
  locked,
  style,
  ...rest
}) {
  const t = TIERS[tier] || TIERS.bronze;
  const name = tier.charAt(0).toUpperCase() + tier.slice(1);
  return (
    <div
      {...rest}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-5)",
        padding: "var(--space-6)",
        background: locked ? "var(--surface-sunken)" : "var(--surface-card)",
        border: `1px solid ${locked ? "var(--border-warm)" : "var(--border-hairline)"}`,
        borderRadius: "var(--radius-lg)",
        boxShadow: locked ? "none" : "var(--shadow-card)",
        opacity: locked ? 0.72 : 1,
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-5)" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: t.color,
            color: "#fff",
            animation: locked ? undefined : "ds-float 2.4s var(--ease-standard) infinite",
          }}
        >
          <Icon name={locked ? "lock" : "trophy"} size={17} />
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <span
            style={{ font: "var(--text-title-2)", fontSize: 19, color: "var(--text-strong)" }}
          >
            {name}
          </span>
          <span
            className="ds-tabular"
            style={{ font: "var(--text-caption)", color: "var(--text-subtle)" }}
          >
            {t.range} year tokens
          </span>
        </div>
      </div>
      <p style={{ font: "var(--text-body-sm)", color: "var(--text-muted)", margin: 0 }}>
        {t.meaning}
      </p>
      {progress != null && target != null && (
        <ProgressBar
          value={progress}
          max={target}
          tone="insight"
          size="sm"
          valueLabel={`${progress.toLocaleString("en-US")} / ${target.toLocaleString("en-US")}`}
        />
      )}
      {rewards.length > 0 && (
        <ul
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-3)",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          {rewards.map((r) => (
            <li
              key={r}
              style={{
                font: "var(--text-body-sm)",
                color: "var(--text-muted)",
                padding: "3px 8px",
                background: "var(--surface-muted)",
                borderRadius: "var(--radius-xs)",
              }}
            >
              {r}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
