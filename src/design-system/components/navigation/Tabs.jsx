import React from "react";
import { Icon } from "../core/Icon.jsx";

export function Tabs({ items = [], value, onChange, variant = "underline", style, ...rest }) {
  const pill = variant === "pill";
  return (
    <div
      role="tablist"
      {...rest}
      style={{
        display: "flex",
        gap: pill ? "var(--space-2)" : "var(--space-7)",
        padding: pill ? "var(--space-2)" : 0,
        background: pill ? "var(--surface-sunken)" : "transparent",
        borderRadius: pill ? "var(--radius-md)" : 0,
        borderBottom: pill ? "none" : "1px solid var(--border-hairline)",
        ...style,
      }}
    >
      {items.map((raw) => {
        const it = typeof raw === "string" ? { value: raw, label: raw } : raw;
        const on = it.value === value;
        return (
          <button
            key={it.value}
            role="tab"
            aria-selected={on}
            onClick={() => onChange && onChange(it.value)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: pill ? "6px 12px" : "0 0 10px",
              font: "var(--text-heading)",
              fontSize: 14,
              color: on ? "var(--text-strong)" : "var(--text-subtle)",
              background: pill && on ? "var(--surface-card)" : "transparent",
              border: "none",
              borderRadius: pill ? "var(--radius-sm)" : 0,
              boxShadow: pill && on ? "var(--shadow-card)" : "none",
              borderBottom: pill ? "none" : `2px solid ${on ? "var(--accent)" : "transparent"}`,
              marginBottom: pill ? 0 : -1,
              cursor: "pointer",
              transition: "var(--transition-control)",
            }}
          >
            {it.icon && <Icon name={it.icon} size={15} />}
            {it.label}
            {it.count != null && (
              <span
                className="ds-tabular"
                style={{ font: "var(--text-caption)", color: "var(--text-subtle)" }}
              >
                {it.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
