# Agora MVP demo app

Agora is a web-first classroom learning game where a Teacher runs a live lesson as the Game Master. Students join as Teams, react to story events, make market choices with fictional class currency, answer questions, and review explanations that connect the game back to learning.

This repository now contains the first rough but functional MVP demo app. It uses React and Vite, incorporates the provided Agora design system where practical, and keeps the implementation lightweight so a developer can clone, run, test, and adapt it quickly.

The original product requirements document is preserved in `docs/PRD.md`.

## What is included

- Teacher console with scenario setup, join code, static QR mock, event timeline, Game Master controls, question launcher, tally board, Team monitor, pause and freeze controls, and export placeholder.
- Student and Team play screen with join code flow, story and narration panel, market choices, cash, debt, assets, knowledge points, collaboration, insight, year tokens, reward progress, and a playable question round.
- Principal and admin overview with static engagement, accuracy, standards, reward budget, equity, and pilot-planning cards.
- Grade and class outline covering K to 12 grade examples, subject ideas, small test group, full classroom, and school pilot planning.
- Reward tiers for Bronze, Silver, Gold, Platinum, and Legendary, plus reward examples by grade band.
- One history lesson setup: American Revolution warning ride, inspired by a Paul Revere-style communication scenario.
- 12 multiple-choice questions. Each answer choice includes an explanation for why it is correct, incorrect, or misleading.
- Fictional market mechanics for cash, debt, assets, knowledge points, collaboration, insight tokens, year tokens, Team score, and reward progress.
- Technical notes inside the app for web-first delivery, VPS hosting, browser access for non-iPhone Students, and iOS later.
- Tests for scoring, tally updates, question feedback, component behavior, color token contrast, and a build smoke check.

## Stack

- React
- Vite
- Vitest and Testing Library
- ESLint
- Prettier

The app is currently frontend-only. No backend, database, authentication, or realtime service is required for the MVP click-through.

## Design system usage

The provided design system zip was read and selectively incorporated into the app:

- Tokens and CSS: `src/design-system/tokens/` and `src/design-system/styles.css`
- React components: `src/design-system/components/`
- App icons: `public/assets/app-icons/`
- Webfonts: `public/assets/fonts/`

The MVP uses the design system's parchment surfaces, ink panels, brass primary actions, Verdigris knowledge feedback, Terracotta debt and risk styling, Plum insight and reward styling, rounded controls, cards, badges, progress bars, join code, Team rows, currency tallies, and question cards.

The palette keeps that visual direction but was darkened where classroom projection needed it, so primary controls, nav tabs, status badges, and eyebrow text meet the WCAG AA 4.5:1 text contrast ratio. `npm run test` includes a contrast check over the color tokens, so a later palette edit that drops below AA fails the suite.

The design system notes that its Lucide glyphs are vendored under the ISC license. Fredoka, Nunito, and IBM Plex Mono are self-hosted from `public/assets/fonts/` under the SIL Open Font License 1.1, so the app renders identically on filtered or offline classroom networks and no student device contacts a third-party font CDN.

## Getting started

### Requirements

- Node.js 20 or newer
- npm 10 or newer

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the local Vite URL in a browser. The Student join flow uses demo code:

```text
RIDE42
```

### Build

```bash
npm run build
```

### Test

```bash
npm run test
```

### Build smoke check

```bash
npm run smoke
```

### Full local validation

```bash
npm run validate
```

`npm run validate` checks formatting, lint, tests, and build smoke output.

## Environment configuration

Copy `.env.example` if you need local public URL placeholders:

```bash
cp .env.example .env.local
```

`VITE_AGORA_PUBLIC_BASE_URL` sets the join URL shown on the Teacher console QR and join-code
panels. Leave it unset to keep the default `agora.school/join` demo string.

Do not commit real secrets. Keep API keys, tokens, database URLs, and service credentials out of code and committed files. The current MVP does not require secrets.

## Demo walkthrough

1. Open the Teacher console.
2. Review the scenario setup and projected join code.
3. Launch story events in the event timeline.
4. Switch to Student play and join with `RIDE42`.
5. Play the teaching moment, choose market actions, and answer questions.
6. Reveal feedback to see why each answer is correct, incorrect, or misleading.
7. Watch fictional cash, debt, asset value, knowledge points, insight, and year-token progress update.
8. Review the Principal overview, grade plan, rewards, and tech notes.
9. Use the debrief board to connect choices, emotions, evidence, communication networks, and missing perspectives back to the lesson.

## Hosting notes

Agora should stay web-first for early pilots so Students can use Chromebook, Android, iPad, iPhone, laptop, or a shared classroom browser. A native iOS app can come later after the classroom loop proves itself.

Recommended first hosted path:

- Start with this static frontend for demos.
- Add a small Node API when Teacher-owned sessions are needed.
- Add realtime sync, for example Socket.IO, when multiple devices need live updates.
- Add PostgreSQL when lessons, tallies, exports, and dashboards need persistence.
- Host the first serious pilot on one low-cost VPS with HTTPS, static files, API, realtime service, and database.

## Future work

- Replace static QR and join code flow with live classroom sessions.
- Add Teacher accounts and Teacher-owned classes.
- Add realtime Team state across devices.
- Store lesson packs, scores, and exports in a database.
- Add reviewed audio, slides, video, and source notes as media assets.
- Expand lesson packs beyond U.S. history into science, math, English, and civics.
