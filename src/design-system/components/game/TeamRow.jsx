import React from "react";
import { Icon } from "../core/Icon.jsx";
import { Badge } from "../core/Badge.jsx";

function fmt(n) {
  return typeof n === "number" ? n.toLocaleString("en-US") : n;
}

export function TeamRow({
  name,
  members,
  color = "var(--indigo-500)",
  cash,
  debt,
  knowledge,
  status,
  selected,
  onClick,
  actions,
  style,
  ...rest
}) {
  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-pressed={onClick ? Boolean(selected) : undefined}
      onKeyDown={
        onClick
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onClick(event);
              }
            }
          : undefined
      }
      {...rest}
      className="ds-team-row"
      style={{
        padding: "var(--space-5) var(--space-6)",
        background: selected ? "var(--accent-soft)" : "var(--surface-card)",
        border: `1px solid ${selected ? "var(--brass-400)" : "var(--border-hairline)"}`,
        borderRadius: "var(--radius-md)",
        cursor: onClick ? "pointer" : "default",
        transition: "var(--transition-control)",
        ...style,
      }}
    >
      <div className="ds-team-row-layout">
        <div
          className="ds-team-row-identity"
          style={{ display: "flex", alignItems: "center", gap: "var(--space-5)", minWidth: 0 }}
        >
          <span
            style={{
              width: 8,
              height: 28,
              flex: "0 0 auto",
              borderRadius: "var(--radius-pill)",
              background: color,
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <span
              style={{
                font: "var(--text-heading)",
                fontSize: 14,
                color: "var(--text-strong)",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {name}
            </span>
            {members != null && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  font: "var(--text-caption)",
                  color: "var(--text-subtle)",
                }}
              >
                <Icon name="users" size={11} />
                {members} students
              </span>
            )}
          </div>
        </div>
        <div className="ds-team-row-metrics">
          {[
            ["coins", cash, "var(--money)", "$"],
            ["landmark", debt, "var(--debt)", "$"],
            ["graduation-cap", knowledge, "var(--knowledge)", ""],
          ].map(([ic, v, col, pre]) => (
            <div
              key={ic}
              style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 0 }}
            >
              <Icon name={ic} size={13} style={{ color: col }} />
              <span
                className="ds-tabular"
                style={{
                  font: "var(--text-tally-sm)",
                  fontSize: 14,
                  color: v == null ? "var(--text-subtle)" : "var(--text-strong)",
                }}
              >
                {v == null ? "-" : `${pre}${fmt(v)}`}
              </span>
            </div>
          ))}
        </div>
        <div
          className="ds-team-row-status"
          style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}
        >
          {status && (
            <Badge tone={status.tone || "neutral"} dot={status.dot}>
              {status.label}
            </Badge>
          )}
          {actions}
        </div>
      </div>
    </div>
  );
}
