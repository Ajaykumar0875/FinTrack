import { useEffect, useRef } from 'react';
import useStore from './store/useStore';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import InsightsPage from './pages/InsightsPage';
import ToastContainer from './components/UI/ToastContainer';
import { AnimatePresence, motion } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

function LoaderScreen() {
  return (
    <div className="loader-overlay">
      <div className="loader-logo">💹</div>
      <div className="loader-brand">FinTrack</div>
      <div className="loader-bar-wrap">
        <div className="loader-bar" />
      </div>
    </div>
  );
}

export default function App() {
  const {
    theme, activePage, isLoading, setLoading,
    sidebarOpen, setSidebarOpen,
    role, showToast,
  } = useStore();

  const welcomeSent = useRef(false);

  // Apply theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Simulate async data fetch
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, [setLoading]);

  // Welcome toast once after loading finishes
  useEffect(() => {
    if (!isLoading && !welcomeSent.current) {
      welcomeSent.current = true;
      setTimeout(() => {
        if (role === 'admin') {
          showToast({
            type: 'welcome',
            title: 'Welcome back, Ajay! 👋',
            message: 'Your financial dashboard is ready. Here\'s your latest overview.',
            duration: 5000,
          });
        } else {
          showToast({
            type: 'info',
            title: 'Viewing as Guest',
            message: 'You have read-only access. Switch to Admin to make changes.',
            duration: 5000,
          });
        }
      }, 400);
    }
  }, [isLoading, role, showToast]);

  if (isLoading) return <LoaderScreen />;

  const pages = {
    dashboard:    <DashboardPage />,
    transactions: <TransactionsPage />,
    insights:     <InsightsPage />,
  };

  return (
    <div className={`app-wrapper${sidebarOpen ? ' sidebar-open' : ''}`}>
      {/* Sidebar overlay — visible on mobile, hidden via CSS on desktop */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <Sidebar />

      <div className="main-area">
        <Header />
        <main className="page-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {pages[activePage]}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Toast notifications — always on top */}
      <ToastContainer />
    </div>
  );
}
