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
});
