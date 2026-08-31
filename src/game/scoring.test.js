import { describe, expect, it } from "vitest";

import { initialPlayerTally, marketActions, questions } from "../data/lesson.js";
import {
  answerQuestion,
  applyMarketAction,
  calculateTeamScore,
  canApplyMarketAction,
  formatSignedDelta,
  getRewardProgress,
  questionFeedback,
} from "./scoring.js";

describe("Agora lesson data", () => {
  it("includes one full 10 to 12 question slot with explanations for every choice", () => {
    expect(questions).toHaveLength(12);

    questions.forEach((question) => {
      expect(question.choices).toHaveLength(4);
      expect(question.choices.some((choice) => choice.id === question.correctChoiceId)).toBe(
        true,
      );
      question.choices.forEach((choice) => {
        expect(choice.explanation).toMatch(new RegExp(`Why ${choice.id} is`));
      });
    });
  });
});

describe("market tally mechanics", () => {
  it("applies fictional currency, asset, debt, and reward deltas", () => {
    const buyPrinters = marketActions.find((action) => action.id === "buy-printers");
    const result = applyMarketAction(initialPlayerTally, buyPrinters);

    expect(result.applied).toBe(true);
    expect(result.tally.cash).toBe(initialPlayerTally.cash - 120);
    expect(result.tally.assetValue).toBe(initialPlayerTally.assetValue + 170);
    expect(result.tally.yearTokens).toBe(initialPlayerTally.yearTokens + 5);
  });

  it("blocks repayment when the Team does not have debt to repay", () => {
    const repayDebt = marketActions.find((action) => action.id === "repay-debt");

    expect(canApplyMarketAction(initialPlayerTally, repayDebt)).toBe(false);
    const result = applyMarketAction(initialPlayerTally, repayDebt);
    expect(result.applied).toBe(false);
    expect(result.tally.debt).toBe(0);
  });

  it("subtracts debt but rewards learning and collaboration in team score", () => {
    const lowDebtScore = calculateTeamScore({
      cash: 400,
      debt: 0,
      assetValue: 100,
      knowledge: 20,
      collaboration: 10,
      insight: 1,
      yearTokens: 250,
    });
    const highDebtScore = calculateTeamScore({
      cash: 400,
      debt: 200,
      assetValue: 100,
      knowledge: 20,
      collaboration: 10,
      insight: 1,
      yearTokens: 250,
    });

    expect(highDebtScore).toBe(lowDebtScore - 200);
  });
});

describe("question feedback and scoring", () => {
  it("returns the correct explanation and all wrong-answer explanations", () => {
    const feedback = questionFeedback(questions[0], "B");

    expect(feedback.isCorrect).toBe(false);
    expect(feedback.correctChoice.id).toBe("A");
    expect(feedback.correctExplanation).toContain("Why A is correct");
    expect(feedback.selectedExplanation).toContain("Why B is misleading");
    expect(feedback.allReasons).toHaveLength(4);
  });

  it("adds full rewards for correct answers", () => {
    const result = answerQuestion(
      initialPlayerTally,
      questions[0],
      questions[0].correctChoiceId,
    );

    expect(result.isCorrect).toBe(true);
    expect(result.delta).toEqual(questions[0].reward.correctDelta);
    expect(result.tally.knowledge).toBe(initialPlayerTally.knowledge + 12);
    expect(result.tally.yearTokens).toBe(initialPlayerTally.yearTokens + 18);
  });

  it("adds recovery rewards for incorrect answers without removing the Team from play", () => {
    const result = answerQuestion(initialPlayerTally, questions[0], "B");

    expect(result.isCorrect).toBe(false);
    expect(result.delta).toEqual(questions[0].reward.recoveryDelta);
    expect(result.tally.knowledge).toBe(initialPlayerTally.knowledge + 3);
    expect(result.tally.yearTokens).toBe(initialPlayerTally.yearTokens + 4);
  });
});

describe("reward tier progress", () => {
  it("identifies Bronze and the next Silver target", () => {
    const progress = getRewardProgress(260);

    expect(progress.current.name).toBe("Bronze");
    expect(progress.next.name).toBe("Silver");
    expect(progress.nextTarget).toBe(500);
    expect(progress.progress).toBeGreaterThan(0);
  });
});

describe("signed delta formatting", () => {
  it("keeps the currency symbol after the sign for negative money values", () => {
    expect(formatSignedDelta({ cash: -1200, assetValue: 170, yearTokens: 5 })).toBe(
      "-$1,200 cash, +$170 assets, +5 year tokens",
    );
  });

  it("signs non-money values and drops zero entries", () => {
    expect(formatSignedDelta({ knowledge: -3, collaboration: 0, insight: 2 })).toBe(
      "-3 knowledge, +2 insight",
    );
  });
});
