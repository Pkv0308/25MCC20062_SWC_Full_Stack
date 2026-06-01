const KpiCard = ({ title, value, trend, trendColor, Icon }) => {
  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <span className="kpi-title">{title}</span>
        {/* We render the icon component passed as a prop */}
        <span className="kpi-icon"><Icon size={20} /></span>
      </div>
      <div className="kpi-content">
        <span>{value}</span>
        <span style={{ color: trendColor }}>{trend}</span>
      </div>
    </div>
  );
};

export default KpiCard;