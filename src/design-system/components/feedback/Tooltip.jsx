import React, { useState } from "react";

export function Tooltip({ label, children, placement = "top", style, ...rest }) {
  const [show, setShow] = useState(false);
  const pos = {
    top: { bottom: "calc(100% + 6px)", left: "50%", transform: "translateX(-50%)" },
    bottom: { top: "calc(100% + 6px)", left: "50%", transform: "translateX(-50%)" },
    left: { right: "calc(100% + 6px)", top: "50%", transform: "translateY(-50%)" },
    right: { left: "calc(100% + 6px)", top: "50%", transform: "translateY(-50%)" },
  }[placement];
  return (
    <span
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
      {...rest}
      style={{ position: "relative", display: "inline-flex", ...style }}
    >
      {children}
      {show && (
        <span
          role="tooltip"
          style={{
            position: "absolute",
            ...pos,
            zIndex: 80,
            padding: "5px 8px",
            background: "var(--ink-900)",
            color: "var(--text-inverse)",
            font: "var(--text-caption)",
            borderRadius: "var(--radius-xs)",
            boxShadow: "var(--shadow-raised)",
            whiteSpace: "nowrap",
            pointerEvents: "none",
          }}
        >
          {label}
        </span>
      )}
    </span>
  );
}
