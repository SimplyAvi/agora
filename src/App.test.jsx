import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import App from "./App.jsx";
import { questions, rewardTiers } from "./data/lesson.js";

function joinStudentPlay() {
  fireEvent.click(screen.getByRole("tab", { name: /Student play/i }));
  fireEvent.click(screen.getByRole("button", { name: /Join Team/i }));
}

function answerCorrectly(index) {
  const question = questions[index];
  const correct = question.choices.find((choice) => choice.id === question.correctChoiceId);

  fireEvent.click(screen.getByText(correct.text).closest("button"));
  fireEvent.click(screen.getByRole("button", { name: /Lock in answer/i }));
}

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

  it("reopens the current question when the Team resets", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("tab", { name: /Student play/i }));
    fireEvent.click(screen.getByRole("button", { name: /Join Team/i }));

    fireEvent.click(screen.getByRole("button", { name: /They signed new laws/i }));
    fireEvent.click(screen.getByRole("button", { name: /Lock in answer/i }));

    expect(screen.getByRole("button", { name: /Lock in answer/i })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: /Reset Team/i }));

    const round = screen.getByTestId("question-round");
    expect(round).not.toHaveTextContent(/Tally update/i);
    expect(round).not.toHaveTextContent(/Already scored/i);

    fireEvent.click(screen.getByRole("button", { name: /They signed new laws/i }));

    expect(screen.getByRole("button", { name: /Lock in answer/i })).toBeEnabled();
  });

  it("allows one market move per scene and reopens the market on the next scene", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("tab", { name: /Student play/i }));
    fireEvent.click(screen.getByRole("button", { name: /Join Team/i }));

    const scoutCard = screen.getByText("Scout the roads").closest(".choice-card");
    fireEvent.click(within(scoutCard).getByRole("button"));

    expect(screen.getByText("234 year tokens")).toBeInTheDocument();
    expect(within(scoutCard).getByRole("button")).toHaveTextContent(/Locked this scene/i);
    expect(within(scoutCard).getByRole("button")).toBeDisabled();

    const shareCard = screen.getByText("Share a source clue").closest(".choice-card");
    expect(within(shareCard).getByRole("button")).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: /Next scene/i }));

    const reopened = screen.getByText("Share a source clue").closest(".choice-card");
    expect(within(reopened).getByRole("button")).toBeEnabled();
    expect(screen.getByText("234 year tokens")).toBeInTheDocument();
  });

  it("stops Students from advancing the round while the room is paused", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /Pause/i }));
    fireEvent.click(screen.getByRole("tab", { name: /Student play/i }));
    fireEvent.click(screen.getByRole("button", { name: /Join Team/i }));

    expect(screen.getByRole("button", { name: /Next question/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /Next scene/i })).toBeDisabled();
  });

  it("shows reward tiers against the Team's live year-token total", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("tab", { name: /Rewards/i }));

    expect(screen.getByText("230 / 250")).toBeInTheDocument();
    expect(screen.getByText("230 / 2,000")).toBeInTheDocument();
  });

  it("counts each play of the teaching moment instead of unplaying it", () => {
    render(<App />);
    joinStudentPlay();

    fireEvent.click(screen.getByRole("button", { name: /Play teaching moment/i }));

    expect(screen.getByText(/Narration played 1 time in this scene/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Replay moment/i }));

    expect(screen.getByText(/Narration played 2 times in this scene/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Play teaching moment/i }),
    ).not.toBeInTheDocument();
  });

  it("shares the played teaching moment between the Teacher stage and Student play", () => {
    render(<App />);
    joinStudentPlay();

    fireEvent.click(screen.getByRole("tab", { name: /Teacher console/i }));
    fireEvent.click(screen.getByRole("button", { name: /Play teaching moment/i }));
    fireEvent.click(screen.getByRole("button", { name: /Project Student view/i }));

    expect(screen.getByLabelText(/Student team play screen/i)).toBeInTheDocument();
    expect(screen.getByText(/Narration played 1 time in this scene/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Replay moment/i })).toBeInTheDocument();
  });

  it("keeps the Team joined when the demo switches views", () => {
    render(<App />);
    joinStudentPlay();

    fireEvent.click(screen.getByRole("tab", { name: /Principal overview/i }));
    fireEvent.click(screen.getByRole("tab", { name: /Student play/i }));

    expect(screen.getByLabelText(/Student team play screen/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /Join the classroom session/i }),
    ).not.toBeInTheDocument();
  });

  it("starts each scene with its teaching moment unplayed", () => {
    render(<App />);
    joinStudentPlay();

    fireEvent.click(screen.getByRole("button", { name: /Play teaching moment/i }));

    expect(screen.getByRole("button", { name: /Replay moment/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Next scene/i }));

    expect(screen.getByRole("button", { name: /Play teaching moment/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Replay moment/i })).not.toBeInTheDocument();
  });

  it("keeps reward tier progress within each tier's own target", () => {
    render(<App />);
    joinStudentPlay();

    answerCorrectly(0);
    fireEvent.click(screen.getByRole("button", { name: /Next question/i }));
    answerCorrectly(1);

    fireEvent.click(screen.getByRole("tab", { name: /Rewards/i }));

    const bronze = rewardTiers[0];
    expect(screen.getByText(`${bronze.min} / ${bronze.min}`)).toBeInTheDocument();

    screen.getAllByRole("progressbar").forEach((bar) => {
      expect(Number(bar.getAttribute("aria-valuenow"))).toBeLessThanOrEqual(
        Number(bar.getAttribute("aria-valuemax")),
      );
    });
  });

  it("explains why an unaffordable market choice is locked", () => {
    render(<App />);
    joinStudentPlay();

    const repayCard = screen.getByText("Repay debt").closest(".choice-card");

    expect(within(repayCard).getByRole("button")).toBeDisabled();
    expect(repayCard).toHaveTextContent(/needs enough cash, debt, assets, or insight/i);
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

describe("view switcher accessibility", () => {
  it("names the rendered view panel after the selected tab", () => {
    render(<App />);

    expect(screen.getByRole("tabpanel", { name: /Teacher console/i })).toContainElement(
      screen.getByRole("region", { name: /^Teacher console$/i }),
    );

    fireEvent.click(screen.getByRole("tab", { name: /Rewards/i }));

    expect(screen.getByRole("tabpanel", { name: /Rewards/i })).toContainElement(
      screen.getByRole("region", { name: /Reward tiers/i }),
    );
  });

  it("keeps a single tab stop and moves selection with the arrow keys", () => {
    render(<App />);

    const teacherTab = screen.getByRole("tab", { name: /Teacher console/i });
    const studentTab = screen.getByRole("tab", { name: /Student play/i });

    expect(teacherTab).toHaveAttribute("tabindex", "0");
    expect(studentTab).toHaveAttribute("tabindex", "-1");

    teacherTab.focus();
    fireEvent.keyDown(teacherTab, { key: "ArrowRight" });

    expect(studentTab).toHaveFocus();
    expect(studentTab).toHaveAttribute("aria-selected", "true");
    expect(teacherTab).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("tabpanel", { name: /Student play/i })).toBeInTheDocument();

    fireEvent.keyDown(studentTab, { key: "ArrowLeft" });

    expect(teacherTab).toHaveFocus();
    expect(teacherTab).toHaveAttribute("aria-selected", "true");
  });

  it("wraps arrow navigation and supports Home and End", () => {
    render(<App />);

    const teacherTab = screen.getByRole("tab", { name: /Teacher console/i });
    const techTab = screen.getByRole("tab", { name: /Tech notes/i });

    teacherTab.focus();
    fireEvent.keyDown(teacherTab, { key: "ArrowLeft" });

    expect(techTab).toHaveFocus();
    expect(screen.getByRole("tabpanel", { name: /Tech notes/i })).toBeInTheDocument();

    fireEvent.keyDown(techTab, { key: "Home" });

    expect(teacherTab).toHaveFocus();
    expect(screen.getByRole("tabpanel", { name: /Teacher console/i })).toBeInTheDocument();

    fireEvent.keyDown(teacherTab, { key: "End" });

    expect(techTab).toHaveFocus();
  });

  it("exposes the simulated QR code as a labelled image on the Student join card", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("tab", { name: /Student play/i }));

    const qr = screen.getByRole("img", { name: /Static QR code mock/i });

    expect(qr).toBeInTheDocument();
    expect(qr).toHaveAccessibleName("Static QR code mock");
  });
});
