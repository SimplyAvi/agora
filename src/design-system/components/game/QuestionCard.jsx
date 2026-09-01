import React from "react";
import { Badge } from "../core/Badge.jsx";
import { ChoiceOption } from "./ChoiceOption.jsx";
import { Callout } from "../feedback/Callout.jsx";

export function QuestionCard({
  index,
  total,
  prompt,
  choices = [],
  selected,
  revealed,
  correct,
  rationale = {},
  onSelect,
  reward,
  disabled,
  style,
  ...rest
}) {
  return (
    <section
      {...rest}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-6)",
        padding: "var(--space-8)",
        background: "var(--surface-card)",
        border: "1px solid var(--border-hairline)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-raised)",
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-5)",
        }}
      >
        <span
          style={{
            font: "var(--text-caption)",
            letterSpacing: "var(--tracking-eyebrow)",
            textTransform: "uppercase",
            color: "var(--text-subtle)",
          }}
        >
          Question {index}
          {total ? ` of ${total}` : ""}
        </span>
        {reward && (
          <Badge tone="knowledge" icon="graduation-cap">
            {reward}
          </Badge>
        )}
      </div>
      <h2
        style={{
          font: "var(--text-title-1)",
          margin: 0,
          color: "var(--text-strong)",
          textWrap: "pretty",
        }}
      >
        {prompt}
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
        {choices.map((raw, i) => {
          const c = typeof raw === "string" ? { letter: "ABCD"[i], text: raw } : raw;
          const isCorrect = revealed && c.letter === correct;
          const isWrong = revealed && c.letter === selected && c.letter !== correct;
          return (
            <ChoiceOption
              key={c.letter}
              letter={c.letter}
              selected={!revealed && selected === c.letter}
              state={isCorrect ? "correct" : isWrong ? "wrong" : "idle"}
              disabled={revealed || disabled}
              meta={c.meta}
              onClick={() => onSelect && onSelect(c.letter)}
            >
              {c.text}
            </ChoiceOption>
          );
        })}
      </div>
      {revealed && rationale[correct] && (
        <Callout tone="success" title={`Why ${correct} is correct`}>
          {rationale[correct]}
        </Callout>
      )}
      {revealed && selected && selected !== correct && rationale[selected] && (
        <Callout tone="danger" title={`Why ${selected} misses`}>
          {rationale[selected]}
        </Callout>
      )}
    </section>
  );
}
