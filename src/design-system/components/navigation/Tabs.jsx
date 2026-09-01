import React, { useId, useRef } from "react";
import { Icon } from "../core/Icon.jsx";

export function Tabs({
  items = [],
  value,
  onChange,
  variant = "underline",
  idPrefix,
  panelId,
  style,
  ...rest
}) {
  const pill = variant === "pill";
  const fallbackPrefix = useId();
  const prefix = idPrefix || fallbackPrefix;
  const buttonRefs = useRef(new Map());

  const tabs = items.map((raw) => (typeof raw === "string" ? { value: raw, label: raw } : raw));
  const activeIndex = tabs.findIndex((it) => it.value === value);
  const focusIndex = activeIndex >= 0 ? activeIndex : 0;

  const moveTo = (index) => {
    const next = tabs[(index + tabs.length) % tabs.length];
    if (!next) return;
    if (onChange) onChange(next.value);
    const node = buttonRefs.current.get(next.value);
    if (node) node.focus();
  };

  const onKeyDown = (event) => {
    const keys = {
      ArrowRight: () => moveTo(focusIndex + 1),
      ArrowLeft: () => moveTo(focusIndex - 1),
      Home: () => moveTo(0),
      End: () => moveTo(tabs.length - 1),
    };
    const handler = keys[event.key];
    if (!handler) return;
    event.preventDefault();
    handler();
  };

  return (
    <div
      role="tablist"
      onKeyDown={onKeyDown}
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
      {tabs.map((it, index) => {
        const on = it.value === value;
        return (
          <button
            key={it.value}
            id={`${prefix}-tab-${it.value}`}
            ref={(node) => {
              if (node) buttonRefs.current.set(it.value, node);
              else buttonRefs.current.delete(it.value);
            }}
            role="tab"
            type="button"
            aria-selected={on}
            aria-controls={panelId}
            tabIndex={index === focusIndex ? 0 : -1}
            onClick={() => onChange && onChange(it.value)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: pill ? "6px 12px" : "0 0 10px",
              font: "var(--text-heading)",
              fontSize: 14,
              color: on ? "var(--text-strong)" : "var(--text-muted)",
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
                style={{ font: "var(--text-caption)", color: "var(--text-muted)" }}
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
