import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { MenuProvider } from './contexts/MenuContext';
import { OrderProvider } from './contexts/OrderContext';
import Navbar from './components/Navbar';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import StaffDashboard from './components/staff/StaffDashboard';
import StudentDashboard from './components/student/StudentDashboard';
import AdminDashboard from './components/admin/AdminDashboard';
import Menu from './components/menu/Menu';
import Orders from './components/orders/Orders';
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

// Main App Component
const AppContent = () => {
  const { isAuthenticated, user } = useAuth();
  
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/login" element={
              !isAuthenticated ? <Login /> : <Navigate to="/" replace />
            } />
            <Route path="/signup" element={
              !isAuthenticated ? <Signup /> : <Navigate to="/" replace />
            } />
            <Route path="/" element={
              isAuthenticated ? (
                user.role === 'admin' ? <AdminDashboard /> :
                user.role === 'staff' ? <StaffDashboard /> : <StudentDashboard />
              ) : <Navigate to="/login" replace />
            } />
            <Route path="/menu" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Menu />
              </ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute allowedRoles={['student']}>
                <Orders />
              </ProtectedRoute>
            } />
            <Route path="/staff/orders" element={
              <ProtectedRoute allowedRoles={['staff']}>
                <Orders />
              </ProtectedRoute>
            } />
            <Route path="/staff/menu" element={
              <ProtectedRoute allowedRoles={['staff']}>
                <Menu />
              </ProtectedRoute>
            } />
            <Route path="/admin/menu" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Menu />
              </ProtectedRoute>
            } />
            <Route path="/admin/orders" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Orders />
              </ProtectedRoute>
            } />
            <Route path="/admin/staff" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

// App Component with Providers
const App = () => {
  return (
    <AuthProvider>
      <MenuProvider>
        <OrderProvider>
          <AppContent />
        </OrderProvider>
      </MenuProvider>
    </AuthProvider>
  );
};

export default App;
