import { useState } from 'react';
import { Plus, ChevronUp, ChevronDown } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import useStore from '../../store/useStore';
import { useTransactions } from '../../hooks/useTransactions';
import FilterBar from './FilterBar';
import TransactionRow from './TransactionRow';
import AddEditModal from './AddEditModal';
import EmptyState from '../UI/EmptyState';
import ExportButton from '../UI/ExportButton';

export default function TransactionTable() {
  const {
    role,
    addTransaction, editTransaction, deleteTransaction,
    setFilter, filters,
    showToast,
  } = useStore();
  const transactions = useTransactions();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]     = useState(null);

  const isAdmin = role === 'admin';

  const handleEdit   = (tx) => { setEditing(tx); setModalOpen(true); };
  const handleAdd    = ()   => { setEditing(null); setModalOpen(true); };

  const handleSave = (form) => {
    if (editing) {
      editTransaction(editing.id, form);
      showToast({
        type: 'success',
        title: 'Transaction Updated ✓',
        message: `"${form.description}" has been saved successfully.`,
      });
    } else {
      addTransaction(form);
      showToast({
        type: 'success',
        title: 'Transaction Added ✓',
        message: `"${form.description}" has been recorded successfully.`,
      });
    }
  };

  const handleDelete = (id) => {
    const tx = transactions.find((t) => t.id === id);
    if (window.confirm('Delete this transaction?')) {
      deleteTransaction(id);
      showToast({
        type: 'warning',
        title: 'Transaction Deleted',
        message: tx ? `"${tx.description}" was removed.` : 'Transaction removed.',
        duration: 3000,
      });
    }
  };

  const handleSort = (col) => {
    if (filters.sortBy === col) {
      setFilter('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setFilter('sortBy', col);
      setFilter('sortOrder', 'desc');
    }
  };

  const SortIcon = ({ col }) => {
    if (filters.sortBy !== col) return null;
    return filters.sortOrder === 'asc'
      ? <ChevronUp size={12} className="sort-icon" />
      : <ChevronDown size={12} className="sort-icon" />;
  };

  return (
    <div className="transactions-container">
      <FilterBar />

      <div className="tx-table-wrap">
        <div className="tx-table-header">
          <div>
            <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>
              Transactions
            </span>
            <span className="tx-count" style={{ marginLeft: 10 }}>
              {transactions.length} result{transactions.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <ExportButton data={transactions} filename="transactions" />
            {isAdmin && (
              <button className="btn btn-primary btn-sm" onClick={handleAdd}>
                <Plus size={14} />
                Add Transaction
              </button>
            )}
          </div>
        </div>

        {transactions.length === 0 ? (
          <EmptyState
            icon="🔍"
            title="No transactions found"
            description="Try adjusting your search or filters."
          />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="tx-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort('description')} className={filters.sortBy === 'description' ? 'sorted' : ''}>
                    Transaction <SortIcon col="description" />
                  </th>
                  <th onClick={() => handleSort('date')} className={filters.sortBy === 'date' ? 'sorted' : ''}>
                    Date <SortIcon col="date" />
                  </th>
                  <th>Category</th>
                  <th>Type</th>
                  <th onClick={() => handleSort('amount')} className={filters.sortBy === 'amount' ? 'sorted' : ''}>
                    Amount <SortIcon col="amount" />
                  </th>
                  <th>{isAdmin ? 'Actions' : ''}</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="popLayout">
                  {transactions.map((tx, i) => (
                    <TransactionRow
                      key={tx.id}
                      tx={tx}
                      index={i}
                      isAdmin={isAdmin}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AddEditModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        existing={editing}
      />
    </div>
  );
}
