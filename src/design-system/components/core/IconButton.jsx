import React, { useState } from "react";
import { Icon } from "./Icon.jsx";

const BOX = { sm: 30, md: 38, lg: 46 };

export function IconButton({
  icon,
  label,
  variant = "ghost",
  size = "md",
  disabled,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const box = BOX[size] || BOX.md;
  const filled = variant === "primary";
  const solid = variant === "secondary";
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: box,
        height: box,
        color: filled ? "var(--text-on-accent)" : "var(--text-muted)",
        background: filled
          ? "var(--accent)"
          : solid
            ? "var(--surface-card)"
            : hover
              ? "var(--surface-muted)"
              : "transparent",
        border: `1px solid ${solid ? "var(--border-default)" : filled ? "var(--accent)" : "transparent"}`,
        borderRadius: "var(--radius-pill)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        transform: hover && !disabled ? "scale(1.1) rotate(-4deg)" : "scale(1)",
        transition: "var(--transition-control)",
        ...style,
      }}
    >
      <Icon name={icon} size={size === "sm" ? 16 : size === "lg" ? 22 : 18} />
    </button>
  );
}
