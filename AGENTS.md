
# AGENTS.md — Smart Campus Room Availability Checker

## 1. Project Overview

This project is a Smart Campus Room Availability Checker built with React, TypeScript, Vite, and Tailwind CSS.

The application allows users to check the availability of fictional campus rooms based on time intervals, existing bookings, blocked periods, room capacity, and equipment.

The project uses predefined fictional data. It does not require a backend, database, or user authentication.

## 2. Project Scope

AI agents must preserve the existing application behavior and user interface.

Rules:
- Preserve the existing fictional rooms and booking data.
- Do not introduce a backend, database, or login system.
- Do not add external APIs or integrations.
- Do not use real personal information.
- Do not introduce new features without approval.
- Do not perform external deployments.
- Do not add secrets, passwords, or API keys.
- Avoid unrelated refactoring.

## 3. Acceptance Criteria

All changes must preserve AC1–AC6:

- AC1: Reject invalid time intervals and requests that start at or before the current time.
- AC2: Reject bookings longer than 120 minutes.
- AC3: Reject blocked rooms or blocked time intervals.
- AC4: Reject overlapping bookings but allow intervals that only touch at their endpoints.
- AC5: Check availability without modifying existing booking data.
- AC6: Provide clear feedback on desktop and mobile devices.

## 4. Important Project Files

- `src/App.tsx` — Main application interface.
- `src/data.ts` — Fictional room and booking data.
- `src/types.ts` — TypeScript data types.
- `src/lib/availability.ts` — Time validation and room availability logic.
- `src/lib/roomFilters.ts` — Room filtering logic.
- `src/components/RoomFilters.tsx` — Room filtering interface.
- `src/components/RoomSelector.tsx` — Room selection interface.
- `src/components/Timeline.tsx` — Booking timeline.
- `README.md` — Project documentation.
- `package.json` — Dependencies and verification commands.

## 5. Engineering Rules

- Prefer small and targeted changes.
- Preserve existing functionality unless a change is explicitly approved.
- Keep business logic separate from UI components.
- Use existing functions and types where possible.
- Avoid unnecessary abstractions and design patterns.
- Do not modify acceptance criteria to make tests pass.
- Do not remove or weaken existing tests.
- Do not modify fictional booking data without approval.
- Explain the reason for each proposed code change.

## 6. Verification Commands

Run the following checks when relevant:

```bash
npm run test
npm run typecheck
npm run lint
npm run build
```

Report the actual results of each command.

Do not claim that a test passed unless it was executed successfully.

Document failed checks, warnings, and commands that could not be executed.

## 7. AI Agent Workflow

Before making changes, the AI agent must:

1. Read README.md, AGENTS.md, and relevant source files.
2. Identify the exact problem and affected components.
3. Explain the expected impact of the problem.
4. Propose the smallest reasonable solution.
5. Identify relevant tests and verification steps.
6. Present the proposed changes for human review.
7. Wait for approval before modifying files.

After an approved change, the agent must:

1. Show which files were modified.
2. Explain the changes.
3. Run relevant automated checks.
4. Report actual test and build results.
5. Describe any remaining limitations or risks.

## 8. Forbidden Actions

The AI agent must not:

- Delete project files without approval.
- Change unrelated components.
- Replace existing functionality with a new implementation without justification.
- Introduce external services or deployments.
- Access or expose secrets or personal data.
- Modify tests only to hide implementation defects.
- Claim that unexecuted tests passed.
- Merge changes or publish the application without explicit approval.

## 9. Human Review Requirements

Human approval is required before:

- Applying proposed code patches.
- Changing project architecture.
- Adding dependencies.
- Modifying acceptance criteria.
- Removing or replacing tests.
- Merging branches.
- Deploying or publishing changes.

The human reviewer must inspect the proposed changes and verification evidence before accepting them.

## 10. Risk Review Guidelines

When reviewing the project, AI agents should consider:

- Correctness
- Security
- Privacy
- Reliability
- Maintainability
- Agent operations

For each proposed risk, provide:

- Risk description
- Category
- Affected file or function
- Supporting evidence
- Potential impact
- Verification method
- Uncertainty or limitations

Clearly distinguish confirmed findings from plausible or unsupported findings.

Do not invent test results or claim that a risk is confirmed without sufficient evidence.
