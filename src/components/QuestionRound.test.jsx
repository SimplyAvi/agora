import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { questions, initialPlayerTally } from "../data/lesson.js";
import { QuestionRound } from "./QuestionRound.jsx";

describe("QuestionRound", () => {
  it("reveals correct, incorrect, and misleading explanations after a Student locks an answer", () => {
    const onAnswered = vi.fn();

    render(
      <QuestionRound
        question={questions[0]}
        index={1}
        total={questions.length}
        tally={initialPlayerTally}
        onAnswered={onAnswered}
        onNext={() => {}}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /They signed new laws/i }));
    fireEvent.click(screen.getByRole("button", { name: /Lock in answer/i }));

    expect(onAnswered).toHaveBeenCalledTimes(1);
    expect(screen.getAllByText(/Why A is correct/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Why B is misleading/i).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/All answer reasons/i)).toHaveTextContent(/Why C is wrong/i);
    expect(screen.getByLabelText(/All answer reasons/i)).toHaveTextContent(/Why D is wrong/i);
    expect(screen.getByText(/Recovery scored/i)).toBeInTheDocument();
  });

  it("restores a recorded answer without scoring it again", () => {
    const onAnswered = vi.fn();

    render(
      <QuestionRound
        question={questions[0]}
        index={1}
        total={questions.length}
        tally={initialPlayerTally}
        answer={{
          choiceId: questions[0].correctChoiceId,
          isCorrect: true,
          delta: questions[0].reward.correctDelta,
        }}
        onAnswered={onAnswered}
        onNext={() => {}}
      />,
    );

    expect(screen.getByText(/Already scored/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Lock in answer/i })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: /Lock in answer/i }));

    expect(onAnswered).not.toHaveBeenCalled();
  });

  it("blocks answering while the Game Master has the room paused", () => {
    const onAnswered = vi.fn();

    render(
      <QuestionRound
        question={questions[0]}
        index={1}
        total={questions.length}
        tally={initialPlayerTally}
        paused
        onAnswered={onAnswered}
        onNext={() => {}}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /They signed new laws/i }));
    fireEvent.click(screen.getByRole("button", { name: /Lock in answer/i }));

    expect(onAnswered).not.toHaveBeenCalled();
    expect(screen.getByText(/Round paused/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /They signed new laws/i })).toBeDisabled();
  });
});
