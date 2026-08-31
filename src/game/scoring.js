import { rewardTiers } from "../data/lesson.js";

const TALLY_KEYS = [
  "cash",
  "debt",
  "assetValue",
  "knowledge",
  "collaboration",
  "insight",
  "yearTokens",
];

export function normalizeTally(tally) {
  return TALLY_KEYS.reduce((next, key) => {
    next[key] = Number.isFinite(tally?.[key]) ? tally[key] : 0;
    return next;
  }, {});
}

export function applyDelta(tally, delta = {}) {
  const normalized = normalizeTally(tally);
  const next = { ...normalized };

  TALLY_KEYS.forEach((key) => {
    if (delta[key] == null) {
      return;
    }
    next[key] += delta[key];
  });

  next.cash = Math.max(0, next.cash);
  next.debt = Math.max(0, next.debt);
  next.assetValue = Math.max(0, next.assetValue);
  next.knowledge = Math.max(0, next.knowledge);
  next.collaboration = Math.max(0, next.collaboration);
  next.insight = Math.max(0, next.insight);
  next.yearTokens = Math.max(0, next.yearTokens);

  return next;
}

export const MARKET_REQUIREMENT_MESSAGE =
  "This Team needs enough cash, debt, assets, or insight before that move.";

export function canApplyMarketAction(tally, action) {
  const normalized = normalizeTally(tally);
  const requirements = action.requires ?? {};

  if (requirements.cash != null && normalized.cash < requirements.cash) {
    return false;
  }

  if (requirements.debt != null && normalized.debt < requirements.debt) {
    return false;
  }

  const cashDelta = action.delta?.cash ?? 0;
  if (cashDelta < 0 && normalized.cash + cashDelta < 0) {
    return false;
  }

  const assetDelta = action.delta?.assetValue ?? 0;
  if (assetDelta < 0 && normalized.assetValue + assetDelta < 0) {
    return false;
  }

  const insightDelta = action.delta?.insight ?? 0;
  if (insightDelta < 0 && normalized.insight + insightDelta < 0) {
    return false;
  }

  return true;
}

export function applyMarketAction(tally, action) {
  if (!canApplyMarketAction(tally, action)) {
    return {
      applied: false,
      tally: normalizeTally(tally),
      message: MARKET_REQUIREMENT_MESSAGE,
    };
  }

  return {
    applied: true,
    tally: applyDelta(tally, action.delta),
    message: action.teacherNote ?? "Market choice applied to the Team tally.",
  };
}

export function getChoice(question, choiceId) {
  return question.choices.find((choice) => choice.id === choiceId);
}

export function questionFeedback(question, selectedChoiceId) {
  const selectedChoice = getChoice(question, selectedChoiceId);
  const correctChoice = getChoice(question, question.correctChoiceId);
  const isCorrect = selectedChoiceId === question.correctChoiceId;

  return {
    isCorrect,
    selectedChoice,
    correctChoice,
    selectedExplanation: selectedChoice?.explanation ?? "No answer selected yet.",
    correctExplanation:
      correctChoice?.explanation ?? "No correct-answer explanation is available.",
    allReasons: question.choices.map((choice) => ({
      id: choice.id,
      text: choice.text,
      explanation: choice.explanation,
      isCorrect: choice.id === question.correctChoiceId,
      isSelected: choice.id === selectedChoiceId,
    })),
  };
}

export function answerQuestion(tally, question, selectedChoiceId) {
  const feedback = questionFeedback(question, selectedChoiceId);
  const delta = feedback.isCorrect
    ? question.reward.correctDelta
    : question.reward.recoveryDelta;

  return {
    ...feedback,
    tally: applyDelta(tally, delta),
    delta,
  };
}

export function calculateTeamScore(tally) {
  const normalized = normalizeTally(tally);
  return Math.round(
    normalized.cash +
      normalized.assetValue -
      normalized.debt +
      normalized.knowledge * 8 +
      normalized.collaboration * 6 +
      normalized.insight * 15 +
      normalized.yearTokens * 2,
  );
}

export function getRewardProgress(yearTokens) {
  const current = [...rewardTiers].reverse().find((tier) => yearTokens >= tier.min) ?? {
    id: "starter",
    name: "Starter",
    min: 0,
    max: 249,
    meaning: "Building toward Bronze",
    rewards: ["Participation credit"],
  };

  const next = rewardTiers.find((tier) => yearTokens < tier.min) ?? null;
  const nextTarget = next?.min ?? current.min;
  const previousFloor = current.id === "starter" ? 0 : current.min;
  const span = Math.max(1, nextTarget - previousFloor);
  const progress = next
    ? Math.max(0, Math.min(100, ((yearTokens - previousFloor) / span) * 100))
    : 100;

  return {
    current,
    next,
    nextTarget,
    progress,
  };
}

export function formatSignedDelta(delta = {}) {
  return Object.entries(delta)
    .filter(([, value]) => value !== 0)
    .map(([key, value]) => {
      const label = {
        cash: "cash",
        debt: "debt",
        assetValue: "assets",
        knowledge: "knowledge",
        collaboration: "collaboration",
        insight: "insight",
        yearTokens: "year tokens",
      }[key];
      const sign = value > 0 ? "+" : "-";
      const currency = key === "cash" || key === "debt" || key === "assetValue" ? "$" : "";
      return `${sign}${currency}${Math.abs(value).toLocaleString("en-US")} ${label}`;
    })
    .join(", ");
}
