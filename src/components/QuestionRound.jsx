import { useMemo, useState } from "react";

import { Button } from "../design-system/components/core/Button.jsx";
import { Badge } from "../design-system/components/core/Badge.jsx";
import { Callout } from "../design-system/components/feedback/Callout.jsx";
import { QuestionCard } from "../design-system/components/game/QuestionCard.jsx";
import { answerQuestion, formatSignedDelta, questionFeedback } from "../game/scoring.js";

export function QuestionRound({
  question,
  index,
  total,
  tally,
  answer,
  paused = false,
  onAnswered,
  onNext,
  compact = false,
}) {
  const [selected, setSelected] = useState(answer?.choiceId ?? "");
  const [revealed, setRevealed] = useState(Boolean(answer));
  const [lastResult, setLastResult] = useState(
    answer ? { isCorrect: answer.isCorrect, delta: answer.delta } : null,
  );
  const [scoredEarlier] = useState(Boolean(answer));

  const rationale = useMemo(
    () => Object.fromEntries(question.choices.map((choice) => [choice.id, choice.explanation])),
    [question.choices],
  );

  const choices = useMemo(
    () =>
      question.choices.map((choice) => ({
        letter: choice.id,
        text: choice.text,
      })),
    [question.choices],
  );

  const preview = selected ? questionFeedback(question, selected) : null;

  function revealAnswer() {
    if (!selected || revealed || paused) {
      return;
    }

    const result = answerQuestion(tally, question, selected);
    setLastResult(result);
    setRevealed(true);
    onAnswered?.(result);
  }

  return (
    <div className="card-stack" data-testid="question-round">
      <QuestionCard
        index={index}
        total={total}
        prompt={question.prompt}
        choices={choices}
        selected={selected}
        revealed={revealed}
        correct={question.correctChoiceId}
        rationale={rationale}
        onSelect={setSelected}
        disabled={paused}
        reward={`+${question.reward.correctDelta.knowledge ?? 0} knowledge`}
        style={compact ? { padding: "var(--space-6)" } : undefined}
      />

      {paused ? (
        <Callout tone="warning" title="Round paused">
          The Game Master paused the room. Answers unlock when the round resumes.
        </Callout>
      ) : null}

      {scoredEarlier ? (
        <Callout tone="info" title="Already scored">
          This Team already locked an answer for this question, so its rewards are counted once.
        </Callout>
      ) : null}

      {!revealed && question.hint ? (
        <Callout tone="insight" title="Hint available">
          {question.hint} Spend an insight token in a real session or ask the Teacher for a
          clue.
        </Callout>
      ) : null}

      <div className="inline-actions">
        <Button
          onClick={revealAnswer}
          disabled={!selected || revealed || paused}
          iconLeft="check"
          tone="knowledge"
        >
          Lock in answer
        </Button>
        <Button onClick={onNext} disabled={paused} variant="secondary" iconRight="skip-forward">
          Next question
        </Button>
        {preview && !revealed ? (
          <Badge tone="neutral">Selected {preview.selectedChoice?.id}</Badge>
        ) : null}
        {lastResult ? (
          <Badge tone={lastResult.isCorrect ? "success" : "danger"} icon="receipt">
            {lastResult.isCorrect ? "Scored" : "Recovery scored"}
          </Badge>
        ) : null}
      </div>

      {lastResult ? (
        <Callout tone={lastResult.isCorrect ? "success" : "warning"} title="Tally update">
          {formatSignedDelta(lastResult.delta)}.{" "}
          {lastResult.isCorrect
            ? "Strong evidence."
            : "Recover next round by explaining the cause and effect."}
        </Callout>
      ) : null}

      {revealed ? (
        <section className="reason-card" aria-label="All answer reasons">
          <div className="inline-actions" style={{ justifyContent: "space-between" }}>
            <h3>All answer reasons</h3>
            <Badge tone="knowledge">Correct answer {question.correctChoiceId}</Badge>
          </div>
          <ul className="reason-list">
            {question.choices.map((choice) => (
              <li
                className={`reason-card${choice.id === question.correctChoiceId ? " is-correct" : ""}${
                  choice.id === selected ? " is-selected" : ""
                }`}
                key={choice.id}
              >
                <p>
                  <strong>{choice.id}.</strong> {choice.explanation}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
