import React from "react";

export function Radio({
  checked,
  onChange,
  label,
  description,
  name,
  disabled,
  style,
  ...rest
}) {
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
      <input
        type="radio"
        name={name}
        checked={!!checked}
        disabled={disabled}
        onChange={() => onChange && onChange(true)}
        style={{ position: "absolute", opacity: 0, pointerEvents: "none" }}
      />
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 18,
          height: 18,
          flex: "0 0 auto",
          marginTop: description ? 2 : 0,
          borderRadius: "50%",
          background: "var(--surface-card)",
          border: `1px solid ${checked ? "var(--accent)" : "var(--border-default)"}`,
          boxShadow: checked ? "none" : "var(--shadow-inset-sunken)",
          transition: "var(--transition-control)",
        }}
      >
        {checked && (
          <span
            style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--accent)" }}
          />
        )}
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
