import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';

const AppLayout: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="app-layout">
      <Header onToggleSidebar={handleToggleSidebar} sidebarCollapsed={sidebarCollapsed} />
      <div className="app-layout__body">
        <Sidebar collapsed={sidebarCollapsed} />
        <main className={`app-layout__content ${sidebarCollapsed ? 'app-layout__content--collapsed' : ''}`}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
