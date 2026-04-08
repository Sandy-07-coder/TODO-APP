import React, { useState } from 'react';
import { useForm } from '@/hooks/useForm';
import {
  validateTaskTitle,
  validateTaskDescription,
  validateDate,
} from '@/utils/validation';

/**
 * TaskForm component - form for creating/editing tasks
 * @param {Object} props
 * @param {(task: Object) => void | Promise<void>} props.onSubmit - Form submission handler
 * @param {boolean} props.isLoading - Loading state
 * @param {string} [props.errorMessage] - Error message to display
 */
const TaskForm = ({ onSubmit, isLoading = false, errorMessage = null }) => {
  const [validationErrors, setValidationErrors] = useState({});

  const form = useForm({
    title: '',
    description: '',
    priority: 'medium',
    due_date: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!validateTaskTitle(form.values.title)) {
      newErrors.title = 'Task title is required and must be less than 200 characters';
    }

    if (!validateTaskDescription(form.values.description)) {
      newErrors.description = 'Description must be less than 1000 characters';
    }

    if (form.values.due_date && !validateDate(form.values.due_date)) {
      newErrors.due_date = 'Please enter a valid date';
    }

    if (Object.keys(newErrors).length > 0) {
      setValidationErrors(newErrors);
      return;
    }

    try {
      setValidationErrors({});
      await onSubmit(form.values);
      form.resetForm();
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md border border-gray-200"
    >
      <h2 className="text-xl font-bold mb-4 text-gray-900">Add New Task</h2>

      {errorMessage && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
          {errorMessage}
        </div>
      )}

      <div className="mb-4">
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Task Title *
        </label>
        <input
          id="title"
          type="text"
          name="title"
          value={form.values.title}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          placeholder="Enter task title"
          maxLength="200"
          disabled={isLoading}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-50"
        />
        {validationErrors.title && (
          <p className="mt-1 text-sm text-red-600">{validationErrors.title}</p>
        )}
      </div>

      <div className="mb-4">
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Description (optional)
        </label>
        <textarea
          id="description"
          name="description"
          value={form.values.description}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          placeholder="Enter task description"
          maxLength="1000"
          rows="3"
          disabled={isLoading}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-50"
        />
        {validationErrors.description && (
          <p className="mt-1 text-sm text-red-600">
            {validationErrors.description}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label
            htmlFor="priority"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Priority (optional)
          </label>
          <select
            id="priority"
            name="priority"
            value={form.values.priority}
            onChange={form.handleChange}
            disabled={isLoading}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-50"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="due_date"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Due Date (optional)
          </label>
          <input
            id="due_date"
            type="date"
            name="due_date"
            value={form.values.due_date}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            disabled={isLoading}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-50"
          />
          {validationErrors.due_date && (
            <p className="mt-1 text-sm text-red-600">
              {validationErrors.due_date}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
      >
        {isLoading ? 'Adding Task...' : 'Add Task'}
      </button>
    </form>
  );
};

export default TaskForm;
