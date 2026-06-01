import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

// 1. Register the Chart.js elements we need
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Filler
);

// Global settings to match our CSS variables
ChartJS.defaults.font.family = "'Inter', sans-serif";
ChartJS.defaults.color = '#6b7280';

const ChartsArea = () => {
  // --- Revenue Bar Chart Config ---
  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue ($)',
        data: [12000, 19000, 15000, 22000, 18000, 25000],
        backgroundColor: '#2563eb',
        borderRadius: 4,
      },
    ],
  };

  const revenueOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: '#e5e7eb' } },
      x: { grid: { display: false } },
    },
  };

  // --- User Growth Line Chart Config ---
  const userGrowthData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Active Users',
        data: [500, 800, 750, 1100, 1000, 1500],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const userGrowthOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: '#e5e7eb' } },
      x: { grid: { display: false } },
    },
  };

  return (
    <div className="charts-grid">
      
      <div className="chart-container">
        <h3 className="chart-title">Revenue Overview</h3>
        {/* React component replacing the canvas tag */}
        <Bar data={revenueData} options={revenueOptions} />
      </div>

      <div className="chart-container">
        <h3 className="chart-title">User Growth</h3>
        {/* React component replacing the canvas tag */}
        <Line data={userGrowthData} options={userGrowthOptions} />
      </div>

    </div>
  );
};

export default ChartsArea;