import KpiCard from './KpiCard';
import { DollarSign, Users, ShoppingCart, Activity } from 'lucide-react';
import ChartsArea from './ChartsArea';

const Dashboard = () => {
  // 1. Array of mock data for our KPI cards
  const kpiData = [
    { id: 1, title: 'Total Revenue', value: '$45,231.00', trend: '+20.1% from last month', trendColor: '#10b981', Icon: DollarSign },
    { id: 2, title: 'Active Users', value: '2,405', trend: '+15.2% from last month', trendColor: '#10b981', Icon: Users },
    { id: 3, title: 'Total Sales', value: '1,234', trend: '-5.1% from last month', trendColor: '#ef4444', Icon: ShoppingCart },
    { id: 4, title: 'Conversion Rate', value: '4.23%', trend: '+1.2% from last month', trendColor: '#10b981', Icon: Activity },
  ];

  // 2. Array of mock data for our table
  const recentTransactions = [
    { id: '#TRX-9384', user: 'Alice Johnson', date: 'Oct 27, 2023', amount: '$1,250.00', status: 'Completed', statusClass: 'success' },
    { id: '#TRX-9385', user: 'Bob Smith', date: 'Oct 26, 2023', amount: '$840.00', status: 'Pending', statusClass: 'pending' },
    { id: '#TRX-9386', user: 'Charlie Davis', date: 'Oct 25, 2023', amount: '$320.50', status: 'Completed', statusClass: 'success' },
    { id: '#TRX-9387', user: 'Diana Evans', date: 'Oct 24, 2023', amount: '$4,100.00', status: 'Failed', statusClass: 'failed' },
  ];

  return (
    <main className="dashboard-content">
      
      {/* --- Dynamic KPI Cards --- */}
      <div className="kpi-cards">
        {kpiData.map((kpi) => (
          <KpiCard 
            key={kpi.id} // React needs a unique key when mapping arrays
            title={kpi.title}
            value={kpi.value}
            trend={kpi.trend}
            trendColor={kpi.trendColor}
            Icon={kpi.Icon}
          />
        ))}
      </div>

      {/* --- Dynamic Charts Area --- */}
      <ChartsArea />

      {/* --- Dynamic Data Table --- */}
      <div className="table-container">
        <h2 className="table-title">Recent Transactions</h2>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>User</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx) => (
                <tr key={tx.id} data-status={tx.statusClass}>
                  <td>{tx.id}</td>
                  <td>{tx.user}</td>
                  <td>{tx.date}</td>
                  <td>{tx.amount}</td>
                  <td>
                    <span className={`status-badge ${tx.statusClass}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </main>
  );
};

export default Dashboard;