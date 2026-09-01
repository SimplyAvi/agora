import React, { useState } from "react";
import { Icon } from "../core/Icon.jsx";

export function Select({
  value,
  onChange,
  options = [],
  placeholder,
  size = "md",
  disabled,
  invalid,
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
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center", ...style }}>
      <select
        value={value ?? ""}
        disabled={disabled}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        onChange={(e) => onChange && onChange(e.target.value, e)}
        {...rest}
        style={{
          appearance: "none",
          width: "100%",
          height: h,
          padding: "0 34px 0 12px",
          font: size === "lg" ? "var(--text-body-lg)" : "var(--text-body-md)",
          color: value ? "var(--text-strong)" : "var(--text-subtle)",
          background: disabled ? "var(--surface-muted)" : "var(--surface-card)",
          border: `1px solid ${invalid ? "var(--danger)" : focus ? "var(--focus-ring)" : "var(--border-default)"}`,
          borderRadius: "var(--radius-sm)",
          boxShadow: focus ? "var(--ring-focus)" : "var(--shadow-inset-sunken)",
          cursor: disabled ? "not-allowed" : "pointer",
          transition: "var(--transition-control)",
        }}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => {
          const opt = typeof o === "string" ? { value: o, label: o } : o;
          return (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          );
        })}
      </select>
      <Icon
        name="chevron-down"
        size={16}
        style={{
          position: "absolute",
          right: 11,
          color: "var(--text-subtle)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
