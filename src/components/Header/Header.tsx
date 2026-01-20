import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import HomeIcon from '@mui/icons-material/Home';
import MessageIcon from '@mui/icons-material/Message';
import NotificationsIcon from '@mui/icons-material/Notifications';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import './Header.scss';

interface HeaderProps {
  onToggleSidebar?: () => void;
  sidebarCollapsed?: boolean;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar, sidebarCollapsed = false }) => {
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="header">
      <div className="header__left">
        <div className="header__logo" onClick={() => navigate('/dashboard')}>
          <div className="header__logo-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="6" r="3" fill="white"/>
              <path d="M5 18C5 14 7 12 10 12C13 12 15 14 15 18" stroke="white" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div className="header__logo-text">
            <span>DIKSHA</span>
            <span>COURSES</span>
          </div>
        </div>
        <button 
          className="header__toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <ChevronLeftIcon />
        </button>
      </div>

      <div className="header__right">
        <button className="header__icon-btn" aria-label="Search">
          <SearchIcon />
        </button>

        <button className="header__icon-btn header__lang-btn" aria-label="Language">
          <span className="header__lang-text">अ</span>
          <span className="header__lang-text">A</span>
        </button>

        <button className="header__icon-btn header__messages-btn" aria-label="Messages">
          <MessageIcon />
          <span className="header__badge">14</span>
        </button>

        <button className="header__icon-btn header__notifications-btn" aria-label="Notifications">
          <NotificationsIcon />
          <span className="header__badge">14</span>
        </button>

        <button 
          className="header__home-btn"
          onClick={() => navigate('/dashboard')}
          aria-label="Home"
        >
          <HomeIcon />
          <span>Home</span>
        </button>

        <div 
          className="header__user"
          onMouseEnter={() => setShowUserMenu(true)}
          onMouseLeave={() => setShowUserMenu(false)}
        >
          <button className="header__user-btn" aria-label="User menu">
            <div className="header__user-avatar"></div>
            <KeyboardArrowDownIcon className="header__user-arrow" />
          </button>
          {showUserMenu && (
            <div className="header__user-menu">
              <div className="header__user-menu-item">Profile</div>
              <div className="header__user-menu-item">Settings</div>
              <div className="header__user-menu-item">Logout</div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
