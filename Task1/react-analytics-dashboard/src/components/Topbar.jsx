import { Menu } from 'lucide-react';

const Topbar = ({ toggleSidebar }) => {
  return (
    <header className="topbar">
      {/* React uses onClick instead of standard HTML onclick */}
      <button className="hamburger-icon" onClick={toggleSidebar}>
        <Menu size={24} />
      </button>
      
      <input type="text" placeholder="Search..." className="search-bar" />
      <span className="profile-avatar"></span>
    </header>
  );
};

export default Topbar;