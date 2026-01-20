import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import './AppLayout.scss';

const AppLayout: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="app-layout">
      {!sidebarCollapsed && <Sidebar />}
      <div className={`app-layout__main ${sidebarCollapsed ? 'app-layout__main--collapsed' : ''}`}>
        <Header onToggleSidebar={handleToggleSidebar} sidebarCollapsed={sidebarCollapsed} />
        <main className="app-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
