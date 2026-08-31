import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import App from "./App.jsx";
import { questions } from "./data/lesson.js";

describe("Agora MVP app", () => {
  it("renders the main demo surfaces and opens the Student join flow", () => {
    render(<App />);

    expect(screen.getByText("Agora")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Teacher console/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    fireEvent.click(screen.getByRole("tab", { name: /Student play/i }));

    expect(
      screen.getByRole("heading", { name: /Join the classroom session/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Join code/i)).toHaveValue("RIDE42");
  });

  it("lets a keyboard user select a Team row in the tally board", () => {
    render(<App />);

    const couriers = screen.getByRole("button", { name: /Concord Couriers/i });
    couriers.focus();
    fireEvent.keyDown(couriers, { key: "Enter" });

    expect(screen.getByText(/Concord Couriers score/i)).toBeInTheDocument();
  });

  it("locks Student market choices while the Game Master has the room paused", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /Pause/i }));
    fireEvent.click(screen.getByRole("tab", { name: /Student play/i }));
    fireEvent.click(screen.getByRole("button", { name: /Join Team/i }));

    screen.getAllByRole("button", { name: /Lock choice/i }).forEach((button) => {
      expect(button).toBeDisabled();
    });
    expect(screen.getAllByText(/Paused/i).length).toBeGreaterThan(0);
  });

  it("scores a question once even when the Team cycles back to it", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("tab", { name: /Student play/i }));
    fireEvent.click(screen.getByRole("button", { name: /Join Team/i }));

    fireEvent.click(screen.getByRole("button", { name: /They signed new laws/i }));
    fireEvent.click(screen.getByRole("button", { name: /Lock in answer/i }));

    const scoreAfterFirstAnswer = screen.getByText(/Current score is/i).textContent;

    for (let i = 0; i < questions.length; i += 1) {
      fireEvent.click(screen.getByRole("button", { name: /Next question/i }));
    }

    expect(screen.getByTestId("question-round")).toHaveTextContent(/Already scored/i);
    expect(screen.getByRole("button", { name: /Lock in answer/i })).toBeDisabled();
    expect(screen.getByText(/Current score is/i).textContent).toBe(scoreAfterFirstAnswer);
  });
});
