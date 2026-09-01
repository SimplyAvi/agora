import React from "react";
import { Icon } from "../core/Icon.jsx";

export function Stepper({
  steps = [],
  current = 0,
  onSelect,
  orientation = "horizontal",
  style,
  ...rest
}) {
  const vertical = orientation === "vertical";
  return (
    <ol
      {...rest}
      style={{
        display: "flex",
        flexDirection: vertical ? "column" : "row",
        gap: vertical ? "var(--space-2)" : "var(--space-5)",
        listStyle: "none",
        margin: 0,
        padding: 0,
        ...style,
      }}
    >
      {steps.map((raw, i) => {
        const s = typeof raw === "string" ? { label: raw } : raw;
        const done = i < current;
        const active = i === current;
        return (
          <li
            key={i}
            onClick={() => onSelect && onSelect(i)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
              flex: vertical ? "0 0 auto" : 1,
              minWidth: 0,
              padding: vertical ? "var(--space-4) var(--space-5)" : 0,
              background: vertical && active ? "var(--accent-soft)" : "transparent",
              borderRadius: "var(--radius-sm)",
              cursor: onSelect ? "pointer" : "default",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 22,
                height: 22,
                flex: "0 0 auto",
                borderRadius: "50%",
                font: "var(--text-caption)",
                background: done
                  ? "var(--success)"
                  : active
                    ? "var(--accent)"
                    : "var(--surface-card)",
                color: done
                  ? "var(--text-inverse)"
                  : active
                    ? "var(--text-on-accent)"
                    : "var(--text-subtle)",
                border: `1px solid ${done ? "var(--success)" : active ? "var(--accent)" : "var(--border-default)"}`,
              }}
            >
              {done ? <Icon name="check" size={12} /> : i + 1}
            </span>
            <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
              <span
                style={{
                  font: "var(--text-label)",
                  color: active || done ? "var(--text-strong)" : "var(--text-subtle)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {s.label}
              </span>
              {s.meta && (
                <span style={{ font: "var(--text-caption)", color: "var(--text-subtle)" }}>
                  {s.meta}
                </span>
              )}
            </span>
            {!vertical && i < steps.length - 1 && (
              <span
                style={{
                  flex: 1,
                  height: 1,
                  background: done ? "var(--verdigris-300)" : "var(--border-hairline)",
                }}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
