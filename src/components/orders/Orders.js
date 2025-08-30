import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useOrder } from '../../contexts/OrderContext';
import OrderCard from './OrderCard';
import './Orders.css';

const Orders = () => {
  const location = useLocation();
  const { user } = useAuth();
  const { 
    orders, 
    loading, 
    getOrdersByUserId, 
    getPendingOrders,
    getOrdersByStatus,
    updateOrderStatus,
    markOrderAsPaid,
    cancelOrder 
  } = useOrder();
  
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const isStaffView = location.pathname.includes('/staff/');

  // Get orders based on user role and filters
  const getFilteredOrders = () => {
    let filteredOrders = [];
    
    if (isStaffView) {
      // Staff sees all orders
      filteredOrders = orders;
    } else {
      // Students see only their orders
      filteredOrders = getOrdersByUserId(user.id);
    }

    // Apply status filter
    if (selectedStatus !== 'all') {
      filteredOrders = filteredOrders.filter(order => order.status === selectedStatus);
    }

    // Apply search filter
    if (searchTerm) {
      filteredOrders = filteredOrders.filter(order =>
        order.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.items.some(item => 
          item.name.toLowerCase().includes(searchTerm.toLowerCase())
        ) ||
        order.id.toString().includes(searchTerm)
      );
    }

    return filteredOrders.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
  };

  const filteredOrders = getFilteredOrders();

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (error) {
      alert('Failed to update order status');
    }
  };

  const handlePaymentMark = async (orderId, paymentMethod) => {
    try {
      await markOrderAsPaid(orderId, paymentMethod);
    } catch (error) {
      alert('Failed to mark order as paid');
    }
  };

  const handleOrderCancel = async (orderId) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      try {
        await cancelOrder(orderId);
      } catch (error) {
        alert('Failed to cancel order');
      }
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>{isStaffView ? 'Manage Orders' : 'My Orders'}</h1>
          <p>
            {isStaffView 
              ? 'Track and manage all cafeteria orders'
              : 'View and track your food orders'
            }
          </p>
        </div>
      </div>

      <div className="container">
        {/* Search and Filters */}
        <div className="search-filter-bar">
          <input
            type="text"
            placeholder={isStaffView ? "Search orders by customer, items, or order ID..." : "Search your orders..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input search-input"
          />
          
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="form-input filter-select"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="preparing">Preparing</option>
            <option value="ready">Ready</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          {isStaffView && (
            <div className="staff-quick-stats">
              <span className="stat-item">
                Pending: {getPendingOrders().length}
              </span>
              <span className="stat-item">
                Total: {orders.length}
              </span>
            </div>
          )}
        </div>

        {/* Orders List */}
        <div className="orders-container">
          {filteredOrders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                {isStaffView ? '📋' : '🍽️'}
              </div>
              <h3>
                {searchTerm || selectedStatus !== 'all' 
                  ? 'No orders found' 
                  : isStaffView 
                    ? 'No orders yet' 
                    : 'No orders placed yet'
                }
              </h3>
              <p>
                {searchTerm || selectedStatus !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : isStaffView 
                    ? 'Orders will appear here when customers place them'
                    : 'Start ordering from our menu to see your orders here!'
                }
              </p>
            </div>
          ) : (
            <div className="orders-grid">
              {filteredOrders.map(order => (
                <OrderCard
                  key={order.id}
                  order={order}
                  isStaffView={isStaffView}
                  onStatusUpdate={handleStatusUpdate}
                  onPaymentMark={handlePaymentMark}
                  onOrderCancel={handleOrderCancel}
                />
              ))}
            </div>
          )}
        </div>

        {/* Orders Summary (Staff View) */}
        {isStaffView && filteredOrders.length > 0 && (
          <div className="orders-summary">
            <div className="summary-card">
              <h3>Orders Summary</h3>
              <div className="summary-stats">
                <div className="summary-stat">
                  <span className="stat-label">Total Orders:</span>
                  <span className="stat-value">{filteredOrders.length}</span>
                </div>
                <div className="summary-stat">
                  <span className="stat-label">Pending:</span>
                  <span className="stat-value">
                    {filteredOrders.filter(o => ['pending', 'preparing'].includes(o.status)).length}
                  </span>
                </div>
                <div className="summary-stat">
                  <span className="stat-label">Completed:</span>
                  <span className="stat-value">
                    {filteredOrders.filter(o => o.status === 'completed').length}
                  </span>
                </div>
                <div className="summary-stat">
                  <span className="stat-label">Total Revenue:</span>
                  <span className="stat-value">
                    NPR {filteredOrders
                      .filter(o => o.status === 'completed')
                      .reduce((sum, o) => sum + o.totalAmount, 0)
                      .toFixed(2)
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
