export const JOIN_CODE = "RIDE42";

const DEFAULT_ACCESS_URL = "agora.school/join";

function resolveAccessUrl() {
  const configured = import.meta.env?.VITE_AGORA_PUBLIC_BASE_URL;

  if (typeof configured !== "string" || configured.trim() === "") {
    return DEFAULT_ACCESS_URL;
  }

  return `${configured
    .trim()
    .replace(/\/+$/, "")
    .replace(/^https?:\/\//, "")}/join`;
}

export const accessUrl = resolveAccessUrl();

export const scenario = {
  id: "american-revolution-warning-ride",
  title: "American Revolution warning ride",
  subtitle: "A Paul Revere-style market and evidence lesson",
  gradeBand: "Grades 5 to 8, adaptable for upper elementary through high school",
  subject: "U.S. history",
  length: "45 minute class period",
  accessUrl,
  learningObjectives: [
    "Explain how communication networks shaped colonial resistance in 1775.",
    "Compare how different groups might respond to the same urgent news.",
    "Use source clues to separate fact, interpretation, simplification, and gameplay.",
    "Connect market choices back to historical cause and effect during debrief.",
  ],
  teacherNotes: [
    "Fact: British troops marched toward Lexington and Concord in April 1775.",
    "Sourced interpretation: Many riders, watchers, families, printers, and local leaders carried warnings.",
    "Teaching simplification: The famous single-rider story is useful for entry, but incomplete.",
    "What-if gameplay: Team markets are fictional class currency and do not represent real wealth.",
    "Fictionalized dialogue: The narration is written for immersion and needs teacher review before live use.",
  ],
};

export const scenes = [
  {
    id: "briefing",
    eyebrow: "Teaching moment",
    title: "Quiet roads, tense towns",
    mediaType: "Slide plus narration",
    soundCue: "Low wind, distant horse hooves, one bell",
    story:
      "Boston is tense. Messengers watch roads and river crossings because news can change what every town does next.",
    teacherCue:
      "Ask students what information would be most valuable before anyone in the next town hears the warning.",
    marketShift:
      "Printers and local scouts gain attention before the first question slot opens.",
  },
  {
    id: "lanterns",
    eyebrow: "Evidence cue",
    title: "Signals across the river",
    mediaType: "Projected story card",
    soundCue: "Two quick bells, water, footsteps",
    story:
      "A signal gives watchers a clue about the route British troops may take. The message still needs people to carry it.",
    teacherCue:
      "Label the signal as a source clue, not proof that one person warned everyone alone.",
    marketShift: "Printer shares rise by $35 because towns want copied notices.",
  },
  {
    id: "riders",
    eyebrow: "Action event",
    title: "Riders spread the alarm",
    mediaType: "Audio beat",
    soundCue: "Hooves faster, doors opening, urgent voices",
    story:
      "Riders, watchers, and local committees spread the alarm through a network. Teams decide whether to invest, borrow, or save.",
    teacherCue: "Have each Team explain one risk before locking the next choice.",
    marketShift: "Militia supplies rise by $40 and risky trade contracts become unstable.",
  },
  {
    id: "lexington",
    eyebrow: "Conflict arrives",
    title: "Lexington and Concord",
    mediaType: "Slide and debrief prompt",
    soundCue: "Drum tap, then silence",
    story:
      "News becomes action. Students compare fast decisions with careful evidence and prepare for a debrief on whose stories are missing.",
    teacherCue:
      "Pause for a respectful note that ordinary people, women, enslaved people, and Indigenous communities were affected too.",
    marketShift: "Knowledge points matter more than cash in the final score.",
  },
];

export const initialPlayerTally = {
  cash: 1000,
  debt: 0,
  assetValue: 350,
  knowledge: 0,
  collaboration: 12,
  insight: 1,
  yearTokens: 230,
};

export const teams = [
  {
    id: "lexington-lanterns",
    name: "Lexington Lanterns",
    color: "var(--indigo-500)",
    members: 4,
    tally: initialPlayerTally,
    status: { label: "Live", tone: "live", dot: true },
  },
  {
    id: "concord-couriers",
    name: "Concord Couriers",
    color: "var(--verdigris-600)",
    members: 5,
    tally: {
      cash: 890,
      debt: 120,
      assetValue: 520,
      knowledge: 32,
      collaboration: 20,
      insight: 2,
      yearTokens: 260,
    },
    status: { label: "Discussing", tone: "collab", dot: true },
  },
  {
    id: "boston-printers",
    name: "Boston Printers",
    color: "var(--brass-600)",
    members: 4,
    tally: {
      cash: 720,
      debt: 260,
      assetValue: 690,
      knowledge: 45,
      collaboration: 17,
      insight: 3,
      yearTokens: 284,
    },
    status: { label: "Ready", tone: "success" },
  },
  {
    id: "town-merchants",
    name: "Town Merchants",
    color: "var(--terracotta-600)",
    members: 3,
    tally: {
      cash: 1180,
      debt: 0,
      assetValue: 260,
      knowledge: 18,
      collaboration: 11,
      insight: 1,
      yearTokens: 248,
    },
    status: { label: "Needs cue", tone: "warning" },
  },
];

export const marketActions = [
  {
    id: "buy-printers",
    label: "Buy printer shares",
    category: "Asset",
    description: "Spend fictional class currency on print shops that can copy urgent warnings.",
    delta: { cash: -120, assetValue: 170, yearTokens: 5 },
    teacherNote: "High cause-and-effect fit after a communication event.",
  },
  {
    id: "buy-supplies",
    label: "Buy supply notes",
    category: "Asset",
    description: "Invest in food, powder, and wagon notes that local militias may need.",
    delta: { cash: -90, assetValue: 125, collaboration: 4, yearTokens: 4 },
    teacherNote: "Good for discussing preparation, scarcity, and risk.",
  },
  {
    id: "hold-trade-contract",
    label: "Hold risky trade contract",
    category: "Risk",
    description: "Keep trade exposure while the troop movement creates uncertainty.",
    delta: { cash: -150, assetValue: 110, insight: -1, yearTokens: 3 },
    teacherNote: "Useful contrast for merchants who fear disrupted trade.",
  },
  {
    id: "sell-trade-contract",
    label: "Sell risky trade contract",
    category: "Recovery",
    description: "Take cash now by selling trade exposure before the news spreads further.",
    delta: { cash: 140, assetValue: -110, insight: 1, yearTokens: 3 },
    teacherNote: "Shows that reducing risk can be a smart choice, not just a cautious one.",
  },
  {
    id: "borrow-bank",
    label: "Borrow from bank",
    category: "Debt",
    description: "Receive cash now, but owe more when the debrief tally closes.",
    delta: { cash: 250, debt: 275 },
    teacherNote: "Makes debt visible without real money or shame.",
  },
  {
    id: "repay-debt",
    label: "Repay debt",
    category: "Debt",
    description: "Use cash to reduce what your Team owes before the final score.",
    delta: { cash: -100, debt: -100, yearTokens: 6 },
    requires: { cash: 100, debt: 100 },
    teacherNote: "Rewards recovery and planning after a risky round.",
  },
  {
    id: "scout-roads",
    label: "Scout the roads",
    category: "Knowledge",
    description: "Spend the round collecting route clues instead of buying an asset.",
    delta: { knowledge: 5, collaboration: 3, insight: 1, yearTokens: 4 },
    teacherNote: "A lower-money path that still helps the final score.",
  },
  {
    id: "share-source",
    label: "Share a source clue",
    category: "Collaboration",
    description:
      "Spend a little cash to help another Team check a claim and earn discussion credit.",
    delta: { cash: -20, knowledge: 8, collaboration: 6, insight: 1, yearTokens: 7 },
    teacherNote: "Models healthy competition with peer support.",
  },
];

export const questions = [
  {
    id: "network-warning",
    prompt: "Why did warning riders matter in April 1775?",
    correctChoiceId: "A",
    hint: "Think about speed, distance, and preparation.",
    reward: {
      correctDelta: { cash: 45, knowledge: 12, yearTokens: 18 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "They helped towns receive urgent news quickly enough to prepare.",
        explanation:
          "Why A is correct: warning networks moved information faster than waiting for official notices, which helped local militias and families prepare.",
      },
      {
        id: "B",
        text: "They signed new laws that ended the tax disputes immediately.",
        explanation:
          "Why B is misleading: taxes were a major issue, but a warning ride did not create a new law or settle the dispute.",
      },
      {
        id: "C",
        text: "They defeated British troops by themselves before anyone else arrived.",
        explanation:
          "Why C is wrong: riders carried information. Armed conflict involved many people and events, not one messenger winning alone.",
      },
      {
        id: "D",
        text: "They made printed newspapers unnecessary for the colonies.",
        explanation:
          "Why D is wrong: riders and printers helped each other. Oral warnings could start action, while print could spread details further.",
      },
    ],
  },
  {
    id: "not-one-hero",
    prompt: "Which statement best corrects the simple one-hero version of the ride?",
    correctChoiceId: "C",
    hint: "The famous poem is memorable, but history is a network story.",
    reward: {
      correctDelta: { cash: 40, knowledge: 12, insight: 1, yearTokens: 18 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "Only Paul Revere carried every warning to every town.",
        explanation:
          "Why A is misleading: Paul Revere was important, but he was part of a larger warning network with other riders and local contacts.",
      },
      {
        id: "B",
        text: "No one needed to ride because everyone had the same information already.",
        explanation:
          "Why B is wrong: the point of the warning network was that information was uneven and had to travel quickly.",
      },
      {
        id: "C",
        text: "Several riders, watchers, families, and committees helped the warning spread.",
        explanation:
          "Why C is correct: the warning worked through many people, including riders and local networks that passed information onward.",
      },
      {
        id: "D",
        text: "British officers sent riders to help colonial militias organize.",
        explanation:
          "Why D is wrong: British officers were moving troops, while colonial networks spread alarms about that movement.",
      },
    ],
  },
  {
    id: "printer-value",
    prompt: "Why might colonial printers become more valuable after a warning spreads?",
    correctChoiceId: "A",
    hint: "Markets in this demo reward useful information.",
    reward: {
      correctDelta: { cash: 60, assetValue: 25, knowledge: 10, yearTokens: 18 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "They could copy and spread urgent information beyond people who heard the rider.",
        explanation:
          "Why A is correct: printers helped messages travel farther and last longer than a spoken warning alone.",
      },
      {
        id: "B",
        text: "They immediately lowered taxes for every colonist.",
        explanation:
          "Why B is misleading: tax conflict mattered, but a printer did not directly change tax policy after one event.",
      },
      {
        id: "C",
        text: "They physically stopped troops from marching.",
        explanation:
          "Why C is wrong: printing can inform and organize people, but it does not physically block soldiers.",
      },
      {
        id: "D",
        text: "They made farming unnecessary during the crisis.",
        explanation:
          "Why D is wrong: farms still mattered. The event changed communication and preparation, not the need for food.",
      },
    ],
  },
  {
    id: "geography",
    prompt: "How did geography shape the spread of warning information?",
    correctChoiceId: "B",
    hint: "Routes, rivers, and town distance affect speed.",
    reward: {
      correctDelta: { cash: 35, knowledge: 12, insight: 1, yearTokens: 16 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "Geography did not matter because all towns were side by side.",
        explanation:
          "Why A is wrong: towns were separated by roads, rivers, and distance, so routes affected how fast news moved.",
      },
      {
        id: "B",
        text: "Roads, river crossings, and town locations affected who heard the alarm first.",
        explanation:
          "Why B is correct: physical routes shaped the order and speed of communication.",
      },
      {
        id: "C",
        text: "Only ocean routes mattered, not land routes.",
        explanation:
          "Why C is misleading: water routes could matter, but roads and local paths were also essential.",
      },
      {
        id: "D",
        text: "The warning moved instantly because maps were perfect.",
        explanation:
          "Why D is wrong: maps did not make communication instant. People still had to carry and verify information.",
      },
    ],
  },
  {
    id: "merchant-farmer",
    prompt: "Why might merchants and farmers react differently to the same warning?",
    correctChoiceId: "D",
    hint: "Different lives create different risks.",
    reward: {
      correctDelta: { cash: 45, knowledge: 10, collaboration: 3, yearTokens: 16 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "They all owned the same goods and faced the same risks.",
        explanation:
          "Why A is wrong: merchants, farmers, artisans, and laborers had different resources and worries.",
      },
      {
        id: "B",
        text: "Only merchants cared about politics, while farmers never did.",
        explanation:
          "Why B is misleading: politics affected many groups, but their daily risks and choices could differ.",
      },
      {
        id: "C",
        text: "Farmers could ignore road news because farms never depended on roads.",
        explanation:
          "Why C is wrong: farms used roads for travel, markets, supplies, and communication.",
      },
      {
        id: "D",
        text: "Their property, work, location, and family responsibilities shaped different choices.",
        explanation:
          "Why D is correct: people respond through their own risks, responsibilities, and access to information.",
      },
    ],
  },
  {
    id: "source-trust",
    prompt: "Which source would best help a historian check whether troops were moving?",
    correctChoiceId: "B",
    hint: "Look for close-in-time evidence and compare sources.",
    reward: {
      correctDelta: { cash: 40, knowledge: 14, insight: 1, yearTokens: 18 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "A later poem by itself, with no other evidence.",
        explanation:
          "Why A is misleading: poems can shape memory, but historians need more than one later literary source to check a claim.",
      },
      {
        id: "B",
        text: "Several close-in-time accounts, orders, maps, and local records compared together.",
        explanation:
          "Why B is correct: historians strengthen claims by comparing multiple sources made near the event.",
      },
      {
        id: "C",
        text: "A rumor from a person who says they heard it from a stranger.",
        explanation:
          "Why C is wrong: rumors may be clues, but they are weak evidence unless checked against stronger sources.",
      },
      {
        id: "D",
        text: "The highest market price in the game.",
        explanation:
          "Why D is wrong: the market in this MVP is fictional gameplay. It can prompt thinking, but it is not historical evidence.",
      },
    ],
  },
  {
    id: "lantern-signal",
    prompt:
      "What did the Old North Church lantern signal help communicate in the famous account?",
    correctChoiceId: "A",
    hint: "The signal was about a route clue.",
    reward: {
      correctDelta: { cash: 35, knowledge: 10, yearTokens: 15 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "A clue about whether troops were expected to move by land or by water.",
        explanation:
          "Why A is correct: the signal warned watchers about the likely route, helping them decide how to carry the alarm.",
      },
      {
        id: "B",
        text: "A final peace agreement between Britain and the colonies.",
        explanation:
          "Why B is wrong: the lanterns were a warning signal, not a treaty or peace agreement.",
      },
      {
        id: "C",
        text: "A command that all colonists had to buy printer shares.",
        explanation:
          "Why C is wrong: the printer shares are fictional class market choices, not historical commands.",
      },
      {
        id: "D",
        text: "A secret message that only one person could understand.",
        explanation:
          "Why D is misleading: signals worked because watchers knew how to interpret them and pass the information along.",
      },
    ],
  },
  {
    id: "borrowing-risk",
    prompt: "Why is borrowing from the class bank risky in this lesson market?",
    correctChoiceId: "C",
    hint: "Debt stays visible after the excitement of buying.",
    reward: {
      correctDelta: { cash: 30, knowledge: 10, yearTokens: 15 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "Debt disappears automatically if a Team feels surprised.",
        explanation:
          "Why A is wrong: debt remains part of the tally so Teams practice recovery and planning.",
      },
      {
        id: "B",
        text: "Borrowing always makes a Team lose no matter what they learn.",
        explanation:
          "Why B is misleading: borrowing can help if the Team uses it thoughtfully, but it adds risk.",
      },
      {
        id: "C",
        text: "The Team owes the debt even if an asset loses value later.",
        explanation:
          "Why C is correct: borrowing gives cash now, but repayment still matters if the market turns against the Team.",
      },
      {
        id: "D",
        text: "Borrowing removes all knowledge points.",
        explanation:
          "Why D is wrong: knowledge points are separate so students can recover through learning.",
      },
    ],
  },
  {
    id: "untold-stories",
    prompt: "Who should a careful debrief include beyond the most famous rider?",
    correctChoiceId: "D",
    hint: "Agora should not repeat only the textbook headline.",
    reward: {
      correctDelta: { cash: 25, knowledge: 14, collaboration: 5, yearTokens: 18 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "Only wealthy leaders, because ordinary people did not matter.",
        explanation:
          "Why A is wrong: ordinary people shaped and experienced events, even when textbooks summarize them quickly.",
      },
      {
        id: "B",
        text: "Only the side that won the later war.",
        explanation:
          "Why B is misleading: historical understanding improves when students consider multiple perspectives.",
      },
      {
        id: "C",
        text: "No one else, because adding perspectives makes the story less accurate.",
        explanation:
          "Why C is wrong: adding carefully sourced perspectives can make the account more accurate, not less.",
      },
      {
        id: "D",
        text: "Women, children, enslaved people, Indigenous communities, workers, dissenters, and local families.",
        explanation:
          "Why D is correct: a fuller debrief includes people affected by events who are often left out of a simple hero story.",
      },
    ],
  },
  {
    id: "cause-effect",
    prompt: "Which Team explanation best connects cause and effect?",
    correctChoiceId: "A",
    hint: "Name the event, then name the consequence.",
    reward: {
      correctDelta: { cash: 45, knowledge: 12, insight: 1, yearTokens: 17 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "Because warnings spread, demand for copied notices and local information rose.",
        explanation:
          "Why A is correct: it links the warning event to a likely communication need and market effect.",
      },
      {
        id: "B",
        text: "Printers rose because the app said so, and history does not matter.",
        explanation:
          "Why B is wrong: the market should be tied to a historical reason, not treated as random app magic.",
      },
      {
        id: "C",
        text: "All prices rise whenever a bell rings.",
        explanation:
          "Why C is misleading: a sound cue is part of the story, but the cause is the information and risk behind it.",
      },
      {
        id: "D",
        text: "Debt is always better than knowledge points.",
        explanation:
          "Why D is wrong: Agora rewards learning, recovery, and reasoning, not just financial risk.",
      },
    ],
  },
  {
    id: "healthy-gameplay",
    prompt: "Which mechanic keeps the game education-first instead of pure risk taking?",
    correctChoiceId: "C",
    hint: "Students need more than one fair path to progress.",
    reward: {
      correctDelta: { cash: 35, knowledge: 12, collaboration: 4, yearTokens: 16 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "Only the richest Team earns anything at the end.",
        explanation:
          "Why A is wrong: winner-take-all scoring would reduce learning and can shame students who took a risk.",
      },
      {
        id: "B",
        text: "Wrong answers remove a student from the game.",
        explanation:
          "Why B is wrong: mistakes should lead to feedback and recovery, not exclusion.",
      },
      {
        id: "C",
        text: "Knowledge points, collaboration, insight tokens, and recovery rewards all count.",
        explanation:
          "Why C is correct: multiple paths help students participate and learn even when a market choice goes badly.",
      },
      {
        id: "D",
        text: "Debt is hidden so students never discuss it.",
        explanation:
          "Why D is misleading: debt should be visible and safe to discuss so Teams can plan recovery.",
      },
    ],
  },
  {
    id: "final-debrief",
    prompt: "What should the final debrief connect?",
    correctChoiceId: "B",
    hint: "The click-through ends with evidence and reflection.",
    reward: {
      correctDelta: { cash: 40, knowledge: 14, collaboration: 4, yearTokens: 20 },
      recoveryDelta: { knowledge: 3, yearTokens: 4 },
    },
    choices: [
      {
        id: "A",
        text: "Only which Team had the most fictional class currency.",
        explanation:
          "Why A is misleading: money creates excitement, but the debrief must also check learning and reasoning.",
      },
      {
        id: "B",
        text: "Student choices, emotions, evidence, communication networks, and missing perspectives.",
        explanation:
          "Why B is correct: the game should end by turning excitement into historical understanding.",
      },
      {
        id: "C",
        text: "A rule that every historical event works like a stock market.",
        explanation:
          "Why C is wrong: this is one learning metaphor. It should not replace careful historical study.",
      },
      {
        id: "D",
        text: "A list of answers with no explanation for incorrect choices.",
        explanation:
          "Why D is wrong: Agora requires reasons for correct, incorrect, and misleading answers.",
      },
    ],
  },
];

export const rewardTiers = [
  {
    id: "bronze",
    name: "Bronze",
    min: 250,
    max: 499,
    meaning: "Consistent participation",
    rewards: ["Stickers", "classroom coupon", "pencil pack"],
  },
  {
    id: "silver",
    name: "Silver",
    min: 500,
    max: 899,
    meaning: "Strong engagement and learning",
    rewards: ["Card pack", "fidget toy", "book fair credit"],
  },
  {
    id: "gold",
    name: "Gold",
    min: 900,
    max: 1399,
    meaning: "Excellent performance across games",
    rewards: ["School merch", "larger plush", "lunch with teacher"],
  },
  {
    id: "platinum",
    name: "Platinum",
    min: 1400,
    max: 1999,
    meaning: "High mastery or major improvement",
    rewards: ["Field day pass", "museum ticket help", "prize basket"],
  },
  {
    id: "legendary",
    name: "Legendary",
    min: 2000,
    max: Number.POSITIVE_INFINITY,
    meaning: "Top yearly achievement or team milestone",
    rewards: ["Trip contribution", "assembly recognition", "major experience reward"],
  },
];

export const gradeRewardExamples = [
  {
    band: "K to 2",
    examples: ["Stickers", "plush animals", "helper badge", "treasure box items"],
  },
  {
    band: "3 to 5",
    examples: ["Card packs", "small plush", "slime", "fidgets", "extra recess"],
  },
  {
    band: "6 to 8",
    examples: ["Sports cards", "school store credit", "choice seating", "music pass"],
  },
  {
    band: "9 to 12",
    examples: ["Food vouchers where allowed", "event tickets", "school merch", "trip credit"],
  },
];

export const gradeClassOutline = [
  { grade: "K", examples: "Community helpers, seasons, story sequencing, counting markets" },
  { grade: "1", examples: "Maps and neighborhoods, animal needs, money basics, folktales" },
  { grade: "2", examples: "Local history, habitats, place value shops, character choices" },
  { grade: "3", examples: "State history, ecosystems, multiplication fair, opinion evidence" },
  { grade: "4", examples: "Regions, energy transfer, fractions marketplace, novel trial" },
  {
    grade: "5",
    examples: "American Revolution, Earth systems, decimals budget, source detective",
  },
  { grade: "6", examples: "Ancient civilizations, cells, ratios, myth evidence debate" },
  {
    grade: "7",
    examples: "World geography, human body systems, probability carnival, argument writing",
  },
  {
    grade: "8",
    examples: "U.S. history, forces and motion, linear patterns, civics simulation",
  },
  { grade: "9", examples: "World history, biology, algebra modeling, literary themes" },
  { grade: "10", examples: "U.S. history, chemistry, geometry design, rhetoric analysis" },
  { grade: "11", examples: "Civics, physics, statistics, research source checks" },
  {
    grade: "12",
    examples: "Economics, environmental science, precalculus modeling, senior capstone",
  },
];

export const pilotPlan = [
  {
    phase: "Small test group",
    scope: "6 to 8 students after school or advisory",
    goal: "Check whether join flow, question feedback, and tally language make sense.",
    proof: "One 25 minute run, teacher notes, student exit ticket, local browser demo.",
  },
  {
    phase: "Full classroom",
    scope: "One teacher with 4 to 8 Teams in a single class period",
    goal: "Validate pacing, classroom management, and the debrief link to standards.",
    proof: "45 minute run, exported tally, question accuracy, participation count.",
  },
  {
    phase: "School pilot",
    scope: "2 to 3 teachers, multiple grade bands, one low-cost hosted app",
    goal: "Track adoption, reward budget, equity signals, and repeat lesson creation needs.",
    proof: "Principal dashboard review, sponsor budget note, device access check.",
  },
];

export const principalMetrics = [
  { label: "Classes active", value: "4", detail: "History, civics, science, English" },
  {
    label: "Average participation",
    value: "86%",
    detail: "Students making at least one choice",
  },
  {
    label: "Question accuracy",
    value: "72%",
    detail: "Correct on first reveal across demo runs",
  },
  {
    label: "Reward budget used",
    value: "$48",
    detail: "Fictional placeholder for sponsor planning",
  },
];

export const standardsCoverage = [
  { label: "Source analysis", value: 78 },
  { label: "Cause and effect", value: 84 },
  { label: "Multiple perspectives", value: 66 },
  { label: "Civic communication", value: 91 },
];
