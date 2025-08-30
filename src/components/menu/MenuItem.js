import React from 'react';
import { useMenu } from '../../contexts/MenuContext';
import './MenuItem.css';

const MenuItem = ({ item, isStaffView, onEdit, onDelete, onAddToCart }) => {
  const { toggleAvailability } = useMenu();

  const handleToggleAvailability = () => {
    toggleAvailability(item.id);
  };

  return (
    <div className={`menu-item ${!item.isAvailable ? 'unavailable' : ''}`}>
      {/* Item Image */}
      <div className="item-image">
        <span className="item-emoji">{item.image}</span>
        {!item.isAvailable && (
          <div className="unavailable-badge">Unavailable</div>
        )}
      </div>

      {/* Item Content */}
      <div className="item-content">
        <div className="item-header">
          <h3 className="item-name">{item.name}</h3>
          <div className="item-badges">
            {item.isVegetarian && (
              <span className="badge vegetarian">🥬 Veg</span>
            )}
            <span className="badge category">{item.category}</span>
          </div>
        </div>

        <p className="item-description">{item.description}</p>
        
        <div className="item-details">
          <div className="item-price">NPR {item.price.toFixed(2)}</div>
          <div className="item-prep-time">
            ⏱️ {item.preparationTime} min
          </div>
        </div>

        {/* Staff Actions */}
        {isStaffView && (
          <div className="staff-actions">
            <button
              className={`btn btn-small ${item.isAvailable ? 'btn-success' : 'btn-secondary'}`}
              onClick={handleToggleAvailability}
            >
              {item.isAvailable ? 'Available' : 'Unavailable'}
            </button>
            <button
              className="btn btn-small btn-primary"
              onClick={onEdit}
            >
              Edit
            </button>
            <button
              className="btn btn-small btn-danger"
              onClick={onDelete}
            >
              Delete
            </button>
          </div>
        )}

        {/* Student Actions */}
        {!isStaffView && item.isAvailable && (
          <div className="student-actions">
            <button
              className="btn btn-primary add-to-cart-btn"
              onClick={onAddToCart}
            >
              Add to Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuItem;
