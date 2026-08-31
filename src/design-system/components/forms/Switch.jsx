import React from "react";

export function Switch({ checked, onChange, label, size = "md", disabled, style, ...rest }) {
  const w = size === "sm" ? 32 : 42;
  const h = size === "sm" ? 18 : 24;
  const knob = h - 6;
  return (
    <label
      {...rest}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-5)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
    >
      <span
        onClick={() => !disabled && onChange && onChange(!checked)}
        style={{
          position: "relative",
          width: w,
          height: h,
          flex: "0 0 auto",
          background: checked ? "var(--accent)" : "var(--ink-300)",
          borderRadius: "var(--radius-pill)",
          boxShadow: "var(--shadow-inset-sunken)",
          transition: `background-color var(--dur-base) var(--ease-standard)`,
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 3,
            left: checked ? w - knob - 3 : 3,
            width: knob,
            height: knob,
            background: "#fff",
            borderRadius: "50%",
            boxShadow: "var(--shadow-card)",
            transition: `left var(--dur-base) var(--ease-bounce)`,
          }}
        />
      </span>
      {label && (
        <span style={{ font: "var(--text-body-md)", color: "var(--text-strong)" }}>
          {label}
        </span>
      )}
    </label>
  );
}
