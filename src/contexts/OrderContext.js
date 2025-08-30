import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Order Context
const OrderContext = createContext();

// Sample order data
const initialOrders = [
  {
    id: 1,
    userId: 2, // student1
    userName: 'Alice Student',
    items: [
      { id: 1, name: 'Chicken Burger', price: 8.99, quantity: 2 },
      { id: 4, name: 'French Fries', price: 3.99, quantity: 1 }
    ],
    totalAmount: 21.97,
    status: 'completed',
    orderDate: new Date('2024-01-15T10:30:00'),
    completionDate: new Date('2024-01-15T10:45:00'),
    isPaid: true,
    paymentMethod: 'cash',
    specialInstructions: 'Extra ketchup please'
  },
  {
    id: 2,
    userId: 2,
    userName: 'Alice Student',
    items: [
      { id: 2, name: 'Veggie Pizza', price: 12.99, quantity: 1 },
      { id: 5, name: 'Chocolate Milkshake', price: 4.99, quantity: 1 }
    ],
    totalAmount: 17.98,
    status: 'ready',
    orderDate: new Date('2024-01-16T12:15:00'),
    isPaid: true,
    paymentMethod: 'card',
    specialInstructions: ''
  },
  {
    id: 3,
    userId: 2,
    userName: 'Alice Student',
    items: [
      { id: 3, name: 'Caesar Salad', price: 6.99, quantity: 1 }
    ],
    totalAmount: 6.99,
    status: 'preparing',
    orderDate: new Date('2024-01-16T14:20:00'),
    isPaid: false,
    paymentMethod: '',
    specialInstructions: 'Light dressing'
  }
];

// Order statuses
const orderStatuses = ['pending', 'preparing', 'ready', 'completed', 'cancelled'];

// Order Provider Component
export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentOrder, setCurrentOrder] = useState(null);

  // Load initial orders
  useEffect(() => {
    setTimeout(() => {
      setOrders(initialOrders);
      setLoading(false);
    }, 1000);
  }, []);

  // Create new order
  const createOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      status: 'pending',
      orderDate: new Date(),
      isPaid: false,
      paymentMethod: ''
    };

    setOrders(prev => [newOrder, ...prev]);
    setCurrentOrder(newOrder);
    return newOrder;
  };

  // Update order status (Staff only)
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev =>
      prev.map(order => {
        if (order.id === orderId) {
          const updatedOrder = { ...order, status: newStatus };
          
          // Set completion date if order is completed
          if (newStatus === 'completed') {
            updatedOrder.completionDate = new Date();
          }
          
          return updatedOrder;
        }
        return order;
      })
    );
  };

  // Mark order as paid
  const markOrderAsPaid = (orderId, paymentMethod) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? { ...order, isPaid: true, paymentMethod }
          : order
      )
    );
  };

  // Cancel order
  const cancelOrder = (orderId) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? { ...order, status: 'cancelled' }
          : order
      )
    );
  };

  // Get orders by user ID
  const getOrdersByUserId = (userId) => {
    return orders.filter(order => order.userId === userId);
  };

  // Get orders by status
  const getOrdersByStatus = (status) => {
    return orders.filter(order => order.status === status);
  };

  // Get pending orders (for staff)
  const getPendingOrders = () => {
    return orders.filter(order => 
      ['pending', 'preparing'].includes(order.status)
    );
  };

  // Get completed orders (for analytics)
  const getCompletedOrders = () => {
    return orders.filter(order => order.status === 'completed');
  };

  // Calculate total sales
  const getTotalSales = () => {
    return getCompletedOrders().reduce((total, order) => total + order.totalAmount, 0);
  };

  // Get most ordered items
  const getMostOrderedItems = () => {
    const itemCounts = {};
    
    orders.forEach(order => {
      order.items.forEach(item => {
        if (itemCounts[item.name]) {
          itemCounts[item.name] += item.quantity;
        } else {
          itemCounts[item.name] = item.quantity;
        }
      });
    });

    return Object.entries(itemCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  };

  // Get orders for today
  const getTodayOrders = () => {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    
    return orders.filter(order => 
      new Date(order.orderDate) >= startOfDay
    );
  };

  // Get order by ID
  const getOrderById = (orderId) => {
    return orders.find(order => order.id === orderId);
  };

  // Calculate order statistics
  const getOrderStats = () => {
    const totalOrders = orders.length;
    const pendingOrders = getPendingOrders().length;
    const completedOrders = getCompletedOrders().length;
    const totalSales = getTotalSales();
    const todayOrders = getTodayOrders().length;

    return {
      totalOrders,
      pendingOrders,
      completedOrders,
      totalSales,
      todayOrders
    };
  };

  const value = {
    orders,
    loading,
    currentOrder,
    orderStatuses,
    createOrder,
    updateOrderStatus,
    markOrderAsPaid,
    cancelOrder,
    getOrdersByUserId,
    getOrdersByStatus,
    getPendingOrders,
    getCompletedOrders,
    getTotalSales,
    getMostOrderedItems,
    getTodayOrders,
    getOrderById,
    getOrderStats
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
};

// Custom hook to use order context
export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};
