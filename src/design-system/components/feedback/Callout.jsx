import React from "react";
import { Icon } from "../core/Icon.jsx";

const TONES = {
  info: ["var(--info-soft)", "var(--indigo-600)", "info"],
  success: ["var(--success-soft)", "var(--verdigris-700)", "circle-check"],
  warning: ["var(--warning-soft)", "var(--brass-700)", "triangle-alert"],
  danger: ["var(--danger-soft)", "var(--terracotta-700)", "octagon-alert"],
  insight: ["var(--insight-soft)", "var(--plum-600)", "lightbulb"],
  source: ["var(--surface-sunken)", "var(--text-muted)", "book-open"],
};

export function Callout({ children, title, tone = "info", icon, style, ...rest }) {
  const [bg, fg, defIcon] = TONES[tone] || TONES.info;
  return (
    <div
      {...rest}
      style={{
        display: "flex",
        gap: "var(--space-5)",
        padding: "var(--space-5) var(--space-6)",
        background: bg,
        borderRadius: "var(--radius-md)",
        color: "var(--text-body)",
        ...style,
      }}
    >
      <Icon name={icon || defIcon} size={18} style={{ color: fg, marginTop: 1 }} />
      <div
        style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", minWidth: 0 }}
      >
        {title && <strong style={{ font: "var(--text-label)", color: fg }}>{title}</strong>}
        <div style={{ font: "var(--text-body-sm)", color: "var(--text-body)" }}>{children}</div>
      </div>
    </div>
  );
}
