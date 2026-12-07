# Lab Task 2 - State, Effects and Interactivity

Extends the complete Lab Task 1 dashboard, preserving its components, CSS tokens, data, and responsive layout.

## Run independently

Node.js 22.12+ and npm required. In this folder:

```sh
npm ci
npm run dev
```

Production: `npm run build` then `npm run preview`.
Checks: `npx playwright install chromium`, `npm run lint`, `npm test`.

## Structure and concepts

- `src/App.jsx`: student state, loading effect, search/sort state, lifted favorite map, derived list, and title effect.
- `src/components/`: inherited cards/header/badges plus SearchBar, SortControls, LoadingSpinner.
- `src/data/students.js`: simulated response of four fictional records.
- `src/dashboard.css`: inherited tokens and interactive/loading/empty states.
- `public/avatar.svg`: self-contained profile asset.
- `tests/`: rendering/responsiveness and interaction tests.

## PDF requirement mapping

| Requirement | Implementation |
| --- | --- |
| API simulation | useEffect schedules a 1500ms setTimeout; loading spinner and cleanup with clearTimeout |
| Live search | controlled reusable SearchBar; trimmed, case-insensitive name OR major filtering |
| Favorite state lifting | card useState controls its toggle; callback updates App map; header derives total; prop effect synchronizes local state |
| Document title | separate useEffect tracks displayed list length |
| Sort buttons | default, name A-Z, GPA descending; sorting a filtered copy preserves original data order |

Favorites survive filtering/unmounting because App retains them by ID. Search results and order are derived, avoiding duplicate list state. Overview statistics describe the full loaded roster; the results label and tab title describe the filtered view. Reload resets Lab 2 data and favorites; persistence belongs to Lab 3.

## Verification

Lint, production build, and four Chromium tests pass. Tests launch this lab's own development server and cover 1500ms timing, search by name/major, case and whitespace, no results/recovery, title updates, favorites across filtering, all sort modes, combined search/sort, console errors, avatar loading, and widths 375/768/1440. Desktop screenshot visually inspected.

Manual walkthrough: wait for loading, favorite Ayesha, search for Farhan, clear the search, and confirm Ayesha is still selected. Select GPA then Default order and compare the roster. Search for an unknown name to see the recovery action.
