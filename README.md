# Practical React - Student Dashboard

Three independently runnable applications showing progressive development of the same dashboard.

| Lab | Focus |
| --- | --- |
| [Lab Task 1](./Lab%20Task%201/) | Static components, props, PropTypes, and custom CSS |
| [Lab Task 2](./Lab%20Task%202/) | State, effects, search, favorites, sorting |
| [Lab Task 3](./Lab%20Task%203/) | Context, themes, validated registration, persistence |

Each lab has its own dependencies, scripts, source, public assets, and README. Run npm commands inside the desired lab folder.

Lab 2 inherits Lab 1's complete source. Lab 3 inherits Lab 2 and moves shared state into context. No sibling folder is needed to run a lab.

## Structure

```text
Advance-Webtech-Final-Labtask/
  README.md
  .gitignore
  Lab Task 1/
    public/  src/  tests/
    package.json  package-lock.json  README.md
    index.html  vite.config.js  eslint.config.js  playwright.config.js
  Lab Task 2/
    public/  src/  tests/
    package.json  package-lock.json  README.md
    index.html  vite.config.js  eslint.config.js  playwright.config.js
  Lab Task 3/
    public/  src/  tests/
    src/context/  src/utils/
    package.json  package-lock.json  README.md
    index.html  vite.config.js  eslint.config.js  playwright.config.js
```

## Run and verify

Node.js 22.12+ and npm are required (verified with Node 24). Inside any lab folder:

```sh
npm ci
npm run dev
```

Use Vite's printed local URL. Production: `npm run build`, then `npm run preview`.

```sh
npx playwright install chromium
npm run lint
npm run build
npm test
```

Tests start and stop each lab's development server on port 4173. Run suites sequentially to avoid port conflicts. All three labs pass lint and production builds; Lab 1 has 2 passing tests, Lab 2 has 4, and Lab 3 has 9. Browser checks cover widths 375/768/1440, and screenshots were visually inspected. These client-only apps need no backend or API credentials.

## Learning progression and history

React 18 intentionally runs the requested PropTypes validation. JavaScript/JSX demonstrates that objective while following the instructor's functional components, props, state, effects, array rendering and separate CSS.

The repository started empty. Exactly 60 incremental local commits are grouped in order: 20 for Lab 1, 20 for Lab 2, and 20 for Lab 3. Each lab was verified before its final commit and before starting the next lab. [GitHub commit history](https://github.com/KobiTalha/Advance-Webtech-Final-Labtask/commits/main/).

Assignment specification: instructor-provided `react_lab_task.pdf`.
Reference tutorial: [Robinak47 / React Tutorial](https://github.com/Robinak47/Awt_fall_26_27_Sec_F/tree/main/React%20Tutorial).

Development uses real, incremental local commits. No backdated timestamps or rewritten history. Implementation and verification were completed with Codex assistance; the commit history records that assisted development process.

