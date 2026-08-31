import React, { useState } from "react";
import { Icon } from "../core/Icon.jsx";

export function Input({
  value,
  onChange,
  placeholder,
  iconLeft,
  suffix,
  size = "md",
  invalid,
  disabled,
  mono,
  multiline,
  rows = 3,
  style,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  const h =
    size === "sm"
      ? "var(--control-h-sm)"
      : size === "lg"
        ? "var(--control-h-lg)"
        : "var(--control-h-md)";
  const border = invalid
    ? "var(--danger)"
    : focus
      ? "var(--focus-ring)"
      : "var(--border-default)";
  const Tag = multiline ? "textarea" : "input";
  return (
    <div
      style={{
        display: "flex",
        alignItems: multiline ? "flex-start" : "center",
        gap: "var(--space-4)",
        height: multiline ? undefined : h,
        padding: multiline ? "10px 12px" : "0 12px",
        background: disabled ? "var(--surface-muted)" : "var(--surface-card)",
        border: `1px solid ${border}`,
        borderRadius: "var(--radius-sm)",
        boxShadow: focus ? "var(--ring-focus)" : "var(--shadow-inset-sunken)",
        transition: "var(--transition-control)",
        ...style,
      }}
    >
      {iconLeft && <Icon name={iconLeft} size={16} style={{ color: "var(--text-subtle)" }} />}
      <Tag
        value={value}
        rows={multiline ? rows : undefined}
        disabled={disabled}
        placeholder={placeholder}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        onChange={(e) => onChange && onChange(e.target.value, e)}
        {...rest}
        style={{
          flex: 1,
          minWidth: 0,
          border: "none",
          outline: "none",
          background: "transparent",
          font: mono
            ? "var(--text-code)"
            : size === "lg"
              ? "var(--text-body-lg)"
              : "var(--text-body-md)",
          color: "var(--text-strong)",
          resize: multiline ? "vertical" : undefined,
        }}
      />
      {suffix && (
        <span
          style={{
            font: "var(--text-body-sm)",
            color: "var(--text-subtle)",
            whiteSpace: "nowrap",
          }}
        >
          {suffix}
        </span>
      )}
    </div>
  );
}
