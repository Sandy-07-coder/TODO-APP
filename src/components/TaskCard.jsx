import React from 'react';
import { formatDate, isPastDate } from '@/utils/dateFormatter';

/**
 * TaskCard component - displays individual task
 * @param {Object} props
 * @param {import('@/types/task.types').Task} props.task - Task object
 * @param {(taskId: string, status: string) => void} props.onStatusChange - Handle status change
 * @param {(taskId: string) => void} props.onDelete - Handle task deletion
 */
const TaskCard = ({ task, onStatusChange, onDelete }) => {
  const isCompleted = task.status === 'completed';
  const isOverdue = isPastDate(task.due_date) && !isCompleted;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStatusClick = () => {
    const nextStatus =
      task.status === 'pending'
        ? 'in_progress'
        : task.status === 'in_progress'
          ? 'completed'
          : 'pending';
    onStatusChange(task.id, nextStatus);
  };

  return (
    <div
      className={`p-4 border rounded-lg shadow-sm transition-all hover:shadow-md ${
        isCompleted
          ? 'bg-gray-50 border-gray-200'
          : isOverdue
            ? 'bg-red-50 border-red-200'
            : 'bg-white border-gray-200'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <button
              onClick={handleStatusClick}
              className={`flex-shrink-0 w-6 h-6 rounded border-2 transition-colors ${
                isCompleted
                  ? 'bg-green-500 border-green-500'
                  : 'border-gray-300 hover:border-green-500'
              }`}
              title={`Mark as ${task.status === 'pending' ? 'in progress' : task.status === 'in_progress' ? 'completed' : 'pending'}`}
            >
              {isCompleted && <span className="text-white text-sm">✓</span>}
            </button>
            <h3
              className={`text-lg font-semibold ${
                isCompleted ? 'line-through text-gray-500' : 'text-gray-900'
              }`}
            >
              {task.title}
            </h3>
          </div>

          {task.description && (
            <p
              className={`text-sm mb-2 ${
                isCompleted ? 'text-gray-500 line-through' : 'text-gray-600'
              }`}
            >
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {task.priority && (
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}
              >
                {task.priority}
              </span>
            )}
            {task.due_date && (
              <span
                className={`text-xs ${
                  isOverdue ? 'text-red-600 font-semibold' : 'text-gray-500'
                }`}
              >
                Due: {formatDate(task.due_date)}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => onDelete(task.id)}
          className="flex-shrink-0 text-gray-400 hover:text-red-600 transition-colors"
          title="Delete task"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
