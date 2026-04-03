import useStore from '../store/useStore';

export function useTransactions() {
  const { transactions, filters } = useStore();
  const { search, type, categories, sortBy, sortOrder, dateFrom, dateTo, amountMin, amountMax } = filters;

  let result = [...transactions];

  // Search filter
  if (search.trim()) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  // Type filter
  if (type !== 'all') {
    result = result.filter((t) => t.type === type);
  }

  // Category multi-select
  if (categories.length > 0) {
    result = result.filter((t) => categories.includes(t.category));
  }

  // Date range
  if (dateFrom) {
    result = result.filter((t) => t.date >= dateFrom);
  }
  if (dateTo) {
    result = result.filter((t) => t.date <= dateTo);
  }

  // Amount range
  if (amountMin !== '') {
    result = result.filter((t) => t.amount >= parseFloat(amountMin));
  }
  if (amountMax !== '') {
    result = result.filter((t) => t.amount <= parseFloat(amountMax));
  }

  // Sort
  result.sort((a, b) => {
    let cmp = 0;
    if (sortBy === 'date')        cmp = a.date.localeCompare(b.date);
    else if (sortBy === 'amount') cmp = a.amount - b.amount;
    else if (sortBy === 'description') cmp = a.description.localeCompare(b.description);
    return sortOrder === 'asc' ? cmp : -cmp;
  });

  return result;
}

// ── Summary helpers (over all persisted transactions) ──────────────────────
export function useSummary() {
  const { transactions } = useStore();
  const income  = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;
  const savingsRate = income > 0 ? ((income - expense) / income) * 100 : 0;
  return { income, expense, balance, savingsRate };
}

// ── Monthly summaries for charts ──────────────────────────────────────────
export function useMonthlyData() {
  const { transactions } = useStore();
  const months = ['2025-10', '2025-11', '2025-12', '2026-01', '2026-02', '2026-03'];
  const labels  = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];

  let running = 8000; // starting balance
  return months.map((m, i) => {
    const slice = transactions.filter((t) => t.date.startsWith(m));
    const income  = slice.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = slice.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    running += income - expense;
    return { month: labels[i], income, expense, balance: Math.round(running) };
  });
}

// ── Spending by category ─────────────────────────────────────────────────
export function useCategoryBreakdown() {
  const { transactions } = useStore();
  const expenses = transactions.filter((t) => t.type === 'expense');
  const map = {};
  expenses.forEach((t) => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    .sort((a, b) => b.value - a.value);
}
