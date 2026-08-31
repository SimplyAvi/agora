import React from "react";
import { Icon } from "../core/Icon.jsx";

export function JoinCode({ code = "", url, size = "md", onCopy, style, ...rest }) {
  const big = size === "lg";
  return (
    <div
      {...rest}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-4)",
        alignItems: "flex-start",
        padding: big ? "var(--space-7) var(--space-8)" : "var(--space-5) var(--space-6)",
        background: "var(--surface-inverse)",
        borderRadius: "var(--radius-lg)",
        color: "var(--text-inverse)",
        ...style,
      }}
    >
      <span
        style={{
          font: "var(--text-caption)",
          letterSpacing: "var(--tracking-eyebrow)",
          textTransform: "uppercase",
          color: "var(--ink-400)",
        }}
      >
        Class join code
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-7)" }}>
        <span
          className="ds-tabular"
          style={{
            font: "var(--font-mono)",
            fontSize: big ? 46 : 26,
            fontWeight: 600,
            letterSpacing: big ? "0.14em" : "0.1em",
            lineHeight: 1,
            color: "var(--brass-400)",
            whiteSpace: "nowrap",
          }}
        >
          {code}
        </span>
        {onCopy && (
          <button
            type="button"
            onClick={onCopy}
            aria-label="Copy join code"
            style={{
              display: "inline-flex",
              flex: "0 0 auto",
              padding: 8,
              background: "transparent",
              border: "1px solid var(--ink-700)",
              borderRadius: "var(--radius-pill)",
              color: "var(--ink-300)",
              cursor: "pointer",
            }}
          >
            <Icon name="copy" size={15} />
          </button>
        )}
      </div>
      {url && (
        <span style={{ font: "var(--text-body-sm)", color: "var(--ink-400)" }}>{url}</span>
      )}
    </div>
  );
}
