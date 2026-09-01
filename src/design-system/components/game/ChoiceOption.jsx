import React, { useState } from "react";
import { Icon } from "../core/Icon.jsx";

export function ChoiceOption({
  letter,
  children,
  state = "idle",
  selected,
  onClick,
  disabled,
  meta,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const correct = state === "correct";
  const wrong = state === "wrong";
  const bg = correct
    ? "var(--success-soft)"
    : wrong
      ? "var(--danger-soft)"
      : selected
        ? "var(--accent-soft)"
        : hover && !disabled
          ? "var(--parchment-50)"
          : "var(--surface-card)";
  const bd = correct
    ? "var(--verdigris-500)"
    : wrong
      ? "var(--terracotta-500)"
      : selected
        ? "var(--brass-400)"
        : hover && !disabled
          ? "var(--ink-400)"
          : "var(--border-default)";
  const anim = correct
    ? "ds-pop 420ms var(--ease-bounce)"
    : wrong
      ? "ds-wiggle 380ms var(--ease-bounce)"
      : undefined;
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        width: "100%",
        minHeight: 56,
        padding: "var(--space-5) var(--space-6)",
        textAlign: "left",
        background: bg,
        border: `1px solid ${bd}`,
        borderRadius: "var(--radius-lg)",
        boxShadow: state === "idle" ? "var(--shadow-card)" : "none",
        cursor: disabled ? "default" : "pointer",
        opacity: disabled && state === "idle" ? 0.55 : 1,
        transition: "var(--transition-control)",
        ...style,
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 30,
          height: 30,
          flex: "0 0 auto",
          borderRadius: "var(--radius-pill)",
          font: "var(--text-tally-sm)",
          fontSize: 14,
          background: correct
            ? "var(--success)"
            : wrong
              ? "var(--danger)"
              : selected
                ? "var(--accent)"
                : "var(--surface-sunken)",
          color:
            correct || wrong
              ? "var(--text-inverse)"
              : selected
                ? "var(--text-on-accent)"
                : "var(--text-muted)",
          animation: anim,
        }}
      >
        {correct ? (
          <Icon name="check" size={16} />
        ) : wrong ? (
          <Icon name="x" size={16} />
        ) : (
          letter
        )}
      </span>
      <span style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1, minWidth: 0 }}>
        <span style={{ font: "var(--text-body-lg)", color: "var(--text-strong)" }}>
          {children}
        </span>
        {meta && (
          <span style={{ font: "var(--text-body-sm)", color: "var(--text-subtle)" }}>
            {meta}
          </span>
        )}
      </span>
    </button>
  );
}
