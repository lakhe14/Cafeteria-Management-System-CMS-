import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Auth Context
const AuthContext = createContext();

// Sample users for demonstration
const sampleUsers = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    name: 'System Administrator',
    email: 'admin@college.edu',
    role: 'admin'
  },
  {
    id: 2,
    username: 'shuvam',
    password: 'shuvam123',
    name: 'Shuvam Chaudhary',
    email: 'staff1@college.edu',
    role: 'staff'
  },
  {
    id: 3,
    username: 'nishan',
    password: 'nishan123',
    name: 'Nishan Lakhe',
    email: 'student1@college.edu',
    role: 'student'
  }
];

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in (from localStorage)
  useEffect(() => {
    const savedUser = localStorage.getItem('cms_user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  // Login function
  const login = (username, password) => {
    return new Promise((resolve, reject) => {
      // Simulate API call delay
      setTimeout(() => {
        const foundUser = sampleUsers.find(
          u => u.username === username && u.password === password
        );

        if (foundUser) {
          const userData = {
            id: foundUser.id,
            username: foundUser.username,
            name: foundUser.name,
            email: foundUser.email,
            role: foundUser.role
          };

          setUser(userData);
          setIsAuthenticated(true);
          localStorage.setItem('cms_user', JSON.stringify(userData));
          resolve(userData);
        } else {
          reject(new Error('Invalid username or password'));
        }
      }, 1000);
    });
  };

  // Signup function
  const signup = (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Check if username already exists
        const existingUser = sampleUsers.find(u => u.username === userData.username);
        
        if (existingUser) {
          reject(new Error('Username already exists'));
          return;
        }

        // Create new user (in real app, this would be saved to database)
        const newUser = {
          id: sampleUsers.length + 1,
          ...userData,
          role: 'student' // Default role for new signups
        };

        // Add to sample users (in real app, this would be saved to database)
        sampleUsers.push(newUser);

        // Auto-login after signup
        const userToSet = {
          id: newUser.id,
          username: newUser.username,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role
        };

        setUser(userToSet);
        setIsAuthenticated(true);
        localStorage.setItem('cms_user', JSON.stringify(userToSet));
        resolve(userToSet);
      }, 1000);
    });
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('cms_user');
  };

  // Update user profile
  const updateProfile = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('cms_user', JSON.stringify(updatedUser));
  };

  // Add new staff member (admin only)
  const addStaffMember = (staffData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Check if user is admin
        if (user?.role !== 'admin') {
          reject(new Error('Only administrators can add staff members'));
          return;
        }

        // Check if username already exists
        const existingUser = sampleUsers.find(u => u.username === staffData.username);
        
        if (existingUser) {
          reject(new Error('Username already exists'));
          return;
        }

        // Create new staff member
        const newStaff = {
          id: sampleUsers.length + 1,
          ...staffData,
          role: 'staff'
        };

        // Add to sample users
        sampleUsers.push(newStaff);

        resolve(newStaff);
      }, 1000);
    });
  };

  // Get all users (admin only)
  const getAllUsers = () => {
    if (user?.role !== 'admin') {
      return [];
    }
    return sampleUsers.filter(u => u.role !== 'admin'); // Don't show admin users
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    signup,
    logout,
    updateProfile,
    addStaffMember,
    getAllUsers
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
