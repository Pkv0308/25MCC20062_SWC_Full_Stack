import { Hexagon, LayoutDashboard, BarChart2, FileText, Settings, X } from 'lucide-react';

const Sidebar = ({ isOpen, closeSidebar }) => {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      
      {/* Brand / Logo Area */}
      <div className="sidebar-brand">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Hexagon size={28} className="brand-icon" />
          <h2>DashUI</h2>
        </div>
        
        {/* Mobile Close Button (Hidden on Desktop) */}
        <button className="mobile-close-btn" onClick={closeSidebar}>
          <X size={24} />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-nav">
        <ul>
          {/* We trigger closeSidebar on every click so the menu auto-closes on mobile */}
          <li className="active" onClick={closeSidebar}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </li>
          <li onClick={closeSidebar}>
            <BarChart2 size={20} />
            <span>Analytics</span>
          </li>
          <li onClick={closeSidebar}>
            <FileText size={20} />
            <span>Reports</span>
          </li>
          <li onClick={closeSidebar}>
            <Settings size={20} />
            <span>Settings</span>
          </li>
        </ul>
      </nav>
      
    </aside>
  );
};

export default Sidebar;