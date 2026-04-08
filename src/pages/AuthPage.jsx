import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import AuthForm from '@/components/AuthForm';

/**
 * AuthPage - handles login and signup
 */
const AuthPage = () => {
  const [mode, setMode] = useState('login');
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (email, password) => {
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await signup(email, password);
      }
      navigate('/dashboard');
    } catch (error) {
      console.error('Auth error:', error);
    }
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Task Todo</h1>
          <p className="text-gray-600">Manage your daily tasks effectively</p>
        </div>
        <AuthForm mode={mode} onSubmit={handleSubmit} onToggleMode={toggleMode} />
      </div>
    </div>
  );
};

export default AuthPage;
