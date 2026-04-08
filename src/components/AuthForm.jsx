import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useForm } from '@/hooks/useForm';
import { validateEmail, validatePassword } from '@/utils/validation';

/**
 * AuthForm component - handles login and signup
 * @param {Object} props
 * @param {'login' | 'signup'} props.mode - Form mode
 * @param {(email: string, password: string) => Promise<void>} props.onSubmit - Submit handler
 * @param {() => void} props.onToggleMode - Toggle between login and signup
 */
const AuthForm = ({ mode = 'login', onSubmit, onToggleMode }) => {
  const { isLoading, error } = useAuth();
  const [validationErrors, setValidationErrors] = React.useState({});

  const form = useForm({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!validateEmail(form.values.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!validatePassword(form.values.password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (
      mode === 'signup' &&
      form.values.password !== form.values.confirmPassword
    ) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setValidationErrors(newErrors);
      return;
    }

    try {
      setValidationErrors({});
      await onSubmit(form.values.email, form.values.password);
      form.resetForm();
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const isLogin = mode === 'login';
  const isSignup = mode === 'signup';

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto bg-white p-8 rounded-lg shadow-md border border-gray-200"
    >
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">
        {isLogin ? 'Login' : 'Sign Up'}
      </h2>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="mb-4">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Email *
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={form.values.email}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          placeholder="Enter your email"
          disabled={isLoading}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-50"
        />
        {validationErrors.email && (
          <p className="mt-1 text-sm text-red-600">{validationErrors.email}</p>
        )}
      </div>

      <div className="mb-4">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Password *
        </label>
        <input
          id="password"
          type="password"
          name="password"
          value={form.values.password}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          placeholder="Enter your password"
          disabled={isLoading}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-50"
        />
        {validationErrors.password && (
          <p className="mt-1 text-sm text-red-600">
            {validationErrors.password}
          </p>
        )}
      </div>

      {isSignup && (
        <div className="mb-4">
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Confirm Password *
          </label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            value={form.values.confirmPassword}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            placeholder="Confirm your password"
            disabled={isLoading}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-50"
          />
          {validationErrors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">
              {validationErrors.confirmPassword}
            </p>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium mb-4"
      >
        {isLoading ? 'Loading...' : isLogin ? 'Login' : 'Sign Up'}
      </button>

      <button
        type="button"
        onClick={onToggleMode}
        className="w-full text-sm text-primary hover:text-blue-600 transition-colors"
      >
        {isLogin
          ? "Don't have an account? Sign up"
          : 'Already have an account? Login'}
      </button>
    </form>
  );
};

export default AuthForm;
