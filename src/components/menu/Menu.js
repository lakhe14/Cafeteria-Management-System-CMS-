import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useMenu } from '../../contexts/MenuContext';
import { useOrder } from '../../contexts/OrderContext';
import MenuItem from './MenuItem';
import AddMenuItem from './AddMenuItem';
import EditMenuItem from './EditMenuItem';
import './Menu.css';

const Menu = () => {
  const location = useLocation();
  const { user } = useAuth();
  const { 
    filteredItems, 
    categories, 
    loading, 
    searchTerm, 
    selectedCategory, 
    vegetarianFilter,
    setSearchTerm, 
    setSelectedCategory, 
    setVegetarianFilter 
  } = useMenu();
  const { createOrder } = useOrder();
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const isStaffView = location.pathname.includes('/staff/') || location.pathname.includes('/admin/');

  // Add item to cart (student view)
  const addToCart = (item) => {
    setCart(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setShowCart(true);
  };

  // Remove item from cart
  const removeFromCart = (itemId) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  };

  // Update cart item quantity
  const updateCartQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  // Calculate cart total
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Place order
  const placeOrder = async (specialInstructions = '') => {
    if (cart.length === 0) return;

    const orderData = {
      userId: user.id,
      userName: user.name,
      items: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      totalAmount: cartTotal,
      specialInstructions
    };

    try {
      await createOrder(orderData);
      setCart([]);
      setShowCart(false);
      alert('Order placed successfully!');
    } catch (error) {
      alert('Failed to place order. Please try again.');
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
    <div className="menu-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>{isStaffView ? 'Manage Menu' : 'Food Menu'}</h1>
          <p>
            {isStaffView 
              ? 'Add, edit, and manage menu items for the cafeteria'
              : 'Browse our delicious selection of food and beverages'
            }
          </p>
        </div>
      </div>

      <div className="container">
        {/* Search and Filters */}
        <div className="search-filter-bar">
          <input
            type="text"
            placeholder="Search menu items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input search-input"
          />
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="form-input filter-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          
          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={vegetarianFilter}
              onChange={(e) => setVegetarianFilter(e.target.checked)}
            />
            Vegetarian Only
          </label>

          {!isStaffView && cart.length > 0 && (
            <button
              className="btn btn-primary cart-toggle"
              onClick={() => setShowCart(!showCart)}
            >
              🛒 Cart ({cart.length})
            </button>
          )}
        </div>

        {/* Staff Actions */}
        {isStaffView && (
          <div className="staff-actions">
            <button
              className="btn btn-primary"
              onClick={() => setShowAddForm(true)}
            >
              ➕ Add New Item
            </button>
          </div>
        )}

        {/* Menu Items Grid */}
        <div className="menu-grid">
          {filteredItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🍽️</div>
              <h3>No items found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredItems.map(item => (
              <MenuItem
                key={item.id}
                item={item}
                isStaffView={isStaffView}
                onEdit={() => setEditingItem(item)}
                onDelete={() => {
                  if (window.confirm('Are you sure you want to delete this item?')) {
                    // Handle delete in MenuContext
                  }
                }}
                onAddToCart={() => addToCart(item)}
              />
            ))
          )}
        </div>

        {/* Shopping Cart (Student View) */}
        {!isStaffView && showCart && cart.length > 0 && (
          <div className="shopping-cart">
            <div className="cart-header">
              <h3>Your Order</h3>
              <button
                className="close-cart"
                onClick={() => setShowCart(false)}
              >
                ×
              </button>
            </div>
            
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <span className="cart-item-name">{item.name}</span>
                    <span className="cart-item-price">NPR {item.price.toFixed(2)}</span>
                  </div>
                  <div className="cart-item-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-footer">
              <div className="cart-total">
                <strong>Total: NPR {cartTotal.toFixed(2)}</strong>
              </div>
              <button
                className="btn btn-success place-order-btn"
                onClick={() => {
                  const instructions = prompt('Any special instructions? (optional)');
                  placeOrder(instructions || '');
                }}
              >
                Place Order
              </button>
            </div>
          </div>
        )}

        {/* Add Item Modal */}
        {showAddForm && (
          <AddMenuItem
            onClose={() => setShowAddForm(false)}
            onSuccess={() => setShowAddForm(false)}
          />
        )}

        {/* Edit Item Modal */}
        {editingItem && (
          <EditMenuItem
            item={editingItem}
            onClose={() => setEditingItem(null)}
            onSuccess={() => setEditingItem(null)}
          />
        )}
      </div>
    </div>
  );
};

export default Menu;
