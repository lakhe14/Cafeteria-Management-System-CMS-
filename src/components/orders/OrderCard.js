import React, { useState } from 'react';
import './OrderCard.css';

const OrderCard = ({ order, isStaffView, onStatusUpdate, onPaymentMark, onOrderCancel }) => {
  const [showDetails, setShowDetails] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'preparing': return 'status-preparing';
      case 'ready': return 'status-ready';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-pending';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'preparing': return '👨‍🍳';
      case 'ready': return '🎯';
      case 'completed': return '✅';
      case 'cancelled': return '❌';
      default: return '⏳';
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString() + ' ' + new Date(date).toLocaleTimeString();
  };

  const handleStatusChange = (e) => {
    onStatusUpdate(order.id, e.target.value);
  };

  const handlePaymentMark = () => {
    const paymentMethod = prompt('Enter payment method (cash/card):');
    if (paymentMethod) {
      onPaymentMark(order.id, paymentMethod);
    }
  };

  return (
    <div className={`order-card ${order.status === 'cancelled' ? 'cancelled' : ''}`}>
      {/* Order Header */}
      <div className="order-header">
        <div className="order-info">
          <div className="order-id">
            #{order.id}
            <span className="order-date">{formatDate(order.orderDate)}</span>
          </div>
          {isStaffView && (
            <div className="customer-info">
              <strong>{order.userName}</strong>
            </div>
          )}
        </div>
        
        <div className="order-status-section">
          <span className={`status-badge ${getStatusColor(order.status)}`}>
            {getStatusIcon(order.status)} {order.status}
          </span>
          
          {isStaffView && order.status !== 'completed' && order.status !== 'cancelled' && (
            <select
              value={order.status}
              onChange={handleStatusChange}
              className="status-select"
            >
              <option value="pending">Pending</option>
              <option value="preparing">Preparing</option>
              <option value="ready">Ready</option>
              <option value="completed">Completed</option>
            </select>
          )}
        </div>
      </div>

      {/* Order Items */}
      <div className="order-items">
        {order.items.map((item, index) => (
          <div key={index} className="order-item">
            <div className="item-details">
              <span className="item-name">{item.name}</span>
              <span className="item-quantity">x{item.quantity}</span>
            </div>
                            <span className="item-price">NPR {(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="order-summary">
        <div className="order-total">
                        <strong>Total: NPR {order.totalAmount.toFixed(2)}</strong>
        </div>
        
        <div className="order-meta">
          {order.specialInstructions && (
            <div className="special-instructions">
              <strong>Special Instructions:</strong> {order.specialInstructions}
            </div>
          )}
          
          <div className="payment-info">
            <span className={`payment-status ${order.isPaid ? 'paid' : 'unpaid'}`}>
              {order.isPaid ? 'Paid' : 'Unpaid'}
            </span>
            {order.paymentMethod && (
              <span className="payment-method">({order.paymentMethod})</span>
            )}
          </div>
        </div>
      </div>

      {/* Order Actions */}
      <div className="order-actions">
        <button
          className="btn btn-small btn-secondary"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? 'Hide Details' : 'Show Details'}
        </button>

        {isStaffView && !order.isPaid && order.status !== 'cancelled' && (
          <button
            className="btn btn-small btn-success"
            onClick={handlePaymentMark}
          >
            Mark Paid
          </button>
        )}

        {order.status !== 'completed' && order.status !== 'cancelled' && (
          <button
            className="btn btn-small btn-danger"
            onClick={() => onOrderCancel(order.id)}
          >
            Cancel Order
          </button>
        )}
      </div>

      {/* Expanded Details */}
      {showDetails && (
        <div className="order-details-expanded">
          <div className="detail-section">
            <h4>Order Timeline</h4>
            <div className="timeline">
              <div className="timeline-item">
                <span className="timeline-icon">📝</span>
                <span className="timeline-text">
                  Order placed at {formatDate(order.orderDate)}
                </span>
              </div>
              {order.completionDate && (
                <div className="timeline-item">
                  <span className="timeline-icon">✅</span>
                  <span className="timeline-text">
                    Completed at {formatDate(order.completionDate)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {isStaffView && (
            <div className="detail-section">
              <h4>Customer Information</h4>
              <p><strong>Name:</strong> {order.userName}</p>
              <p><strong>Order ID:</strong> #{order.id}</p>
              <p><strong>Items Count:</strong> {order.items.length}</p>
            </div>
          )}

          <div className="detail-section">
            <h4>Item Details</h4>
            {order.items.map((item, index) => (
              <div key={index} className="detail-item">
                <span className="detail-item-name">{item.name}</span>
                <span className="detail-item-price">NPR {item.price.toFixed(2)}</span>
                <span className="detail-item-quantity">Qty: {item.quantity}</span>
                <span className="detail-item-subtotal">
                  NPR {(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderCard;
