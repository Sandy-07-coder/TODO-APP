import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { TaskProvider } from '@/contexts/TaskContext';
import { useAuth } from '@/hooks/useAuth';
import { initSupabase } from '@/services/supabase';
import AuthPage from '@/pages/AuthPage';
import DashboardPage from '@/pages/DashboardPage';
import './App.css';

/**
 * ProtectedRoute - route component that requires authentication
 */
const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border border-gray-300 border-t-primary"></div>
      </div>
    );
  }

  return user ? children : <Navigate to="/" replace />;
};

/**
 * App component - main application router and provider
 */
const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Auth Route */}
      <Route
        path="/"
        element={user ? <Navigate to="/dashboard" replace /> : <AuthPage />}
      />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <TaskProvider>
              <DashboardPage />
            </TaskProvider>
          </ProtectedRoute>
        }
      />

      {/* Fallback Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

/**
 * Main App component with providers
 */
const App = () => {
  useEffect(() => {
    // Initialize Supabase client on app load
    try {
      initSupabase();
    } catch (error) {
      console.error('Failed to initialize Supabase:', error);
    }
  }, []);

  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
};

export default App;
