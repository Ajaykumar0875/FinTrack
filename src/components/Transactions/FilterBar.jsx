import { Search, SlidersHorizontal, X } from 'lucide-react';
import useStore from '../../store/useStore';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../data/mockData';

export default function FilterBar() {
  const { filters, setFilter, clearFilters } = useStore();
  const { search, type, sortBy, sortOrder, dateFrom, dateTo } = filters;

  const hasActive = search || type !== 'all' || sortBy !== 'date' || dateFrom || dateTo || filters.categories.length > 0;

  return (
    <div className="filter-bar">
      {/* Search */}
      <div className="search-wrap">
        <Search className="search-icon" size={15} />
        <input
          className="search-input"
          placeholder="Search transactions…"
          value={search}
          onChange={(e) => setFilter('search', e.target.value)}
        />
      </div>

      {/* Type */}
      <select
        className="filter-select"
        value={type}
        onChange={(e) => setFilter('type', e.target.value)}
        style={{ minWidth: 110 }}
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Category */}
      <select
        className="filter-select"
        value={filters.categories[0] || ''}
        onChange={(e) => setFilter('categories', e.target.value ? [e.target.value] : [])}
        style={{ minWidth: 140 }}
      >
        <option value="">All Categories</option>
        <optgroup label="Income">
          {INCOME_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </optgroup>
        <optgroup label="Expense">
          {EXPENSE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </optgroup>
      </select>

      {/* Date From */}
      <input
        type="date"
        className="filter-date-input"
        value={dateFrom}
        onChange={(e) => setFilter('dateFrom', e.target.value)}
        title="From date"
      />

      {/* Date To */}
      <input
        type="date"
        className="filter-date-input"
        value={dateTo}
        onChange={(e) => setFilter('dateTo', e.target.value)}
        title="To date"
      />

      {/* Sort */}
      <select
        className="filter-select"
        value={`${sortBy}:${sortOrder}`}
        onChange={(e) => {
          const [by, order] = e.target.value.split(':');
          setFilter('sortBy', by);
          setFilter('sortOrder', order);
        }}
        style={{ minWidth: 150 }}
      >
        <option value="date:desc">Date: Newest</option>
        <option value="date:asc">Date: Oldest</option>
        <option value="amount:desc">Amount: High–Low</option>
        <option value="amount:asc">Amount: Low–High</option>
        <option value="description:asc">Name: A–Z</option>
      </select>

      {/* Clear */}
      {hasActive && (
        <button className="btn btn-ghost btn-sm" onClick={clearFilters} title="Clear filters">
          <X size={13} />
          Clear
        </button>
      )}
    </div>
  );
}
