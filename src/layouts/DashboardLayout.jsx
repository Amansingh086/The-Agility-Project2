import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, Settings, User, LogOut } from 'lucide-react';

export default function DashboardLayout() {
  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>MyApp</h2>
        </div>
        <nav className="sidebar-nav">
          <NavLink to="/dashboard" end className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <LayoutDashboard size={20} />
            <span>Dashboard Home</span>
          </NavLink>
          <NavLink to="/dashboard/page1" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <FileText size={20} />
            <span>Page 1</span>
          </NavLink>
          <NavLink to="/dashboard/page2" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Settings size={20} />
            <span>Page 2</span>
          </NavLink>
          <NavLink to="/dashboard/page3" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <User size={20} />
            <span>Page 3</span>
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <NavLink to="/" className="nav-item logout">
            <LogOut size={20} />
            <span>Logout</span>
          </NavLink>
        </div>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
