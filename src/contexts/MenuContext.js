import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Menu Context
const MenuContext = createContext();

// Sample menu data
const initialMenuItems = [
  {
    id: 1,
    name: 'Chicken Burger',
    category: 'Main Course',
    price: 8.99,
    description: 'Juicy chicken burger with fresh vegetables',
    image: '🍔',
    isVegetarian: false,
    isAvailable: true,
    preparationTime: 15
  },
  {
    id: 2,
    name: 'Veggie Pizza',
    category: 'Main Course',
    price: 12.99,
    description: 'Fresh vegetable pizza with mozzarella cheese',
    image: '🍕',
    isVegetarian: true,
    isAvailable: true,
    preparationTime: 20
  },
  {
    id: 3,
    name: 'Caesar Salad',
    category: 'Salads',
    price: 6.99,
    description: 'Fresh romaine lettuce with caesar dressing',
    image: '🥗',
    isVegetarian: true,
    isAvailable: true,
    preparationTime: 8
  },
  {
    id: 4,
    name: 'French Fries',
    category: 'Sides',
    price: 3.99,
    description: 'Crispy golden french fries',
    image: '🍟',
    isVegetarian: true,
    isAvailable: true,
    preparationTime: 10
  },
  {
    id: 5,
    name: 'Chocolate Milkshake',
    category: 'Beverages',
    price: 4.99,
    description: 'Rich chocolate milkshake with whipped cream',
    image: '🥤',
    isVegetarian: true,
    isAvailable: true,
    preparationTime: 5
  },
  {
    id: 6,
    name: 'Grilled Chicken',
    category: 'Main Course',
    price: 11.99,
    description: 'Grilled chicken breast with herbs',
    image: '🍗',
    isVegetarian: false,
    isAvailable: true,
    preparationTime: 18
  }
];

// Menu categories
const categories = [
  'All',
  'Main Course',
  'Salads',
  'Sides',
  'Beverages',
  'Desserts'
];

// Menu Provider Component
export const MenuProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [vegetarianFilter, setVegetarianFilter] = useState(false);

  // Load initial menu data
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setMenuItems(initialMenuItems);
      setFilteredItems(initialMenuItems);
      setCategories(['All', ...new Set(initialMenuItems.map(item => item.category))]);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter menu items based on search and filters
  useEffect(() => {
    let filtered = [...menuItems];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Apply vegetarian filter
    if (vegetarianFilter) {
      filtered = filtered.filter(item => item.isVegetarian);
    }

    setFilteredItems(filtered);
  }, [menuItems, searchTerm, selectedCategory, vegetarianFilter]);

  // Add new menu item (Staff only)
  const addMenuItem = (newItem) => {
    const itemWithId = {
      ...newItem,
      id: Date.now(),
      isAvailable: true
    };
    
    setMenuItems(prev => [...prev, itemWithId]);
    return itemWithId;
  };

  // Update menu item (Staff only)
  const updateMenuItem = (id, updatedData) => {
    setMenuItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, ...updatedData } : item
      )
    );
  };

  // Delete menu item (Staff only)
  const deleteMenuItem = (id) => {
    setMenuItems(prev => prev.filter(item => item.id !== id));
  };

  // Toggle item availability (Staff only)
  const toggleAvailability = (id) => {
    setMenuItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, isAvailable: !item.isAvailable } : item
      )
    );
  };

  // Get menu item by ID
  const getMenuItemById = (id) => {
    return menuItems.find(item => item.id === id);
  };

  // Get available menu items only
  const getAvailableItems = () => {
    return menuItems.filter(item => item.isAvailable);
  };

  // Get items by category
  const getItemsByCategory = (category) => {
    if (category === 'All') return menuItems;
    return menuItems.filter(item => item.category === category);
  };

  // Get popular items (most ordered - would be calculated from order data)
  const getPopularItems = (limit = 5) => {
    // In a real app, this would be calculated from order history
    return menuItems.slice(0, limit);
  };

  const value = {
    menuItems,
    filteredItems,
    categories,
    loading,
    searchTerm,
    selectedCategory,
    vegetarianFilter,
    setSearchTerm,
    setSelectedCategory,
    setVegetarianFilter,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleAvailability,
    getMenuItemById,
    getAvailableItems,
    getItemsByCategory,
    getPopularItems
  };

  return (
    <MenuContext.Provider value={value}>
      {children}
    </MenuContext.Provider>
  );
};

// Custom hook to use menu context
export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
};
