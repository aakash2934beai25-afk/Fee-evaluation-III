import { memo } from 'react';
import { config } from '../config/appConfig';
import { Link, NavLink } from 'react-router-dom';
import { LogoIcon, LockIcon, SunIcon, MoonIcon } from './Icons';

export const Navbar = memo(({ user, theme, onToggleTheme, onLogout }) => (
  <nav className="navbar">
    <Link to="/" className="nav-brand">
      <LogoIcon />
      <span>{config.appName}</span>
    </Link>

    <div className="nav-links">
      <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Home</NavLink>
      <NavLink to="/pricing" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Pricing & Courses</NavLink>
      <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Dashboard {!user && <LockIcon />}</NavLink>
      <NavLink to="/matrix" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Weekly Matrix {!user && <LockIcon />}</NavLink>
      <NavLink to="/analytics" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>Analytics {!user && <LockIcon />}</NavLink>
    </div>

    <div className="nav-actions">
      <button className="btn-icon" aria-label="Toggle theme" onClick={onToggleTheme}>
        {theme === 'light' ? <MoonIcon /> : <SunIcon />}
      </button>
      {user ? (
        <button className="btn btn-outline" onClick={onLogout}>Sign Out ({user.name})</button>
      ) : (
        <Link to="/login" className="btn btn-primary">Sign In</Link>
      )}
    </div>
  </nav>
));