import React, { useState } from "react";
import { Icon } from "./Icon.jsx";

const SIZES = {
  sm: { h: "var(--control-h-sm)", px: 10, font: "var(--text-body-sm)", icon: 15, gap: 6 },
  md: { h: "var(--control-h-md)", px: 14, font: "var(--text-body-md)", icon: 17, gap: 8 },
  lg: { h: "var(--control-h-lg)", px: 20, font: "var(--text-body-lg)", icon: 19, gap: 9 },
};

const DEFAULT_TONE_SKIN = {
  accent: "var(--accent)",
  accentHover: "var(--accent-hover)",
  accentText: "var(--text-on-accent)",
  soft: "var(--accent-soft)",
  softText: "var(--brass-700)",
};

const TONE_SKINS = {
  default: DEFAULT_TONE_SKIN,
  money: {
    accent: "var(--money)",
    accentHover: "var(--money)",
    accentText: "var(--text-on-accent)",
    soft: "var(--money-soft)",
    softText: "var(--brass-700)",
  },
  danger: {
    accent: "var(--danger)",
    accentHover: "var(--danger)",
    accentText: "var(--text-inverse)",
    soft: "var(--danger-soft)",
    softText: "var(--danger)",
  },
  knowledge: {
    accent: "var(--knowledge)",
    accentHover: "var(--knowledge)",
    accentText: "var(--text-inverse)",
    soft: "var(--knowledge-soft)",
    softText: "var(--knowledge)",
  },
};

function skin(variant, tone) {
  const toneSkin = TONE_SKINS[tone] || DEFAULT_TONE_SKIN;

  switch (variant) {
    case "secondary":
      return {
        bg: "var(--surface-card)",
        fg: "var(--text-strong)",
        bd: "var(--border-default)",
        hoverBg: "var(--parchment-100)",
        hoverBd: "var(--ink-500)",
      };
    case "ghost":
      return {
        bg: "transparent",
        fg: "var(--text-muted)",
        bd: "transparent",
        hoverBg: "var(--surface-muted)",
        hoverBd: "transparent",
      };
    case "soft":
      return {
        bg: toneSkin.soft,
        fg: toneSkin.softText,
        bd: "transparent",
        hoverBg: toneSkin.soft,
        hoverBd: toneSkin.softText,
      };
    case "inverse":
      return {
        bg: "var(--surface-inverse)",
        fg: "var(--text-inverse)",
        bd: "var(--ink-900)",
        hoverBg: "var(--ink-800)",
        hoverBd: "var(--ink-800)",
      };
    default:
      return {
        bg: toneSkin.accent,
        fg: toneSkin.accentText,
        bd: toneSkin.accent,
        hoverBg: toneSkin.accentHover,
        hoverBd: toneSkin.accentHover,
      };
  }
}

export function Button({
  children,
  variant = "primary",
  tone = "default",
  size = "md",
  iconLeft,
  iconRight,
  block,
  disabled,
  loading,
  type = "button",
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const s = SIZES[size] || SIZES.md;
  const k = skin(variant, tone);
  const off = disabled || loading;
  return (
    <button
      type={type}
      disabled={off}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setPress(false);
      }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      {...rest}
      style={{
        display: block ? "flex" : "inline-flex",
        width: block ? "100%" : undefined,
        alignItems: "center",
        justifyContent: "center",
        gap: s.gap,
        height: s.h,
        padding: `0 ${s.px}px`,
        font: s.font,
        fontWeight: 600,
        letterSpacing: "var(--tracking-tight)",
        color: k.fg,
        background: hover && !off ? k.hoverBg : k.bg,
        border: `1px solid ${hover && !off ? k.hoverBd : k.bd}`,
        borderRadius: "var(--radius-pill)",
        boxShadow:
          press && !off
            ? "var(--shadow-press)"
            : variant === "primary" || variant === "inverse"
              ? "var(--shadow-card)"
              : "none",
        transform:
          press && !off
            ? "scale(.94)"
            : hover && !off
              ? "scale(1.04) rotate(-1deg)"
              : "scale(1)",
        cursor: off ? "not-allowed" : "pointer",
        opacity: off ? 0.45 : 1,
        transition: "var(--transition-control)",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {loading ? (
        <Icon name="loader" size={s.icon} />
      ) : iconLeft ? (
        <Icon name={iconLeft} size={s.icon} />
      ) : null}
      {children}
      {iconRight ? <Icon name={iconRight} size={s.icon} /> : null}
    </button>
  );
}
