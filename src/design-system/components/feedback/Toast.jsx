import React from "react";
import { Icon } from "../core/Icon.jsx";
import { IconButton } from "../core/IconButton.jsx";

const TONES = {
  neutral: ["var(--ink-900)", "var(--text-inverse)", "bell"],
  money: ["var(--brass-700)", "#fff", "coins"],
  knowledge: ["var(--verdigris-700)", "#fff", "graduation-cap"],
  danger: ["var(--terracotta-700)", "#fff", "octagon-alert"],
  event: ["var(--plum-600)", "#fff", "megaphone"],
};

export function Toast({ children, title, tone = "neutral", icon, onDismiss, style, ...rest }) {
  const [bg, fg, defIcon] = TONES[tone] || TONES.neutral;
  return (
    <div
      role="status"
      {...rest}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-5)",
        minWidth: 260,
        maxWidth: 420,
        padding: "var(--space-5) var(--space-6)",
        background: bg,
        color: fg,
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-overlay)",
        animation: "ds-bounce-in 420ms var(--ease-bounce)",
        ...style,
      }}
    >
      <Icon name={icon || defIcon} size={18} />
      <div style={{ display: "flex", flexDirection: "column", gap: 1, flex: 1, minWidth: 0 }}>
        {title && <strong style={{ font: "var(--text-label)" }}>{title}</strong>}
        {children && (
          <span style={{ font: "var(--text-body-sm)", opacity: 0.85 }}>{children}</span>
        )}
      </div>
      {onDismiss && (
        <IconButton
          icon="x"
          label="Dismiss"
          onClick={onDismiss}
          size="sm"
          style={{ color: fg, opacity: 0.8 }}
        />
      )}
    </div>
  );
}
