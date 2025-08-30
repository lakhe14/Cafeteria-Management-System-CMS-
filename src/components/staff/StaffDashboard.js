import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useOrder } from '../../contexts/OrderContext';
import { useMenu } from '../../contexts/MenuContext';
import './StaffDashboard.css';

const StaffDashboard = () => {
  const { user } = useAuth();
  const { orders, getOrderStats, getPendingOrders, getMostOrderedItems, getTodayOrders } = useOrder();
  const { getAvailableItems } = useMenu();
  const [showReport, setShowReport] = useState(false);
  const [reportData, setReportData] = useState(null);

  const stats = getOrderStats();
  const pendingOrders = getPendingOrders();
  const popularItems = getMostOrderedItems();
  const todayOrders = getTodayOrders();
  const availableItems = getAvailableItems();

  const generateReport = () => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    // Get monthly data
    const monthlyOrders = orders.filter(order => {
      const orderDate = new Date(order.orderDate);
      return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
    });
    
    const monthlyRevenue = monthlyOrders
      .filter(order => order.status === 'completed')
      .reduce((sum, order) => sum + order.totalAmount, 0);
    
    const monthlyOrderCount = monthlyOrders.length;
    
    // Get category-wise sales
    const categorySales = {};
    monthlyOrders.forEach(order => {
      order.items.forEach(item => {
        if (!categorySales[item.category]) {
          categorySales[item.category] = 0;
        }
        categorySales[item.category] += item.price * item.quantity;
      });
    });
    
    // Get top selling items
    const itemSales = {};
    monthlyOrders.forEach(order => {
      order.items.forEach(item => {
        if (!itemSales[item.name]) {
          itemSales[item.name] = 0;
        }
        itemSales[item.name] += item.quantity;
      });
    });
    
    const topSellingItems = Object.entries(itemSales)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([name, quantity]) => ({ name, quantity }));
    
    const report = {
      period: `${today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`,
      totalOrders: monthlyOrderCount,
      totalRevenue: monthlyRevenue,
      completedOrders: monthlyOrders.filter(o => o.status === 'completed').length,
      pendingOrders: monthlyOrders.filter(o => ['pending', 'preparing'].includes(o.status)).length,
      categorySales,
      topSellingItems,
      averageOrderValue: monthlyOrderCount > 0 ? monthlyRevenue / monthlyOrderCount : 0,
      generatedAt: new Date().toLocaleString()
    };
    
    setReportData(report);
    setShowReport(true);
  };

  return (
    <div className="staff-dashboard">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>Staff Dashboard</h1>
          <p>Welcome back, {user.name}! Manage your cafeteria operations efficiently.</p>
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
            <div className="stat-number">{stats.todayOrders}</div>
            <div className="stat-label">Today's Orders</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <Link to="/staff/menu" className="btn btn-primary">
              📝 Manage Menu
            </Link>
            <Link to="/staff/orders" className="btn btn-success">
              📋 View All Orders
            </Link>
            <button className="btn btn-secondary" onClick={generateReport}>
              📊 Generate Report
            </button>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Pending Orders</h2>
            <Link to="/staff/orders" className="view-all-link">View All</Link>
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
                  <Link to={`/staff/orders`} className="btn btn-small btn-primary">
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

        {/* Menu Overview */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Menu Overview</h2>
            <Link to="/staff/menu" className="view-all-link">Manage Menu</Link>
          </div>
          
          <div className="menu-overview">
            <div className="menu-stat">
              <div className="menu-stat-number">{availableItems.length}</div>
              <div className="menu-stat-label">Available Items</div>
            </div>
            <div className="menu-stat">
              <div className="menu-stat-number">
                {availableItems.filter(item => item.isVegetarian).length}
              </div>
              <div className="menu-stat-label">Vegetarian Options</div>
            </div>
            <div className="menu-stat">
              <div className="menu-stat-number">
                {Math.round(availableItems.reduce((avg, item) => avg + item.price, 0) / availableItems.length * 100) / 100}
              </div>
              <div className="menu-stat-label">Average Price</div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Activity</h2>
          </div>
          
          <div className="recent-activity">
            {todayOrders.slice(0, 3).map(order => (
              <div key={order.id} className="activity-item">
                <div className="activity-icon">
                  {order.status === 'completed' ? '✅' : 
                   order.status === 'ready' ? '🎯' : 
                   order.status === 'preparing' ? '👨‍🍳' : '⏳'}
                </div>
                <div className="activity-details">
                  <p><strong>{order.userName}</strong> placed an order</p>
                  <p className="activity-time">
                    {new Date(order.orderDate).toLocaleTimeString()}
                  </p>
                </div>
                <div className="activity-status">
                  <span className={`status-badge status-${order.status}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Report Modal */}
        {showReport && reportData && (
          <div className="report-modal-overlay" onClick={() => setShowReport(false)}>
            <div className="report-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="report-modal-header">
                <h2>📊 Monthly Report - {reportData.period}</h2>
                <button className="close-button" onClick={() => setShowReport(false)}>×</button>
              </div>
              
              <div className="report-content">
                <div className="report-summary">
                  <div className="report-stat">
                    <span className="stat-label">Total Orders:</span>
                    <span className="stat-value">{reportData.totalOrders}</span>
                  </div>
                  <div className="report-stat">
                    <span className="stat-label">Total Revenue:</span>
                    <span className="stat-value">NPR {reportData.totalRevenue.toFixed(2)}</span>
                  </div>
                  <div className="report-stat">
                    <span className="stat-label">Completed Orders:</span>
                    <span className="stat-value">{reportData.completedOrders}</span>
                  </div>
                  <div className="report-stat">
                    <span className="stat-label">Pending Orders:</span>
                    <span className="stat-value">{reportData.pendingOrders}</span>
                  </div>
                  <div className="report-stat">
                    <span className="stat-label">Average Order Value:</span>
                    <span className="stat-value">NPR {reportData.averageOrderValue.toFixed(2)}</span>
                  </div>
                </div>

                <div className="report-sections">
                  <div className="report-section">
                    <h3>Category-wise Sales</h3>
                    <div className="category-sales">
                      {Object.entries(reportData.categorySales).map(([category, sales]) => (
                        <div key={category} className="category-sale-item">
                          <span className="category-name">{category}</span>
                          <span className="category-sales-amount">NPR {sales.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="report-section">
                    <h3>Top Selling Items</h3>
                    <div className="top-selling-items">
                      {reportData.topSellingItems.map((item, index) => (
                        <div key={index} className="top-selling-item">
                          <span className="item-rank">#{index + 1}</span>
                          <span className="item-name">{item.name}</span>
                          <span className="item-quantity">{item.quantity} sold</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="report-footer">
                  <p className="report-timestamp">Generated on: {reportData.generatedAt}</p>
                  <button 
                    className="btn btn-primary"
                    onClick={() => {
                      // In a real app, this would download/print the report
                      window.print();
                    }}
                  >
                    🖨️ Print Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffDashboard;
