import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '../../data/mockData';

const EMPTY = { description: '', amount: '', date: '', type: 'expense', category: 'Food & Dining' };

export default function AddEditModal({ isOpen, onClose, onSave, existing }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setForm(existing
        ? { ...existing, amount: String(existing.amount) }
        : { ...EMPTY, date: new Date().toISOString().split('T')[0] }
      );
      setErrors({});
    }
  }, [isOpen, existing]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.description.trim())     e.description = 'Required';
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) e.amount = 'Enter a valid amount';
    if (!form.date)                   e.date = 'Required';
    if (!form.category)               e.category = 'Required';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({ ...form, amount: parseFloat(form.amount) });
    onClose();
  };


  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            className="modal"
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <div className="modal-header">
              <h2 className="modal-title">{existing ? 'Edit Transaction' : 'Add Transaction'}</h2>
              <button className="modal-close" onClick={onClose}><X size={15} /></button>
            </div>

            {/* Type toggle */}
            <div className="form-group">
              <label className="form-label">Type</label>
              <div style={{ display: 'flex', gap: 0, background: 'var(--bg-base)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                {['income', 'expense'].map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      set('type', t);
                      set('category', t === 'income' ? 'Salary' : 'Food & Dining');
                    }}
                    style={{
                      flex: 1, padding: '8px',
                      fontSize: 13, fontWeight: 600,
                      border: 'none', cursor: 'pointer',
                      background: form.type === t
                        ? (t === 'income' ? 'var(--success-dim)' : 'var(--danger-dim)')
                        : 'transparent',
                      color: form.type === t
                        ? (t === 'income' ? 'var(--success)' : 'var(--danger)')
                        : 'var(--text-muted)',
                      transition: 'all 0.2s',
                      textTransform: 'capitalize',
                    }}
                  >
                    {t === 'income' ? '↑' : '↓'} {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-row">
              {/* Amount */}
              <div className="form-group">
                <label className="form-label">Amount (₹)</label>
                <input
                  className="form-input"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => set('amount', e.target.value)}
                />
                {errors.amount && <div style={{ color: 'var(--danger)', fontSize: 11, marginTop: 4 }}>{errors.amount}</div>}
              </div>

              {/* Date */}
              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  className="form-input"
                  type="date"
                  value={form.date}
                  onChange={(e) => set('date', e.target.value)}
                />
                {errors.date && <div style={{ color: 'var(--danger)', fontSize: 11, marginTop: 4 }}>{errors.date}</div>}
              </div>
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label">Description</label>
              <input
                className="form-input"
                placeholder="e.g. Netflix Subscription"
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
              />
              {errors.description && <div style={{ color: 'var(--danger)', fontSize: 11, marginTop: 4 }}>{errors.description}</div>}
            </div>

            {/* Category */}
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
              >
                {(form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>
                {existing ? 'Save Changes' : 'Add Transaction'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
