# 💹 FinTrack — Finance Dashboard UI

> **Built by Ajay Kumar**

A premium, fully-featured Finance Dashboard built with React + Vite. Designed to track financial activity, understand spending patterns, and manage transactions — all with a beautiful glassmorphism dark UI.

---

## 🚀 Quick Start

```bash
# 1. Navigate to the Frontend folder
cd Frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Visit **http://localhost:5173** in your browser.

---

## ✨ Features

### Core
| Feature | Details |
|---|---|
| **Dashboard Overview** | KPI cards (Balance, Income, Expenses, Savings Rate) + Area chart + Donut chart |
| **Transactions Section** | Full table with search, filter by type/category/date, sort by any column |
| **Role-Based UI** | Admin: full CRUD. Viewer: read-only. Switch via header toggle |
| **Insights Section** | 6 insight cards, monthly bar chart, animated category ranking |
| **State Management** | Zustand store — transactions, filters, role, theme all persisted |

### Bonus (All Implemented ✅)
| Feature | Details |
|---|---|
| **Dark / Light Mode** | Toggle in header, persisted to localStorage |
| **localStorage Persistence** | Transactions & role survive page refreshes |
| **Mock API Simulation** | Animated loading screen on first visit |
| **Animations & Transitions** | Framer Motion — page transitions, staggered cards, modal slide-in |
| **Export CSV / JSON** | One-click export of filtered transactions |
| **Advanced Filtering** | Search, type, category, date range, sort direction |

---

## 🗂️ Project Structure

```
src/
├── data/
│   └── mockData.js          # 76 realistic transactions + category config
├── store/
│   └── useStore.js          # Zustand store (theme, role, transactions, filters)
├── hooks/
│   └── useTransactions.js   # Derived data hooks (filtered list, summaries, charts)
├── components/
│   ├── Layout/              # Sidebar, Header
│   ├── Dashboard/           # SummaryCards, BalanceTrend, SpendingDonut
│   ├── Transactions/        # FilterBar, TransactionRow, TransactionTable, AddEditModal
│   ├── Insights/            # InsightCards, MonthlyComparison, CategoryRanking
│   └── UI/                  # Badge, Skeleton, EmptyState, ExportButton
├── pages/
│   ├── DashboardPage.jsx
│   ├── TransactionsPage.jsx
│   └── InsightsPage.jsx
├── App.jsx                  # Root — layout, routing, theme, loading
├── index.css                # Full design system (tokens, components, responsive)
└── main.jsx
```

---

## 🛠️ Tech Stack

| Package | Purpose |
|---|---|
| `react` + `vite` | Framework & bundler |
| `zustand` | Global state management |
| `recharts` | Charts (area, bar, pie/donut) |
| `framer-motion` | Animations & transitions |
| `lucide-react` | Icon library |
| `date-fns` | Date formatting |

---

## 🎭 Role-Based UI

Switch roles via the **Admin / Viewer** toggle in the header:

- **Admin** — Can add, edit, and delete transactions. Full access.
- **Viewer** — Read-only. Add/Edit/Delete buttons are hidden.

Role selection is persisted to localStorage.

---

## 📊 Data

76 mock transactions spanning **October 2025 – March 2026** across 12 categories:

**Income:** Salary, Freelance, Investments, Bonus  
**Expense:** Food & Dining, Shopping, Transport, Entertainment, Healthcare, Utilities, Travel, Education

All data is computed live from transactions — charts, summaries, and insights all update when you add/edit/delete.

---

## 📱 Responsive Design

| Breakpoint | Layout |
|---|---|
| Desktop (> 1200px) | 4-column cards, sidebar visible, 2-column charts |
| Tablet (900–1200px) | 2-column cards, sidebar visible |
| Mobile (< 900px) | Full-width, sidebar hidden behind hamburger button |
| Small (< 600px) | Single-column layout, simplified table |

---

## 🏗️ State Management Approach

All state lives in a **single Zustand store** (`useStore.js`) with `persist` middleware:

- `transactions` — array of all transactions (CRUD operations)
- `filters` — search, type, categories, sort, date range
- `role` — 'admin' | 'viewer'
- `theme` — 'dark' | 'light'
- `activePage` — current view (state-based routing, no react-router needed)

Derived/computed data is extracted via custom hooks in `useTransactions.js` to keep components clean.
