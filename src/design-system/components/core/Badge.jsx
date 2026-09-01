import React from "react";
import { Icon } from "./Icon.jsx";

const TONES = {
  neutral: ["var(--surface-muted)", "var(--text-muted)"],
  money: ["var(--money-soft)", "var(--brass-700)"],
  debt: ["var(--debt-soft)", "var(--terracotta-700)"],
  knowledge: ["var(--knowledge-soft)", "var(--verdigris-700)"],
  collab: ["var(--collab-soft)", "var(--indigo-600)"],
  insight: ["var(--insight-soft)", "var(--plum-600)"],
  success: ["var(--success-soft)", "var(--verdigris-700)"],
  danger: ["var(--danger-soft)", "var(--terracotta-700)"],
  warning: ["var(--warning-soft)", "var(--brass-700)"],
  info: ["var(--info-soft)", "var(--indigo-600)"],
  live: ["var(--terracotta-700)", "var(--text-inverse)"],
};

export function Badge({ children, tone = "neutral", icon, dot, style, ...rest }) {
  const [bg, fg] = TONES[tone] || TONES.neutral;
  return (
    <span
      {...rest}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        height: 22,
        padding: "0 8px",
        background: bg,
        color: fg,
        font: "var(--text-caption)",
        letterSpacing: "0.02em",
        borderRadius: "var(--radius-pill)",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {dot && (
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "currentColor",
            animation: "ds-pulse-dot 1.1s var(--ease-standard) infinite",
          }}
        />
      )}
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  );
}
