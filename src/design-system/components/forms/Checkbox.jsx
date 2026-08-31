import React from "react";
import { Icon } from "../core/Icon.jsx";

export function Checkbox({ checked, onChange, label, description, disabled, style, ...rest }) {
  return (
    <label
      {...rest}
      style={{
        display: "flex",
        alignItems: description ? "flex-start" : "center",
        gap: "var(--space-5)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
    >
      <span
        onClick={() => !disabled && onChange && onChange(!checked)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 18,
          height: 18,
          flex: "0 0 auto",
          marginTop: description ? 2 : 0,
          background: checked ? "var(--accent)" : "var(--surface-card)",
          border: `1px solid ${checked ? "var(--accent)" : "var(--border-default)"}`,
          borderRadius: "var(--radius-xs)",
          color: checked ? "var(--text-on-accent)" : "var(--text-muted)",
          boxShadow: checked ? "none" : "var(--shadow-inset-sunken)",
          transition: "var(--transition-control)",
        }}
      >
        {checked && <Icon name="check" size={13} />}
      </span>
      {(label || description) && (
        <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {label && (
            <span style={{ font: "var(--text-body-md)", color: "var(--text-strong)" }}>
              {label}
            </span>
          )}
          {description && (
            <span style={{ font: "var(--text-body-sm)", color: "var(--text-subtle)" }}>
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
}
