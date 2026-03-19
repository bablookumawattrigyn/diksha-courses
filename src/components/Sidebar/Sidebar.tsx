import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

interface SidebarProps {
  collapsed?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed = false }) => {
  const location = useLocation();

  const navItems: NavItem[] = [
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { path: '/my-learning', label: 'My Learning', icon: 'book_ribbon' },
    { path: '/explore-courses', label: 'Explore Courses', icon: 'import_contacts' },
  ];

  const isActive = (path: string) => {
    const myLearningAliases = new Set([
      '/check-your-knowledge',
      '/chapter-mock-test',
      '/mock-test-submitted',
      '/detailed-test-summary',
    ]);

    if (path === '/my-learning' && myLearningAliases.has(location.pathname)) return true;
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
      <nav className="sidebar__nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={`sidebar__nav-item ${isActive(item.path) ? 'sidebar__nav-item--active' : ''}`}
          >
            <span className="sidebar__nav-icon material-symbols-outlined side-icon micon-{item.icon}">{item.icon}</span>
            <span className="sidebar__nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar__footer">
        <img src={require('../../assets/images/img_sidebar.png')} alt="" className="img-fluid" />
      </div>
    </aside>
  );
};

export default Sidebar;
