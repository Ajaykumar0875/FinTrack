import RoleBanner from '../components/UI/RoleBanner';
import InsightCards from '../components/Insights/InsightCards';
import MonthlyComparison from '../components/Insights/MonthlyComparison';
import CategoryRanking from '../components/Insights/CategoryRanking';

export default function InsightsPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-heading">Financial Insights</h1>
          <p className="page-desc">Understand your spending patterns and financial health.</p>
        </div>
      </div>

      <RoleBanner />

      {/* Key Insight Cards */}
      <InsightCards />

      {/* Charts */}
      <div className="grid-2" style={{ gap: 16 }}>
        <MonthlyComparison />
        <CategoryRanking />
      </div>
    </>
  );
}
