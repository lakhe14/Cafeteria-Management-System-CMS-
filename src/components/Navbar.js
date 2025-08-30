import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
          <span className="brand-icon">🍽️</span>
          <span className="brand-text">CMS</span>
        </Link>

        {/* Mobile menu button */}
        <button 
          className="mobile-menu-button"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}></span>
        </button>

        {/* Navigation links */}
        <div className={`navbar-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="navbar-start">
            {user.role === 'admin' ? (
              <>
                <Link 
                  to="/" 
                  className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Admin Dashboard
                </Link>
                <Link 
                  to="/admin/menu" 
                  className={`navbar-link ${location.pathname === '/admin/menu' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Manage Menu
                </Link>
                <Link 
                  to="/admin/orders" 
                  className={`navbar-link ${location.pathname === '/admin/orders' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Manage Orders
                </Link>
                <Link 
                  to="/admin/staff" 
                  className={`navbar-link ${location.pathname === '/admin/staff' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Manage Staff
                </Link>
              </>
            ) : user.role === 'staff' ? (
              <>
                <Link 
                  to="/" 
                  className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/staff/menu" 
                  className={`navbar-link ${location.pathname === '/staff/menu' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Manage Menu
                </Link>
                <Link 
                  to="/staff/orders" 
                  className={`navbar-link ${location.pathname === '/staff/orders' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Manage Orders
                </Link>
              </>
            ) : (
              <>
                <Link 
                  to="/" 
                  className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/menu" 
                  className={`navbar-link ${location.pathname === '/menu' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Menu
                </Link>
                <Link 
                  to="/orders" 
                  className={`navbar-link ${location.pathname === '/orders' ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  My Orders
                </Link>
              </>
            )}
          </div>

          <div className="navbar-end">
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-role">{user.role}</span>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
