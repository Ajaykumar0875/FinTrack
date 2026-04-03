import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../data/mockData';

const defaultFilters = {
  search: '',
  type: 'all',       // 'all' | 'income' | 'expense'
  categories: [],    // string[]
  sortBy: 'date',    // 'date' | 'amount' | 'description'
  sortOrder: 'desc', // 'asc' | 'desc'
  dateFrom: '',
  dateTo: '',
  amountMin: '',
  amountMax: '',
};

const useStore = create(
  persist(
    (set) => ({
      // ── Theme ──────────────────────────────────────────────────────────────
      theme: 'dark',
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),

      // ── Role ───────────────────────────────────────────────────────────────
      role: 'admin', // 'admin' | 'viewer'
      setRole: (role) => set({ role }),

      // ── Navigation ─────────────────────────────────────────────────────────
      activePage: 'dashboard', // 'dashboard' | 'transactions' | 'insights'
      setActivePage: (page) => set({ activePage: page }),

      // ── Side bar mobile ────────────────────────────────────────────────────
      sidebarOpen: false,
      setSidebarOpen: (v) => set({ sidebarOpen: v }),

      // ── Transactions ───────────────────────────────────────────────────────
      transactions: mockTransactions,

      addTransaction: (tx) =>
        set((s) => ({
          transactions: [
            { ...tx, id: `t${Date.now()}` },
            ...s.transactions,
          ],
        })),

      editTransaction: (id, updates) =>
        set((s) => ({
          transactions: s.transactions.map((tx) =>
            tx.id === id ? { ...tx, ...updates } : tx
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((tx) => tx.id !== id),
        })),

      // ── Filters ────────────────────────────────────────────────────────────
      filters: defaultFilters,

      setFilter: (key, value) =>
        set((s) => ({ filters: { ...s.filters, [key]: value } })),

      clearFilters: () => set({ filters: defaultFilters }),

      // ── Loading (fake API simulation) ─────────────────────────────────────
      isLoading: true,
      setLoading: (v) => set({ isLoading: v }),

      // ── Toasts ────────────────────────────────────────────────────────────
      toasts: [],
      showToast: ({ type = 'success', title, message, duration = 4000 }) =>
        set((s) => ({
          toasts: [
            ...s.toasts,
            { id: Date.now() + Math.random(), type, title, message, duration },
          ],
        })),
      removeToast: (id) =>
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
    }),
    {
      name: 'fintrack-storage',
      partialize: (s) => ({
        theme: s.theme,
        role: s.role,
        transactions: s.transactions,
      }),
    }
  )
);

export default useStore;
