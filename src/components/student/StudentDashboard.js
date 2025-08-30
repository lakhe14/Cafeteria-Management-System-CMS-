import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useOrder } from '../../contexts/OrderContext';
import { useMenu } from '../../contexts/MenuContext';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const { user } = useAuth();
  const { getOrdersByUserId, getOrderStats } = useOrder();
  const { getPopularItems, getAvailableItems } = useMenu();
  
  const [activeTab, setActiveTab] = useState('overview');

  const userOrders = getOrdersByUserId(user.id);
  const stats = getOrderStats();
  const popularItems = getPopularItems();
  const availableItems = getAvailableItems();

  // Calculate user-specific stats
  const userStats = {
    totalOrders: userOrders.length,
    completedOrders: userOrders.filter(order => order.status === 'completed').length,
    pendingOrders: userOrders.filter(order => ['pending', 'preparing'].includes(order.status)).length,
    totalSpent: userOrders.filter(order => order.isPaid).reduce((total, order) => total + order.totalAmount, 0)
  };

  const currentOrders = userOrders.filter(order => 
    ['pending', 'preparing', 'ready'].includes(order.status)
  );

  const recentOrders = userOrders
    .filter(order => order.status === 'completed')
    .slice(0, 3);

  const renderOverview = () => (
    <>
      {/* Statistics Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{userStats.totalOrders}</div>
          <div className="stat-label">Total Orders</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{userStats.completedOrders}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{userStats.pendingOrders}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card">
                      <div className="stat-number">NPR {userStats.totalSpent.toFixed(2)}</div>
          <div className="stat-label">Total Spent</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <Link to="/menu" className="btn btn-primary">
            🍽️ Browse Menu
          </Link>
          <Link to="/orders" className="btn btn-success">
            📋 View Orders
          </Link>
          <button className="btn btn-secondary">
            💳 Payment History
          </button>
        </div>
      </div>

      {/* Current Orders */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2>Current Orders</h2>
          <Link to="/orders" className="view-all-link">View All</Link>
        </div>
        
        {currentOrders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🍽️</div>
            <h3>No Active Orders</h3>
            <p>Ready to order? Browse our delicious menu!</p>
            <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
          </div>
        ) : (
          <div className="orders-preview">
            {currentOrders.map(order => (
              <div key={order.id} className="order-preview-card">
                <div className="order-header">
                  <span className="order-id">#{order.id}</span>
                  <span className={`status-badge status-${order.status}`}>
                    {order.status}
                  </span>
                </div>
                <div className="order-details">
                  <p>{order.items.length} items • NPR {order.totalAmount.toFixed(2)}</p>
                  <p className="order-time">
                    Ordered: {new Date(order.orderDate).toLocaleTimeString()}
                  </p>
                  {order.specialInstructions && (
                    <p className="special-instructions">
                      <em>"{order.specialInstructions}"</em>
                    </p>
                  )}
                </div>
                <Link to={`/orders`} className="btn btn-small btn-primary">
                  Track
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Popular Items */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2>Popular Items</h2>
          <Link to="/menu" className="view-all-link">Browse Menu</Link>
        </div>
        
        <div className="popular-items">
          {popularItems.slice(0, 6).map((item, index) => (
            <div key={index} className="popular-item-card">
              <div className="item-rank">#{index + 1}</div>
              <div className="item-info">
                <h4>{item.name}</h4>
                <p>{item.count} orders</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );

  const renderOrders = () => (
    <div className="dashboard-section">
      <div className="section-header">
        <h2>Recent Orders</h2>
        <Link to="/orders" className="view-all-link">View All</Link>
      </div>
      
      {recentOrders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h3>No Order History</h3>
          <p>Start ordering to see your history here!</p>
        </div>
      ) : (
        <div className="recent-orders">
          {recentOrders.map(order => (
            <div key={order.id} className="order-history-card">
              <div className="order-history-header">
                <span className="order-id">#{order.id}</span>
                <span className="order-date">
                  {new Date(order.orderDate).toLocaleDateString()}
                </span>
                <span className="order-status completed">Completed</span>
              </div>
              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">x{item.quantity}</span>
                    <span className="item-price">NPR {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="order-summary">
                <div className="order-total">
                  <strong>Total: NPR {order.totalAmount.toFixed(2)}</strong>
                </div>
                <div className="order-payment">
                  <span className={`payment-status ${order.isPaid ? 'paid' : 'unpaid'}`}>
                    {order.isPaid ? 'Paid' : 'Unpaid'}
                  </span>
                  {order.paymentMethod && (
                    <span className="payment-method">({order.paymentMethod})</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderProfile = () => (
    <div className="dashboard-section">
      <div className="section-header">
        <h2>Profile Information</h2>
      </div>
      
      <div className="profile-info">
        <div className="profile-field">
          <label>Full Name:</label>
          <span>{user.name}</span>
        </div>
        <div className="profile-field">
          <label>Username:</label>
          <span>{user.username}</span>
        </div>
        <div className="profile-field">
          <label>Email:</label>
          <span>{user.email}</span>
        </div>
        <div className="profile-field">
          <label>Role:</label>
          <span className="role-badge">{user.role}</span>
        </div>
        <div className="profile-field">
          <label>Member Since:</label>
          <span>January 2024</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="student-dashboard">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>Student Dashboard</h1>
          <p>Welcome back, {user.name}! Track your orders and discover delicious food.</p>
        </div>
      </div>

      <div className="container">
        {/* Tab Navigation */}
        <div className="dashboard-tabs">
          <button
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            className={`tab-button ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Order History
          </button>
          <button
            className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Profile
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'orders' && renderOrders()}
          {activeTab === 'profile' && renderProfile()}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
