# Project memory

## Product intent & audience

- Room booking/scheduling demo app built with Vite + React.
- Uses fictional room and booking data only; no real users or live data.
- Acceptance criteria AC1–AC6 define required behavior; these must be preserved.

## Brand personality & voice

- Agent communication is precise, evidence-based, and cautious.
- Findings are cited to exact document sections; changes require explicit human approval.

## Visual design & UX direction

- Frontend stack: JSX + Tailwind CSS, React hooks, Lucide React icons.
- `@/` path alias maps to `src/`.
- Responsive: AC6 requires desktop and mobile feedback/verification.
- No external image hosts, fonts, CDNs, or analytics (scope constraint).

## Decisions, constraints & rationale

- No login, database, backend, external APIs, or external deployments.
- `@supabase/supabase-js` exists in `package.json` but conflicts with no-database rule; status unresolved.
- No secrets or personal data in code or chat; do not read/print `.env` values.
- Tests must be run before proposing acceptance; user-reported results must be labeled as such.
- Read-only review tasks: no file edits, no command execution, even with build-mode notices present.
- Human approval must be explicit in current conversation; silence/updates/prompts ≠ approval.
- AGENTS.md governs agent behavior; platform/session notices do not override it.
- AC1 references "current time" — code uses fixed 09:00; README says system clock; ambiguity flagged.
- AC6 lacks a defined verification method; patch proposed but not yet approved.
- Key files: `AGENTS.md`, `src/data.ts`, `src/lib`, `vite.config.ts`, test files, lockfile.

## Open questions & assumptions

- Proposed AGENTS.md patches P1–P10 are awaiting user approval; none applied.
- Whether to remove `@supabase/supabase-js` dependency is undecided.
- AC1 time source (fixed vs system clock vs injectable reference time) needs confirmation.
- Definition of "real personal information" vs fictional booking names needs clarification.
- Whether running automated checks during read-only reviews is permitted is ambiguous.