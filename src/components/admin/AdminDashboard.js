import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useOrder } from '../../contexts/OrderContext';
import { useMenu } from '../../contexts/MenuContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, addStaffMember, getAllUsers } = useAuth();
  const { getOrderStats, getPendingOrders, getMostOrderedItems, getTodayOrders } = useOrder();
  const { getAvailableItems } = useMenu();
  
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [staffFormData, setStaffFormData] = useState({
    username: '',
    password: '',
    name: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const stats = getOrderStats();
  const pendingOrders = getPendingOrders();
  const popularItems = getMostOrderedItems();
  const todayOrders = getTodayOrders();
  const availableItems = getAvailableItems();
  const allUsers = getAllUsers();

  const handleStaffFormChange = (e) => {
    const { name, value } = e.target;
    setStaffFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddStaff = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await addStaffMember(staffFormData);
      setSuccess('Staff member added successfully!');
      setStaffFormData({
        username: '',
        password: '',
        name: '',
        email: ''
      });
      setShowAddStaff(false);
    } catch (err) {
      setError(err.message || 'Failed to add staff member');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-dashboard">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {user.name}! Manage your cafeteria system and staff.</p>
        </div>
      </div>

      <div className="container">
        {/* Statistics Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{stats.totalOrders}</div>
            <div className="stat-label">Total Orders</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.pendingOrders}</div>
            <div className="stat-label">Pending Orders</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">NPR {stats.totalSales.toFixed(2)}</div>
            <div className="stat-label">Total Sales</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{allUsers.length}</div>
            <div className="stat-label">Total Staff</div>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="admin-actions">
          <h2>Administrative Actions</h2>
          <div className="action-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => setShowAddStaff(true)}
            >
              👥 Add New Staff
            </button>
            <Link to="/admin/staff" className="btn btn-secondary">
              📋 Manage Staff
            </Link>
            <Link to="/admin/menu" className="btn btn-success">
              📝 Manage Menu
            </Link>
            <Link to="/admin/orders" className="btn btn-info">
              📊 View All Orders
            </Link>
          </div>
        </div>

        {/* Staff Management */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Staff Management</h2>
            <button 
              className="btn btn-primary"
              onClick={() => setShowAddStaff(true)}
            >
              ➕ Add Staff
            </button>
          </div>
          
          <div className="staff-list">
            {allUsers.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">👥</div>
                <h3>No Staff Members</h3>
                <p>Add your first staff member to get started!</p>
              </div>
            ) : (
              <div className="staff-grid">
                {allUsers.map(user => (
                  <div key={user.id} className="staff-card">
                    <div className="staff-avatar">
                      {user.role === 'staff' ? '👨‍💼' : '👨‍🎓'}
                    </div>
                    <div className="staff-info">
                      <h4>{user.name}</h4>
                      <p className="staff-username">@{user.username}</p>
                      <p className="staff-email">{user.email}</p>
                      <span className={`role-badge role-${user.role}`}>
                        {user.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Pending Orders */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Pending Orders</h2>
            <Link to="/admin/orders" className="view-all-link">View All</Link>
          </div>
          
          {pendingOrders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">✅</div>
              <h3>No Pending Orders</h3>
              <p>All orders have been processed!</p>
            </div>
          ) : (
            <div className="orders-preview">
              {pendingOrders.slice(0, 5).map(order => (
                <div key={order.id} className="order-preview-card">
                  <div className="order-header">
                    <span className="order-id">#{order.id}</span>
                    <span className={`status-badge status-${order.status}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="order-details">
                    <p><strong>{order.userName}</strong></p>
                    <p>{order.items.length} items • NPR {order.totalAmount.toFixed(2)}</p>
                    <p className="order-time">
                      {new Date(order.orderDate).toLocaleTimeString()}
                    </p>
                  </div>
                  <Link to={`/admin/orders`} className="btn btn-small btn-primary">
                    Process
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Popular Items */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Most Popular Items</h2>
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

        {/* Add Staff Modal */}
        {showAddStaff && (
          <div className="modal-overlay" onClick={() => setShowAddStaff(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Add New Staff Member</h2>
                <button className="close-button" onClick={() => setShowAddStaff(false)}>×</button>
              </div>

              {error && (
                <div className="alert alert-error">
                  {error}
                </div>
              )}

              {success && (
                <div className="alert alert-success">
                  {success}
                </div>
              )}

              <form onSubmit={handleAddStaff} className="add-staff-form">
                <div className="form-group">
                  <label htmlFor="username" className="form-label">
                    Username *
                  </label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={staffFormData.username}
                    onChange={handleStaffFormChange}
                    className="form-input"
                    placeholder="Enter username"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password" className="form-label">
                    Password *
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={staffFormData.password}
                    onChange={handleStaffFormChange}
                    className="form-input"
                    placeholder="Enter password"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={staffFormData.name}
                    onChange={handleStaffFormChange}
                    className="form-input"
                    placeholder="Enter full name"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={staffFormData.email}
                    onChange={handleStaffFormChange}
                    className="form-input"
                    placeholder="Enter email address"
                    required
                    disabled={loading}
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowAddStaff(false)}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Adding...' : 'Add Staff Member'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
