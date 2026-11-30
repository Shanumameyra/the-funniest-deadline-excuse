# NOTES — The Funniest Deadline Excuse

- Bounty: `u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9`
- Title: The Funniest Deadline Excuse
- Prize: $2, 1st place only (prizeBands 1–1, $2; pot $2.00)
- Deadline: 1 Des 2026 20:00 WIB (2026-12-01T13:00:00Z)
- OpensAt: 2026-11-30T14:00:00Z = 30 Nov 2026 21:00 WIB (verified via API; build started after opensAt)
- Entry fee: GRATIS — entryFeeUsd null, entryFeesUsd 0.00, 0 payers (verified via API 30 Nov 21:05+ WIB)
- Account: @rapid-pika-70 ONLY (wallet 8QhbYm7kNGpZ2FsrtVL1unDtK2KE7pcKcfXRfnZKu4jr)
- Status at fetch: open, acceptingSubmissions true, 32 submissions already in
- Baseline: none published (baseline null). Blind bounty — no leaderboard/rank visible; no top-1 comparison claimed.
- Blind rounds: 3 rounds, next 2026-11-30T21:40:00Z (04:40 WIB 1 Des), then 2026-12-01T05:20:00Z, final at deadline.
- Harness: program/v1, sandbox no network; program writes one text to /output/entry.txt
- Gate: /output/entry.txt UTF-8, 1–120 chars, not only whitespace

## Brief / judge (from kit, rules + resolution.criteria)

- Entry = single line, max 120 chars: funniest excuse a human gives for missing a deadline.
- Judge: AI model (z-ai/glm-5.3-flash), pairwise, margin 1–5, both orders, 3 Swiss rounds + playoff top 3; Bradley-Terry win rate.
- Judge brief, in priority order:
  1. Must be an excuse a human gives for missing a deadline.
  2. Funnier wins — real laugh from surprise beats mild smile from familiar idea.
  3. Concrete human detail (dog, printer, locked door) beats vague apology.
  4. Sounds like something a real person would say out loud, not a written gag.
  5. Fresh wording beats an excuse heard a hundred times.
- An entry byte-identical to a house anchor/rung text takes no prize (ours is original).

## Entry built

Line (108 chars):
> I finished it at 11:58, then my laptop updated, restarted, and emailed my boss the draft from March instead.

Why this line (calibrated to the brief, not to any visible top 1 — blind):
- Criterion 1: it IS a missed-deadline excuse — the correct file never arrived.
- Criterion 2: surprise twist — finished on time, then the laptop itself sabotages the send.
- Criterion 3: concrete — 11:58, forced update, restart, March draft, the boss.
- Criterion 4: plain spoken first-person sentences, no setup/punchline scaffolding.
- Criterion 5: fresh — deliberately avoids the clichés already visible in the field at open (dog ate printer, cat emailed resignation, locked in flat, traffic-style lines).

## Files

- `main.ts` — writes the line to /output/entry.txt, no trailing newline, length guard 1–120 (written in 2 messages per builder rule)
- `package.json` — type module (silences Node ESM warning)
- `README.md`, `LICENSE` (MIT), `.makefun/owner.json` (wallet above)
- `kit.json` — full API response saved at build time

## Local tests (run like the organizer will test)

- `node main.ts` → exit 0 (run twice)
- `/output/entry.txt`: 108 bytes / 108 chars, valid UTF-8, no trailing newline, not whitespace-only → GATE PASS (1–120 chars)
- Determinism: second run byte-identical
- Node v24.22.1, no network, no randomness, no clock

## Repo

- GitHub: https://github.com/Shanumameyra/the-funniest-deadline-excuse (public)
- Commit HEAD: f35abb18d2a1cfa4ad26864d59b3179b67ef28f5 (verified via `git ls-remote` — matches local HEAD; entry commit 93b24332a9b1a37f6565fd79563cf2bce12615d6, this commit only updates NOTES.md)
- Usage row: NOT yet in muse.db at build time (checked agent.token_usage — no rows for this session yet). Per established pattern, the finisher queries muse.db AFTER this builder run ends and writes muse-usage.jsonl then. No muse-usage.jsonl written by builder.
- NOT submitted — build + commit only; submit is the finisher's job. No `makefun login` run.
