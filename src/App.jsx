import { useMemo, useState } from "react";

import { Badge } from "./design-system/components/core/Badge.jsx";
import { Button } from "./design-system/components/core/Button.jsx";
import { Card } from "./design-system/components/core/Card.jsx";
import { Icon } from "./design-system/components/core/Icon.jsx";
import { ProgressBar } from "./design-system/components/core/ProgressBar.jsx";
import { Callout } from "./design-system/components/feedback/Callout.jsx";
import { CurrencyTally } from "./design-system/components/game/CurrencyTally.jsx";
import { JoinCode } from "./design-system/components/game/JoinCode.jsx";
import { RewardTier } from "./design-system/components/game/RewardTier.jsx";
import { TeamRow } from "./design-system/components/game/TeamRow.jsx";
import { Timer } from "./design-system/components/game/Timer.jsx";
import { Tabs } from "./design-system/components/navigation/Tabs.jsx";
import { QuestionRound } from "./components/QuestionRound.jsx";
import {
  JOIN_CODE,
  gradeClassOutline,
  gradeRewardExamples,
  initialPlayerTally,
  marketActions,
  pilotPlan,
  principalMetrics,
  questions,
  rewardTiers,
  scenario,
  scenes,
  standardsCoverage,
  teams,
} from "./data/lesson.js";
import {
  MARKET_REQUIREMENT_MESSAGE,
  applyMarketAction,
  calculateTeamScore,
  canApplyMarketAction,
  formatSignedDelta,
  getRewardProgress,
} from "./game/scoring.js";

const VIEW_TABS = [
  { value: "teacher", label: "Teacher console", icon: "cast" },
  { value: "student", label: "Student play", icon: "users" },
  { value: "principal", label: "Principal overview", icon: "activity" },
  { value: "grades", label: "Grade plan", icon: "book-open" },
  { value: "rewards", label: "Rewards", icon: "trophy" },
  { value: "tech", label: "Tech notes", icon: "settings" },
];

const REWARD_TIER_FLOORS = rewardTiers.map((tier) => tier.min);
const REWARD_TOKEN_CEILING = REWARD_TIER_FLOORS[REWARD_TIER_FLOORS.length - 1];

function clampIndex(index, length) {
  if (index < 0) return length - 1;
  if (index >= length) return 0;
  return index;
}

function formatMoney(value) {
  return `$${value.toLocaleString("en-US")}`;
}

function SurfaceIntro({ onOpenTeacher, onOpenStudent }) {
  return (
    <section className="hero-grid">
      <Card
        eyebrow="MVP demo"
        title="One class period, one Teacher-controlled history scenario"
        actions={
          <Badge tone="live" dot>
            Clickable
          </Badge>
        }
      >
        <p>
          Agora turns a lesson into a live classroom scenario with story, Teams, questions,
          choices, fictional class currency, debt, assets, knowledge points, and reward
          progress. This rough app is a web-first MVP demo, not a finished platform.
        </p>
        <div className="inline-actions">
          <Button onClick={onOpenTeacher} iconLeft="cast">
            Open Game Master controls
          </Button>
          <Button onClick={onOpenStudent} variant="secondary" iconLeft="log-in">
            Try Student join
          </Button>
        </div>
      </Card>
      <Card tone="inverse" eyebrow="Scenario" title={scenario.title}>
        <p>{scenario.subtitle}</p>
        <div className="tag-row">
          <Badge tone="knowledge" icon="graduation-cap">
            {scenario.subject}
          </Badge>
          <Badge tone="collab" icon="users">
            Teams
          </Badge>
          <Badge tone="money" icon="coins">
            Fictional money
          </Badge>
        </div>
      </Card>
    </section>
  );
}

function SceneStage({ scene, activeQuestion, paused = false, plays = 0, onPlay }) {
  const mediaPlayed = plays > 0;

  return (
    <section className="scene-stage">
      <div className="inline-actions" style={{ justifyContent: "space-between" }}>
        <div className="inline-actions">
          <Badge tone="live" dot>
            {scene.eyebrow}
          </Badge>
          {paused ? <Badge tone="warning">Paused by the Game Master</Badge> : null}
        </div>
        <Timer
          seconds={mediaPlayed ? 45 : 90}
          total={90}
          size="md"
          paused={paused || !mediaPlayed}
        />
      </div>
      <div>
        <h2>{scene.title}</h2>
        <p>{scene.story}</p>
      </div>
      <div className="scene-media">
        <span className="media-icon">
          <Icon name={mediaPlayed ? "volume-2" : "play"} size={28} />
        </span>
        <div>
          <h3>{scene.mediaType}</h3>
          <p>{scene.soundCue}</p>
          {mediaPlayed ? (
            <p className="small-copy">
              Narration played {plays} {plays === 1 ? "time" : "times"} in this scene.
            </p>
          ) : null}
          <Button onClick={onPlay} size="sm" iconLeft={mediaPlayed ? "rotate-ccw" : "play"}>
            {mediaPlayed ? "Replay moment" : "Play teaching moment"}
          </Button>
        </div>
      </div>
      <Callout tone="source" title="Teacher framing">
        {scene.teacherCue} Market note: {scene.marketShift}
      </Callout>
      <Callout tone="insight" title="Question slot">
        Next prompt: {activeQuestion.prompt}
      </Callout>
    </section>
  );
}

function TeacherConsole({
  activeSceneIndex,
  setActiveSceneIndex,
  activeQuestionIndex,
  setActiveQuestionIndex,
  activeViewSetter,
  frozen,
  setFrozen,
  paused,
  setPaused,
  playerTally,
  scenePlays,
  onPlayScene,
}) {
  const [selectedTeamId, setSelectedTeamId] = useState(teams[0].id);
  const activeScene = scenes[activeSceneIndex];
  const activeQuestion = questions[activeQuestionIndex];
  const teacherTeams = useMemo(
    () => teams.map((team, index) => (index === 0 ? { ...team, tally: playerTally } : team)),
    [playerTally],
  );
  const selectedTeam =
    teacherTeams.find((team) => team.id === selectedTeamId) ?? teacherTeams[0];
  const selectedScore = calculateTeamScore(selectedTeam.tally);

  function nextScene() {
    setActiveSceneIndex((index) => clampIndex(index + 1, scenes.length));
  }

  function nextQuestion() {
    setActiveQuestionIndex((index) => clampIndex(index + 1, questions.length));
  }

  return (
    <section className="teacher-grid" aria-label="Teacher console">
      <Card eyebrow="Setup" title="Classroom setup">
        <label className="card-stack">
          <span className="small-copy">Scenario picker</span>
          <select
            className="join-input"
            defaultValue={scenario.id}
            aria-label="Scenario picker"
          >
            <option value={scenario.id}>{scenario.title}</option>
          </select>
        </label>
        <JoinCode code={JOIN_CODE} url={scenario.accessUrl} size="lg" />
        <div className="join-panel">
          <div className="qr-mock" role="img" aria-label="Static QR code mock">
            <span className="qr-center" aria-hidden="true">
              A
            </span>
          </div>
          <div>
            <h3>Student access</h3>
            <p className="small-copy">
              Students can scan the projected QR code or type the short join code in any modern
              browser. The MVP simulates access with no backend.
            </p>
          </div>
        </div>
        <Callout tone="info" title="Team setup">
          Four Teams are preloaded for the demo. Use the Student play view to update the
          Lexington Lanterns tally live in this browser.
        </Callout>
      </Card>

      <div className="card-stack">
        <Card
          eyebrow="Game Master controls"
          title="Live room controls"
          actions={
            <Badge tone={paused ? "warning" : "live"} dot={!paused}>
              {paused ? "Paused" : "Running"}
            </Badge>
          }
        >
          <div className="button-row">
            <Button onClick={nextScene} iconLeft="megaphone">
              Launch event
            </Button>
            <Button
              onClick={() => setPaused((value) => !value)}
              variant="secondary"
              iconLeft={paused ? "play" : "pause"}
            >
              {paused ? "Resume" : "Pause"}
            </Button>
            <Button
              onClick={() => setFrozen((value) => !value)}
              variant="secondary"
              iconLeft="snowflake"
            >
              {frozen ? "Unfreeze choices" : "Freeze choices"}
            </Button>
            <Button
              onClick={nextQuestion}
              variant="soft"
              tone="knowledge"
              iconLeft="list-checks"
            >
              Launch question
            </Button>
            <Button
              onClick={() => activeViewSetter("student")}
              variant="secondary"
              iconLeft="cast"
            >
              Project Student view
            </Button>
          </div>
          <SceneStage
            scene={activeScene}
            activeQuestion={activeQuestion}
            paused={paused}
            plays={scenePlays[activeScene.id] ?? 0}
            onPlay={() => onPlayScene(activeScene.id)}
          />
        </Card>

        <Card eyebrow="Question launcher" title="10 to 12 question slot">
          <div className="question-bank-grid">
            {questions.map((question, index) => (
              <button
                className={`timeline-item${index === activeQuestionIndex ? " is-active" : ""}`}
                key={question.id}
                onClick={() => setActiveQuestionIndex(index)}
                type="button"
              >
                <span className="timeline-number">{index + 1}</span>
                <span>
                  <strong>{question.prompt}</strong>
                  <span className="small-copy"> Correct answer {question.correctChoiceId}</span>
                </span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <div className="card-stack">
        <Card eyebrow="Event timeline" title="Story scenes">
          <div className="timeline">
            {scenes.map((scene, index) => (
              <button
                className={`timeline-item${index === activeSceneIndex ? " is-active" : ""}`}
                key={scene.id}
                onClick={() => setActiveSceneIndex(index)}
                type="button"
              >
                <span className="timeline-number">{index + 1}</span>
                <span>
                  <strong>{scene.title}</strong>
                  <span className="small-copy"> {scene.eyebrow}</span>
                </span>
              </button>
            ))}
          </div>
        </Card>

        <Card eyebrow="Tally board" title="Team monitor">
          <div className="metric-grid">
            <CurrencyTally kind="money" value={selectedTeam.tally.cash} size="md" />
            <CurrencyTally kind="debt" value={selectedTeam.tally.debt} size="md" />
            <CurrencyTally kind="assets" value={selectedTeam.tally.assetValue} size="md" />
            <CurrencyTally kind="knowledge" value={selectedTeam.tally.knowledge} size="md" />
          </div>
          <Callout tone="source" title={`${selectedTeam.name} score`}>
            Current team score is <strong>{selectedScore.toLocaleString("en-US")}</strong>.
            Score weighs money, assets, debt, knowledge, collaboration, insight, and year
            tokens.
          </Callout>
          <div className="timeline">
            {teacherTeams.map((team) => (
              <TeamRow
                key={team.id}
                name={team.name}
                members={team.members}
                color={team.color}
                cash={team.tally.cash}
                debt={team.tally.debt}
                knowledge={team.tally.knowledge}
                status={team.status}
                selected={team.id === selectedTeamId}
                onClick={() => setSelectedTeamId(team.id)}
              />
            ))}
          </div>
          <div className="button-row">
            <Button variant="secondary" iconLeft="download">
              Export results
            </Button>
            <Button
              onClick={() => activeViewSetter("tech")}
              variant="ghost"
              iconLeft="settings"
            >
              Hosting notes
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}

function JoinExperience({ joinCodeInput, setJoinCodeInput, onJoin, joinMessage }) {
  return (
    <Card eyebrow="Student access" title="Join the classroom session">
      <div className="join-panel">
        <div className="qr-mock" role="img" aria-label="Static QR code mock">
          <span className="qr-center" aria-hidden="true">
            A
          </span>
        </div>
        <div className="join-form">
          <p>
            Scan the projected QR code or enter the short join code. This MVP uses a static
            browser flow so it works on Chromebook, Android, iPad, iPhone, laptop, or shared
            classroom device.
          </p>
          <input
            className="join-input"
            value={joinCodeInput}
            onChange={(event) => setJoinCodeInput(event.target.value.toUpperCase())}
            aria-label="Join code"
            maxLength={8}
          />
          <div className="inline-actions">
            <Button onClick={onJoin} iconLeft="log-in">
              Join Team
            </Button>
            <Badge tone="neutral">Demo code {JOIN_CODE}</Badge>
          </div>
          {joinMessage ? (
            <Callout tone="warning" title="Join check">
              {joinMessage}
            </Callout>
          ) : null}
        </div>
      </div>
    </Card>
  );
}

function StudentPlay({
  activeSceneIndex,
  setActiveSceneIndex,
  activeQuestionIndex,
  setActiveQuestionIndex,
  frozen,
  paused,
  playerTally,
  setPlayerTally,
  questionAnswers,
  setQuestionAnswers,
  marketMoves,
  setMarketMoves,
  joined,
  setJoined,
  scenePlays,
  onPlayScene,
}) {
  const [joinCodeInput, setJoinCodeInput] = useState(JOIN_CODE);
  const [joinMessage, setJoinMessage] = useState("");
  const [roundKey, setRoundKey] = useState(0);
  const activeScene = scenes[activeSceneIndex];
  const activeQuestion = questions[activeQuestionIndex];
  const sceneMove = marketMoves[activeScene.id];
  const rewardProgress = getRewardProgress(playerTally.yearTokens);
  const score = calculateTeamScore(playerTally);

  function joinSession() {
    if (joinCodeInput.trim().toUpperCase() !== JOIN_CODE) {
      setJoinMessage("That code is not active for this demo. Try RIDE42.");
      return;
    }

    setJoinMessage("");
    setJoined(true);
  }

  function chooseMarket(action) {
    if (paused || sceneMove) {
      return;
    }

    const result = applyMarketAction(playerTally, action);

    if (!result.applied) {
      return;
    }

    setMarketMoves((current) => ({
      ...current,
      [activeScene.id]: {
        actionId: action.id,
        summary: `${action.label}: ${formatSignedDelta(action.delta)}. ${result.message}`,
      },
    }));
    setPlayerTally(result.tally);
  }

  function nextQuestion() {
    setActiveQuestionIndex((index) => clampIndex(index + 1, questions.length));
  }

  function recordAnswer(result) {
    setQuestionAnswers((current) => ({
      ...current,
      [activeQuestion.id]: {
        choiceId: result.selectedChoice?.id ?? "",
        isCorrect: result.isCorrect,
        delta: result.delta,
      },
    }));
    setPlayerTally(result.tally);
  }

  function resetTeam() {
    setPlayerTally(initialPlayerTally);
    setQuestionAnswers({});
    setMarketMoves({});
    setRoundKey((value) => value + 1);
  }

  if (!joined) {
    return (
      <section className="student-grid" aria-label="Student join flow">
        <JoinExperience
          joinCodeInput={joinCodeInput}
          setJoinCodeInput={setJoinCodeInput}
          onJoin={joinSession}
          joinMessage={joinMessage}
        />
        <Card tone="inverse" eyebrow="Team preview" title="Lexington Lanterns">
          <p>
            Start with {formatMoney(initialPlayerTally.cash)} in fictional class currency, one
            insight token, and a clear reminder that learning points can recover from risky
            choices.
          </p>
          <div className="tag-row">
            <Badge tone="money" icon="coins">
              Cash
            </Badge>
            <Badge tone="debt" icon="landmark">
              Debt
            </Badge>
            <Badge tone="knowledge" icon="graduation-cap">
              Knowledge
            </Badge>
            <Badge tone="insight" icon="lightbulb">
              Insight
            </Badge>
          </div>
        </Card>
      </section>
    );
  }

  return (
    <section className="student-grid" aria-label="Student team play screen">
      <div className="card-stack">
        <Card eyebrow="Team play" title="Lexington Lanterns">
          <div className="tally-grid">
            <CurrencyTally kind="money" value={playerTally.cash} size="lg" />
            <CurrencyTally kind="debt" value={playerTally.debt} size="lg" />
            <CurrencyTally kind="assets" value={playerTally.assetValue} size="lg" />
            <CurrencyTally kind="knowledge" value={playerTally.knowledge} size="lg" />
            <CurrencyTally kind="collab" value={playerTally.collaboration} size="lg" />
            <CurrencyTally kind="year" value={playerTally.yearTokens} size="lg" />
          </div>
          <Callout tone="source" title="Team score">
            Current score is <strong>{score.toLocaleString("en-US")}</strong>. The score rewards
            learning, collaboration, and recovery, not only money.
          </Callout>
        </Card>

        <SceneStage
          scene={activeScene}
          activeQuestion={activeQuestion}
          paused={paused}
          plays={scenePlays[activeScene.id] ?? 0}
          onPlay={() => onPlayScene(activeScene.id)}
        />

        <Card eyebrow="Team roles" title="Discuss before you lock">
          <div className="role-row">
            <Badge tone="collab" icon="users">
              Reader
            </Badge>
            <Badge tone="money" icon="coins">
              Market checker
            </Badge>
            <Badge tone="knowledge" icon="graduation-cap">
              Evidence keeper
            </Badge>
            <Badge tone="insight" icon="lightbulb">
              Debrief speaker
            </Badge>
          </div>
          <p className="small-copy">
            Each role gives a Student a way to contribute. The Teacher can rotate roles between
            questions or keep Teams stable for a short pilot.
          </p>
        </Card>
      </div>

      <div className="card-stack">
        <Card
          eyebrow="Market choices"
          title="Choose one move"
          actions={
            <Badge
              tone={frozen || paused ? "warning" : sceneMove ? "success" : "live"}
              dot={!frozen && !paused && !sceneMove}
            >
              {paused ? "Paused" : frozen ? "Frozen" : sceneMove ? "Move locked" : "Open"}
            </Badge>
          }
        >
          <p className="small-copy">
            One move per scene. Choices update fictional cash, debt, asset value, knowledge
            points, insight, and reward progress. Real classroom versions would sync through a
            backend.
          </p>
          <div className="choice-grid">
            {marketActions.map((action) => {
              const allowed = canApplyMarketAction(playerTally, action);
              return (
                <div className="choice-card" key={action.id}>
                  <div className="inline-actions" style={{ justifyContent: "space-between" }}>
                    <Badge
                      tone={
                        action.category === "Debt"
                          ? "debt"
                          : action.category === "Knowledge"
                            ? "knowledge"
                            : "money"
                      }
                    >
                      {action.category}
                    </Badge>
                    <span className="small-copy">{formatSignedDelta(action.delta)}</span>
                  </div>
                  <h3>{action.label}</h3>
                  <p className="small-copy">{action.description}</p>
                  {allowed ? null : <p className="small-copy">{MARKET_REQUIREMENT_MESSAGE}</p>}
                  <Button
                    onClick={() => chooseMarket(action)}
                    disabled={frozen || paused || Boolean(sceneMove) || !allowed}
                    size="sm"
                    variant={allowed ? "primary" : "secondary"}
                    tone={action.category === "Debt" ? "danger" : "default"}
                  >
                    {sceneMove?.actionId === action.id ? "Locked this scene" : "Lock choice"}
                  </Button>
                </div>
              );
            })}
          </div>
          <Callout tone="info" title="Latest market tally">
            {sceneMove?.summary ?? "No market choice locked yet for this scene."}
          </Callout>
        </Card>

        <QuestionRound
          key={`${activeQuestion.id}-${roundKey}`}
          question={activeQuestion}
          index={activeQuestionIndex + 1}
          total={questions.length}
          tally={playerTally}
          answer={questionAnswers[activeQuestion.id]}
          paused={paused}
          onAnswered={recordAnswer}
          onNext={nextQuestion}
        />

        <Card eyebrow="Reward progress" title="Year token path">
          <ProgressBar
            value={playerTally.yearTokens}
            max={REWARD_TOKEN_CEILING}
            tone="insight"
            label={`${rewardProgress.current.name} tier`}
            valueLabel={`${playerTally.yearTokens} year tokens`}
            segments={REWARD_TIER_FLOORS}
          />
          <p className="small-copy">
            Current tier: <strong>{rewardProgress.current.name}</strong>. Next target:{" "}
            {rewardProgress.next
              ? `${rewardProgress.next.name} at ${rewardProgress.next.min}, ${Math.floor(
                  rewardProgress.progress,
                )}% of the way there`
              : "top tier reached"}
            .
          </p>
          <div className="button-row">
            <Button
              onClick={() =>
                setActiveSceneIndex((index) => clampIndex(index + 1, scenes.length))
              }
              disabled={paused}
              variant="secondary"
              iconLeft="megaphone"
            >
              Next scene
            </Button>
            <Button onClick={resetTeam} variant="ghost" iconLeft="rotate-ccw">
              Reset Team
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}

function PrincipalOverview() {
  return (
    <section className="card-stack" aria-label="Principal and admin overview">
      <div className="principal-grid">
        {principalMetrics.map((metric) => (
          <div className="metric-card" key={metric.label}>
            <span className="ds-eyebrow">{metric.label}</span>
            <span className="metric-value">{metric.value}</span>
            <p className="small-copy">{metric.detail}</p>
          </div>
        ))}
      </div>

      <section className="hero-grid">
        <Card eyebrow="Admin dashboard" title="Engagement and learning signals">
          <div className="card-stack">
            {standardsCoverage.map((standard) => (
              <ProgressBar
                key={standard.label}
                value={standard.value}
                max={100}
                tone={standard.value > 80 ? "knowledge" : "collab"}
                label={standard.label}
                valueLabel={`${standard.value}%`}
              />
            ))}
          </div>
        </Card>
        <Card eyebrow="Equity guardrails" title="Reward budget and participation checks">
          <ul className="debrief-list">
            <li>Track total points, improvement, attendance, and collaboration paths.</li>
            <li>Report classes with low device access before a full pilot.</li>
            <li>Use sponsor budgets without tying class status to family income.</li>
            <li>Do not shame public misses or show winner-take-all boards.</li>
          </ul>
        </Card>
      </section>

      <Card eyebrow="Pilot plan" title="From test group to school pilot">
        <div className="phase-grid">
          {pilotPlan.map((phase) => (
            <div className="choice-card" key={phase.phase}>
              <Badge tone="info">{phase.phase}</Badge>
              <h3>{phase.scope}</h3>
              <p className="small-copy">{phase.goal}</p>
              <Callout tone="source" title="Proof needed">
                {phase.proof}
              </Callout>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function GradePlan() {
  const gradeBands = [
    {
      band: "K to 2",
      focus: "Story, visual choice, counting, classroom routines",
      subjects: "community, habitats, number sense, read-aloud evidence",
    },
    {
      band: "3 to 5",
      focus: "Short Teams, source clues, basic economy, concrete rewards",
      subjects: "state history, American Revolution, ecosystems, fractions, opinion writing",
    },
    {
      band: "6 to 8",
      focus: "Discussion roles, cause and effect, civic decisions, richer markets",
      subjects:
        "world geography, U.S. history, human body systems, probability, argument writing",
    },
    {
      band: "9 to 12",
      focus: "Evidence debate, simulations, policy choices, research-based debrief",
      subjects: "civics, economics, biology, physics, statistics, literature, capstone",
    },
  ];

  return (
    <section className="card-stack" aria-label="Grade and class outline">
      <Card eyebrow="Grade bands" title="K to 12 classroom outline">
        <div className="grade-grid">
          {gradeBands.map((band) => (
            <div className="choice-card" key={band.band}>
              <Badge tone="knowledge">{band.band}</Badge>
              <h3>{band.focus}</h3>
              <p className="small-copy">Typical class examples: {band.subjects}.</p>
            </div>
          ))}
        </div>
      </Card>

      <Card eyebrow="Grade list" title="Typical class and subject examples">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Grade</th>
                <th>Examples</th>
              </tr>
            </thead>
            <tbody>
              {gradeClassOutline.map((row) => (
                <tr key={row.grade}>
                  <td>{row.grade}</td>
                  <td>{row.examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card eyebrow="Pilot path" title="Planning stages">
        <div className="phase-grid">
          {pilotPlan.map((phase) => (
            <div className="choice-card" key={phase.phase}>
              <Badge tone="collab">{phase.phase}</Badge>
              <h3>{phase.scope}</h3>
              <p className="small-copy">{phase.goal}</p>
              <p className="small-copy">
                <strong>Evidence:</strong> {phase.proof}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function RewardsView({ playerTally }) {
  return (
    <section className="card-stack" aria-label="Reward tiers">
      <Card eyebrow="Year-long rewards" title="Bronze to Legendary path">
        <div className="reward-grid">
          {rewardTiers.map((tier) => (
            <RewardTier
              key={tier.id}
              tier={tier.id}
              rewards={tier.rewards}
              progress={Math.min(playerTally.yearTokens, tier.min)}
              target={tier.min}
              locked={playerTally.yearTokens < tier.min}
            />
          ))}
        </div>
      </Card>

      <section className="hero-grid">
        <Card eyebrow="By grade band" title="Reward examples that can fit students">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Grade band</th>
                  <th>Examples</th>
                </tr>
              </thead>
              <tbody>
                {gradeRewardExamples.map((row) => (
                  <tr key={row.band}>
                    <td>{row.band}</td>
                    <td>{row.examples.join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card eyebrow="Healthy engagement" title="Reward paths">
          <ul className="debrief-list">
            <li>Total points path for mastery over time.</li>
            <li>Improvement path so Students who start behind can still earn recognition.</li>
            <li>Team collaboration path for peer support and discussion roles.</li>
            <li>Attendance and participation path for steady effort.</li>
            <li>Class-wide milestone rewards when the room improves together.</li>
          </ul>
        </Card>
      </section>
    </section>
  );
}

function TechNotesView() {
  return (
    <section className="tech-grid" aria-label="Technical and hosting notes">
      <Card eyebrow="Web-first" title="Run in the browser first">
        <p>
          The MVP is a React and Vite web app. Students can use Chromebook, Android, iPad,
          iPhone, laptop, or a shared classroom browser. Native iOS can come later after the
          classroom loop is proven.
        </p>
      </Card>
      <Card eyebrow="Hosting" title="Low-cost VPS option">
        <p>
          A first hosted pilot can run on one small VPS with HTTPS, static files, a Node API,
          realtime sync, and a database added later. Local demo remains the simplest path for
          click-through review.
        </p>
      </Card>
      <Card eyebrow="Config" title="No secrets in code">
        <p>
          Use <code>.env.example</code> for placeholders like the public app URL. Real keys,
          tokens, database URLs, and service credentials should be loaded securely at runtime,
          never committed.
        </p>
      </Card>
      <Card eyebrow="Next backend" title="What the MVP simulates">
        <ul className="debrief-list">
          <li>QR and join code access.</li>
          <li>Teacher event controls and Student choice locking.</li>
          <li>Question reveal, explanations, and score updates.</li>
          <li>Classroom exports and principal dashboards as static demo data.</li>
        </ul>
      </Card>
      <Card eyebrow="Later" title="Backend services to add">
        <ul className="debrief-list">
          <li>Teacher accounts and teacher-owned sessions.</li>
          <li>Realtime classroom state through Socket.IO or another simple sync layer.</li>
          <li>PostgreSQL storage for lessons, tallies, and exports.</li>
          <li>Reviewed media assets for narration, slides, and short video clips.</li>
        </ul>
      </Card>
      <Card eyebrow="Safety" title="Education-first guardrails">
        <p>
          The economy uses fictional class currency only. Knowledge, collaboration, and recovery
          paths keep the lesson from becoming pure risk taking.
        </p>
      </Card>
    </section>
  );
}

function DebriefBoard({ activeViewSetter }) {
  return (
    <Card eyebrow="Debrief" title="Connect the game back to learning">
      <ol className="debrief-list">
        <li>What information changed your Team choice?</li>
        <li>Which source felt strongest, and what would you check next?</li>
        <li>Who is missing from the single-rider version of the story?</li>
        <li>How did debt, assets, and knowledge points change your final strategy?</li>
      </ol>
      <div className="button-row">
        <Button onClick={() => activeViewSetter("principal")} iconLeft="activity">
          View admin summary
        </Button>
        <Button
          onClick={() => activeViewSetter("grades")}
          variant="secondary"
          iconLeft="book-open"
        >
          Plan another grade
        </Button>
      </div>
    </Card>
  );
}

export default function App() {
  const [activeView, setActiveView] = useState("teacher");
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [frozen, setFrozen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playerTally, setPlayerTally] = useState(initialPlayerTally);
  const [questionAnswers, setQuestionAnswers] = useState({});
  const [marketMoves, setMarketMoves] = useState({});
  const [joined, setJoined] = useState(false);
  const [scenePlays, setScenePlays] = useState({});

  function playScene(sceneId) {
    setScenePlays((current) => ({ ...current, [sceneId]: (current[sceneId] ?? 0) + 1 }));
  }

  const activeViewContent = {
    teacher: (
      <TeacherConsole
        activeSceneIndex={activeSceneIndex}
        setActiveSceneIndex={setActiveSceneIndex}
        activeQuestionIndex={activeQuestionIndex}
        setActiveQuestionIndex={setActiveQuestionIndex}
        activeViewSetter={setActiveView}
        frozen={frozen}
        setFrozen={setFrozen}
        paused={paused}
        setPaused={setPaused}
        playerTally={playerTally}
        scenePlays={scenePlays}
        onPlayScene={playScene}
      />
    ),
    student: (
      <StudentPlay
        activeSceneIndex={activeSceneIndex}
        setActiveSceneIndex={setActiveSceneIndex}
        activeQuestionIndex={activeQuestionIndex}
        setActiveQuestionIndex={setActiveQuestionIndex}
        frozen={frozen}
        paused={paused}
        playerTally={playerTally}
        setPlayerTally={setPlayerTally}
        questionAnswers={questionAnswers}
        setQuestionAnswers={setQuestionAnswers}
        marketMoves={marketMoves}
        setMarketMoves={setMarketMoves}
        joined={joined}
        setJoined={setJoined}
        scenePlays={scenePlays}
        onPlayScene={playScene}
      />
    ),
    principal: <PrincipalOverview />,
    grades: <GradePlan />,
    rewards: <RewardsView playerTally={playerTally} />,
    tech: <TechNotesView />,
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand-lockup">
          <img
            className="brand-icon"
            src="/assets/app-icons/agora-icon-192.png"
            alt="Agora app icon"
          />
          <div className="brand-title">
            <h1>Agora</h1>
            <span>Teacher-run classroom learning game MVP</span>
          </div>
        </div>
        <div className="header-actions">
          <Badge tone="knowledge" icon="graduation-cap">
            {questions.length} questions
          </Badge>
          <Badge tone="money" icon="coins">
            Fictional currency
          </Badge>
          <Badge tone="collab" icon="users">
            Teams
          </Badge>
        </div>
      </header>

      <main className="main-content">
        <SurfaceIntro
          onOpenTeacher={() => setActiveView("teacher")}
          onOpenStudent={() => setActiveView("student")}
        />
        <div className="view-nav">
          <Tabs
            items={VIEW_TABS}
            value={activeView}
            onChange={setActiveView}
            variant="pill"
            idPrefix="view"
            panelId="view-panel"
            aria-label="Demo views"
          />
        </div>
        <div
          id="view-panel"
          className="view-panel"
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`view-tab-${activeView}`}
        >
          {activeViewContent[activeView]}
        </div>
        <DebriefBoard activeViewSetter={setActiveView} />
      </main>
    </div>
  );
}
