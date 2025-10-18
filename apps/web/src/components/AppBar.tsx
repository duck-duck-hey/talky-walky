import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import './AppBar.css';

const AppBar: React.FC = () => {
  return (
    <header className="app-bar">
      <Link to="/" className="brand">
        {/* Placeholder for logo */}
        <div className="logo"></div>
        <h1 className="title">Talky-Wolky</h1>
      </Link>
      <nav className="actions">
        <button className="icon-button" aria-label="Search">
          <Icon name="search" />
        </button>
        <Link to="/settings" className="icon-button" aria-label="Settings">
          <Icon name="settings" />
        </Link>
        <button className="icon-button" aria-label="Profile">
          <Icon name="person" />
        </button>
      </nav>
    </header>
  );
};

export default AppBar;