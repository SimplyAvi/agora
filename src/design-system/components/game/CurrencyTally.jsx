import React from "react";
import { Icon } from "../core/Icon.jsx";

const KINDS = {
  money: {
    icon: "coins",
    color: "var(--money)",
    soft: "var(--money-soft)",
    label: "Cash",
    prefix: "$",
  },
  debt: {
    icon: "landmark",
    color: "var(--debt)",
    soft: "var(--debt-soft)",
    label: "Debt",
    prefix: "$",
  },
  assets: {
    icon: "trending-up",
    color: "var(--brass-700)",
    soft: "var(--money-soft)",
    label: "Asset value",
    prefix: "$",
  },
  knowledge: {
    icon: "graduation-cap",
    color: "var(--knowledge)",
    soft: "var(--knowledge-soft)",
    label: "Knowledge",
    prefix: "",
  },
  collab: {
    icon: "users",
    color: "var(--collab)",
    soft: "var(--collab-soft)",
    label: "Collaboration",
    prefix: "",
  },
  insight: {
    icon: "lightbulb",
    color: "var(--insight)",
    soft: "var(--insight-soft)",
    label: "Insight tokens",
    prefix: "",
  },
  year: {
    icon: "trophy",
    color: "var(--plum-600)",
    soft: "var(--insight-soft)",
    label: "Year tokens",
    prefix: "",
  },
};

function fmt(n) {
  return typeof n === "number" ? n.toLocaleString("en-US") : n;
}

export function CurrencyTally({
  kind = "money",
  value,
  delta,
  label,
  size = "md",
  style,
  ...rest
}) {
  const k = KINDS[kind] || KINDS.money;
  const big = size === "lg";
  const up = typeof delta === "number" && delta > 0;
  const down = typeof delta === "number" && delta < 0;
  return (
    <div
      {...rest}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-5)",
        padding: big ? "var(--space-6) var(--space-7)" : "var(--space-5) var(--space-6)",
        background: "var(--surface-card)",
        border: "1px solid var(--border-hairline)",
        borderRadius: "var(--radius-md)",
        boxShadow: "var(--shadow-card)",
        minWidth: 0,
        ...style,
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: big ? 40 : 30,
          height: big ? 40 : 30,
          flex: "0 0 auto",
          borderRadius: "var(--radius-sm)",
          background: k.soft,
          color: k.color,
        }}
      >
        <Icon name={k.icon} size={big ? 21 : 16} />
      </span>
      <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
        <span
          style={{
            font: "var(--text-caption)",
            letterSpacing: "var(--tracking-eyebrow)",
            textTransform: "uppercase",
            color: "var(--text-subtle)",
          }}
        >
          {label || k.label}
        </span>
        <span style={{ display: "flex", alignItems: "baseline", gap: "var(--space-4)" }}>
          <span
            className="ds-tabular"
            style={{
              font: big ? "var(--text-tally)" : "var(--text-tally-sm)",
              color: kind === "debt" ? "var(--debt)" : "var(--text-strong)",
            }}
          >
            {k.prefix}
            {fmt(value)}
          </span>
          {delta != null && (
            <span
              className="ds-tabular"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 2,
                font: "var(--text-caption)",
                color: up ? "var(--success)" : down ? "var(--danger)" : "var(--text-subtle)",
              }}
            >
              <Icon
                name={up ? "arrow-up-right" : down ? "arrow-down-right" : "minus"}
                size={12}
                className="ds-pop"
                style={{ animationDuration: "420ms" }}
              />
              {k.prefix}
              {fmt(Math.abs(delta))}
            </span>
          )}
        </span>
      </div>
    </div>
  );
}
