# Lab Task 3 - Context, Forms and Persistence

Extends Lab Task 2 with shared context, themes, registration and saved records.

## Run independently

Requires Node.js 22.12+ and npm. In this folder:

```sh
npm ci
npm run dev
```

Production: `npm run build`, then `npm run preview`.
Checks: `npx playwright install chromium`, `npm run lint`, `npm test`.

## Structure and concepts

- `src/main.jsx`: StrictMode and AppProviders composition.
- `src/context/`: ThemeContext/ThemeProvider and StudentContext/StudentProvider.
- `src/components/`: inherited dashboard components plus AddStudentForm.
- `src/utils/`: validation, numeric ID normalization, validated storage reads.
- `src/data/`, `public/`, `src/dashboard.css`: sample records, avatar and responsive styling.
- `tests/`: rendering, interaction, validation, context/form/persistence checks.

## PDF requirement mapping

| Requirement | Implementation |
| --- | --- |
| ThemeContext | createContext, stateful provider, header useContext toggle, light/dark CSS tokens |
| StudentContext | owns students, loading, search, sorting, favorites, registration and removal |
| Context consumers | SearchBar, SortControls, StudentCard and header read shared state directly |
| Validation | trimmed nonempty name/major; digits-only unique ID; required finite GPA between 0 and 4; inline errors linked to inputs |
| Submission | immediate context update; course normalization; form reset; clears search to reveal new student |
| Success | live notification; 3000ms useEffect timer with replacement/unmount cleanup |
| Remove | removes student and associated favorite; statistics/title update |
| Persistence | useEffect writes after loading; lazy initialization rehydrates; empty saved rosters remain empty |

IDs with leading zeros represent the same numeric identity. Courses are optional because the specification gives no required-course rule. Comma-separated values are trimmed, blanks removed, and duplicates collapsed. New records receive zero credits and the local default avatar.

## Storage behavior

Student records use `campus.lab3.students.v1`. A saved roster loads immediately; otherwise the inherited 1.5-second simulated fetch loads samples. Writes wait until loading finishes. Invalid stored data falls back to samples with a warning; unavailable storage leaves the app usable in memory with a warning.

Only student records persist. Theme, favorites, search and sort reset on reload. Storage belongs to the browser origin, so use the same host and port when testing refresh. Remove this key in browser developer tools and reload to restore samples.

## Verification

Lint, production build and nine Playwright tests pass. Coverage includes inherited search/favorites/sorting, validation boundaries, duplicate IDs, reset, normalized courses, registration under an active filter, persistence after reload, removal, empty rosters, re-registration, notification timing, invalid/blocked storage, themes and responsive layouts. Core workflows check browser console errors. Desktop light/dark and mobile error screenshots were visually inspected.

Manual walkthrough: toggle theme, submit an empty form, register a valid student, refresh, favorite them, remove them, and refresh again. Verify inherited search and sorting throughout.
