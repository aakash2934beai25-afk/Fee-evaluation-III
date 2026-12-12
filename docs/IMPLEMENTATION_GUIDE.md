# SmartHabits — Syllabus Implementation Guide

## Feature locations and viva explanation

| Topic | File | Explanation |
| --- | --- | --- |
| Jest and React Testing Library | `jest.config.cjs`, `package.json`, `src/__tests__/setup.js` | Jest runs assertions; RTL renders React components and simulates interactions in jsdom. |
| Unit testing | `src/__tests__/habits.test.js`, `src/utils/habits.js` | Tests completion calculations, empty data and malformed saved data independently. |
| Component / UI testing | `src/__tests__/DashboardComponents.test.jsx` | Tests StatCard, HabitForm, HabitTable and WeeklyMatrix through text, form input and button clicks. |
| Integration testing | `src/__tests__/App.test.jsx` | Tests protected routing and the dashboard add/complete/filter/delete workflow with localStorage. |
| Memoization | `src/App.jsx`, `src/pages/DashboardLayout.jsx`, `src/components/StatCard.jsx`, `src/components/HabitTable.jsx` | useMemo caches derived metrics and filtered lists; React.memo can skip rendering when props are unchanged. |
| Stable callbacks | `src/App.jsx` | useCallback keeps theme, navigation, and routine action callbacks stable when dependencies do not change. |
| Lazy loading / code splitting | `src/App.jsx` | React.lazy dynamically imports pricing, course details and analytics. Suspense displays a loading message. Vite produces separate asynchronous chunks during build. |
| Re-render behavior | `src/App.jsx`, `src/pages/DashboardLayout.jsx` | Adding a habit updates habits and derived metrics. Searching updates filtered habits. A theme or toast update need not rerender memoized children whose props are unchanged. React DevTools Profiler can demonstrate this; no benchmark has been measured. |
| Production practices | `src/components/ErrorBoundary.jsx`, `src/main.jsx`, `src/utils/habits.js`, `vite.config.js` | Render-error fallback, safe JSON reads, dependency deduplication, production build configuration. |
| Accessibility / polishing | `HabitForm.jsx`, `HabitTable.jsx`, `WeeklyMatrix.jsx`, `Toast.jsx`, `Navbar.jsx` under `src/components` | Form labels, named icon buttons, pressed states and live status notifications. |
| Build and deployment | `package.json`, `vite.config.js`, `vercel.json`, `netlify.toml` | Vite builds dist; deployment config routes direct SPA URLs back to index.html. |
| Environment variables | `.env.example`, `.env.production`, `src/config/appConfig.js`, `src/components/Navbar.jsx`, `src/components/QuoteWidget.jsx` | Vite exposes public app name and quote URL using import.meta.env. Never store passwords or secrets in VITE_ variables. |
| Capstone planning and code review | `docs/IMPLEMENTATION_GUIDE.md` | Scope, acceptance checklist, limitations and debugging workflow below. |

## Run and test
Use Node.js 22.12+ on the 22.x line or a compatible Node 24+ version. Open the folder containing package.json, then run `npm install`, `npm run dev`. Open the URL printed by Vite. In a second terminal run `npm test`. For coverage run `npm run test:coverage`. For production run `npm run build` and `npm run preview`.

The previous lockfile was removed because dependencies changed and npm access was unavailable when preparing this version. `npm install` will generate a new one; commit it for repeatable installs. Do not use `npm ci` until the new lockfile exists.

## Deployment
Upload the project to a Git repository. Import it into Vercel or Netlify, choose Vite, set Node 22, build command `npm run build` and output directory `dist`. Configure the optional VITE_APP_NAME and VITE_QUOTE_API_URL variables and deploy. Check direct navigation to /dashboard and /analytics. Neither provider has been connected or deployed by this project preparation.

## Capstone plan and acceptance checklist
1. Scope: local routine tracking with dashboard, weekly matrix, analytics, account switching, theme and export.
2. Implement and review component boundaries, derived metrics, routes and local persistence.
3. Run all nine automated test cases; investigate any failures. Verify manually: sign in with a demo email, add and complete a routine, search, check weekly matrix, open analytics, export, switch theme, reload, delete and sign out.
4. Profile dashboard interactions in React DevTools; compare component renders when searching versus changing a habit. Development StrictMode may intentionally invoke render logic twice.
5. Build and preview locally; then deploy to either provider and verify refresh/deep links.

## Review findings and limitations
- Removed a side effect from a state updater, improved toast timer cleanup, generated more collision-resistant routine IDs and guarded malformed JSON reads.
- Original authentication is a frontend demo, not real password verification or secure account isolation. Existing pricing/course content is illustrative, not a live commerce service. Local storage is not encrypted. This project is deployment-configured, not a security-audited production service.
- Jest UI tests run in jsdom, not a real browser. The quote widget is mocked for deterministic integration testing.
- New npm dependencies could not be downloaded in the preparation environment (DNS failure). Jest tests, browser runtime and production build have not been executed here. No passing test or performance claims are made.
