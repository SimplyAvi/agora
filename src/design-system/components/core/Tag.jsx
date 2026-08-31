import React from "react";
import { Icon } from "./Icon.jsx";

export function Tag({ children, icon, onRemove, selected, onClick, style, ...rest }) {
  const interactive = !!onClick;
  return (
    <span
      onClick={onClick}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      {...rest}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        height: 26,
        padding: "0 10px",
        font: "var(--text-body-sm)",
        color: selected ? "var(--text-strong)" : "var(--text-muted)",
        background: selected ? "var(--accent-soft)" : "var(--surface-card)",
        border: `1px solid ${selected ? "var(--brass-400)" : "var(--border-default)"}`,
        borderRadius: "var(--radius-xs)",
        cursor: interactive ? "pointer" : "default",
        transition: "var(--transition-control)",
        ...style,
      }}
    >
      {icon && <Icon name={icon} size={13} />}
      {children}
      {onRemove && (
        <Icon
          name="x"
          size={13}
          onClick={(e) => {
            e.stopPropagation();
            onRemove(e);
          }}
          style={{ cursor: "pointer", opacity: 0.7 }}
        />
      )}
    </span>
  );
}
