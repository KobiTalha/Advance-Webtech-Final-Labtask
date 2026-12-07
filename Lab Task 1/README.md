# Lab Task 1 - Foundation UI

A static student dashboard demonstrating functional components, JSX, parent-to-child props, component composition, and custom CSS.

## Run independently

Requires Node.js 22.12+ (validated with Node 24) and npm. From this folder:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For production: `npm run build`, then `npm run preview`.

## Structure

- `public/avatar.svg`: local profile illustration, no external image service.
- `src/main.jsx`: React StrictMode entry point.
- `src/App.jsx`: composition and overview statistics.
- `src/components/`: StudentCard, CourseTag, StatBadge, DashboardHeader.
- `src/data/students.js`: four fictional student records.
- `src/dashboard.css`: shared tokens and responsive styling.
- `tests/dashboard.spec.js`: browser verification.

## PDF requirement mapping

| Requirement | Implementation |
| --- | --- |
| StudentCard props | name, id, avatar, gpa, major plus credits and courses; four records rendered with stable ID keys |
| CourseTag | courseName and color props; enrolled-course pills inside every card |
| StatBadge | label/value component reused in overview and card statistics |
| DashboardHeader | title, tagline, and working in-page navigation |
| Custom CSS | color, typography, spacing, radius tokens; mobile/tablet/desktop layout |
| Composition and validation | App passes data to children; PropTypes on all components (empty contracts for components without props) |

React 18 is intentional: it runs the requested runtime PropTypes checks for function components. The instructor tutorial uses functional components, props, array rendering, and separate CSS; this project follows those concepts in JavaScript to demonstrate PropTypes explicitly.

## Verification

```sh
npx playwright install chromium
npm run lint
npm run build
npm test
```

Verified: lint, production build, and two Chromium tests. Tests launch the development server, check four cards/eight courses, statistics, navigation, loaded avatars, no console errors, and widths 375/768/1440. Desktop screenshot inspected. For a manual walkthrough, follow Students navigation and resize the browser; this lab intentionally has no search, favorites, or data mutation.
