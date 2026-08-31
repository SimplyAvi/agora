import React from "react";

const TONES = {
  default: { bg: "var(--surface-card)", bd: "var(--border-hairline)" },
  warm: { bg: "var(--surface-raised)", bd: "var(--border-warm)" },
  sunken: { bg: "var(--surface-sunken)", bd: "var(--border-warm)" },
  inverse: { bg: "var(--surface-inverse)", bd: "var(--ink-800)" },
};

export function Card({
  children,
  title,
  eyebrow,
  actions,
  tone = "default",
  elevation = "card",
  padding = "var(--gutter-card)",
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.default;
  const inverse = tone === "inverse";
  return (
    <section
      {...rest}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-5)",
        background: t.bg,
        border: `1px solid ${t.bd}`,
        borderRadius: "var(--radius-lg)",
        boxShadow:
          elevation === "none"
            ? "none"
            : elevation === "raised"
              ? "var(--shadow-raised)"
              : "var(--shadow-card)",
        padding,
        color: inverse ? "var(--text-inverse)" : "var(--text-body)",
        ...style,
      }}
    >
      {(title || eyebrow || actions) && (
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
                  color: inverse ? "var(--ink-400)" : "var(--text-subtle)",
                }}
              >
                {eyebrow}
              </span>
            )}
            {title && (
              <h3
                style={{
                  font: "var(--text-title-2)",
                  margin: 0,
                  color: inverse ? "var(--text-inverse)" : "var(--text-strong)",
                }}
              >
                {title}
              </h3>
            )}
          </div>
          {actions && (
            <div style={{ display: "flex", gap: "var(--space-3)", flex: "0 0 auto" }}>
              {actions}
            </div>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
