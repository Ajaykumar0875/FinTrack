import RoleBanner from '../components/UI/RoleBanner';
import TransactionTable from '../components/Transactions/TransactionTable';

export default function TransactionsPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-heading">Transactions</h1>
          <p className="page-desc">Search, filter, sort and manage all your financial activity.</p>
        </div>
      </div>
      <RoleBanner />
      <TransactionTable />
    </>
  );
}
