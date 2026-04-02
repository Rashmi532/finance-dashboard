# Finance Dashboard UI

This is a simple, responsive finance dashboard built with React + Vite. It demonstrates dashboard overview KPIs, time and categorical visualizations, transactions browsing with filtering/search/sort, basic role-based UI (Viewer/Admin), insights, and lightweight state management with Zustand.

## Features

- Summary cards: Total Balance, Income, Expenses
- Visualizations:
  - Line chart for 6-month trend (Balance, Income, Expenses)
  - Doughnut chart for spending by category
- Transactions:
  - Table with search, filter by type/category
  - Sort by date/amount (asc/desc)
  - Admin role can add/edit/delete transactions
- Insights:
  - Highest spending category
  - Monthly expense comparison (this vs previous month)
- State Management: Zustand store with mock seed data
- Responsive layout and empty state handling
- Optional dark toggle (visual preference)

## Tech Stack

- React + Vite
- Zustand
- Chart.js + react-chartjs-2
- Plain CSS

## Getting Started

1) Install dependencies:
```
npm install
```

2) Run in dev:
```
npm run dev
```

3) Build for production:
```
npm run build
```

## How it meets the requirements

- Dashboard Overview:
  - `SummaryCards` shows balance, income, and expenses.
  - `Charts` includes a time-based line chart and a categorical doughnut chart.
- Transactions Section:
  - `Transactions` renders a searchable, filterable, and sortable table.
  - Admin can add/edit/delete via modal.
- Basic Role-Based UI:
  - `RoleSwitcher` toggles Viewer/Admin; Admin unlocks edit controls.
- Insights Section:
  - `Insights` shows the top spending category and monthly comparison.
- State Management:
  - `useFinanceStore` (Zustand) handles transactions, filters, role, dark toggle, and derived selectors.
- UI/UX:
  - Responsive CSS, sensible defaults, and empty states.

## Structure

- `src/store/useFinanceStore.js`: Centralized state and derived helpers
- `src/components/RoleSwitcher.jsx`: Role and theme controls
- `src/components/SummaryCards.jsx`: KPI cards
- `src/components/Charts.jsx`: Trend and category charts
- `src/components/Transactions.jsx`: Data table, search/filter/sort, CRUD (admin)
- `src/components/AddEditTransactionModal.jsx`: Modal form
- `src/components/Insights.jsx`: Insights panel
- `src/App.jsx`: Composition of the dashboard

## Notes and Assumptions

- All data is generated on the client with a simple mock seeding function.
- Currency is displayed in USD for demonstration.
- Dark mode toggle is a simple UI preference flag; the base template also respects OS theme via `prefers-color-scheme`.

## Possible Enhancements

- Persist data to LocalStorage
- Import/export CSV/JSON
- More advanced filters and grouping
- Animations for table changes
- Dedicated light/dark variable themes

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
