
# Smart Campus Room Availability Checker

Software Engineering — Assignment #04

## Project Overview

This application checks the availability of fictional campus rooms based on user requirements and existing bookings.

The application supports:
- Four fictional rooms with different capacities and equipment.
- Filtering by attendee count and required equipment.
- Room-level blocked status.
- Room-specific booking and blocked-interval validation.
- Room selection and availability feedback.
- Clear empty-state messages.

## Technologies

- React
- TypeScript
- Vite
- Vitest
- Tailwind CSS

## Installation

Install the project dependencies:

```bash
npm ci
```

## Run the Application

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Run Automated Tests

Execute all automated tests:

```bash
npm test
```

## Additional Verification

Check TypeScript:

```bash
npm run typecheck
```

Create a production build:

```bash
npm run build
```

## Application Structure

- `src/App.tsx` — application state and UI coordination.
- `src/types.ts` — shared TypeScript interfaces.
- `src/data.ts` — fictional rooms and bookings.
- `src/lib/availability.ts` — time and availability validation.
- `src/lib/roomFilters.ts` — capacity and equipment filtering.
- `src/components/RoomFilters.tsx` — filtering controls.
- `src/components/RoomSelector.tsx` — room selection and empty-state display.
- `src/components/Timeline.tsx` — room schedule visualization.

## Testing

The final application contains 70 automated tests across eight test files.

The tests cover existing availability rules, filtering, blocked rooms, selection logic, and component rendering.

Final verified execution results:
- TypeScript check: Passed
- Automated tests: 70/70 passed
- Production build: Passed

## Limitations

The application uses fictional data and does not connect to a database or live booking service.

The application uses a fixed reference time of 09:00 AM.

Automated UI tests verify rendered components but do not simulate complete browser interactions.

The application uses the system time rather than a fixed reference time.
