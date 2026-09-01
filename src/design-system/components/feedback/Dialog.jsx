import React from "react";
import { IconButton } from "../core/IconButton.jsx";

export function Dialog({
  open = true,
  title,
  eyebrow,
  children,
  footer,
  onClose,
  width = 520,
  style,
  ...rest
}) {
  if (!open) return null;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--space-8)",
        background: "var(--scrim-overlay)",
        backdropFilter: "blur(2px)",
        zIndex: 60,
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        {...rest}
        style={{
          width,
          maxWidth: "100%",
          maxHeight: "100%",
          overflow: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-6)",
          padding: "var(--space-8)",
          background: "var(--surface-card)",
          border: "1px solid var(--border-hairline)",
          borderRadius: "var(--radius-xl)",
          boxShadow: "var(--shadow-overlay)",
          animation: "none",
          ...style,
        }}
      >
        <header
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "var(--space-6)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
            {eyebrow && (
              <span
                style={{
                  font: "var(--text-caption)",
                  letterSpacing: "var(--tracking-eyebrow)",
                  textTransform: "uppercase",
                  color: "var(--text-subtle)",
                }}
              >
                {eyebrow}
              </span>
            )}
            {title && (
              <h2
                style={{ font: "var(--text-title-1)", margin: 0, color: "var(--text-strong)" }}
              >
                {title}
              </h2>
            )}
          </div>
          {onClose && <IconButton icon="x" label="Close" onClick={onClose} />}
        </header>
        <div style={{ font: "var(--text-body-md)", color: "var(--text-body)" }}>{children}</div>
        {footer && (
          <footer
            style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-4)" }}
          >
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
}
