// src/components/common/Header/Header.jsx
import React from 'react';
import { Menu, Bell, User } from 'lucide-react';
import './Header.css';

const Header = ({ onMenuToggle }) => {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onMenuToggle}>
          <Menu size={24} />
        </button>
        <div className="school-info">
          <h2>SpeakGenie Admin Panel</h2>
          <span className="school-name">Greenwood Elementary School</span>
        </div>
      </div>
      
      <div className="header-right">
        <button className="notification-btn">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>
        
        <div className="user-profile">
          <div className="user-avatar">
            <User size={20} />
          </div>
          <div className="user-info">
            <span className="user-name">School Admin</span>
            <span className="user-role">Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
