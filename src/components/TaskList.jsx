import React, { useState } from 'react';
import TaskCard from './TaskCard';
import { TASK_STATUS } from '@/constants/task.constants';

/**
 * TaskList component - displays list of tasks with filtering
 * @param {Object} props
 * @param {Array<import('@/types/task.types').Task>} props.tasks - Array of tasks
 * @param {(taskId: string, status: string) => void} props.onStatusChange - Handle status change
 * @param {(taskId: string) => void} props.onDelete - Handle task deletion
 * @param {boolean} props.isLoading - Loading state
 */
const TaskList = ({ tasks, onStatusChange, onDelete, isLoading = false }) => {
  const [filterStatus, setFilterStatus] = useState(null);

  const filteredTasks = filterStatus
    ? tasks.filter((task) => task.status === filterStatus)
    : tasks;

  const tasksByStatus = {
    [TASK_STATUS.PENDING]: filteredTasks.filter(
      (t) => t.status === TASK_STATUS.PENDING
    ),
    [TASK_STATUS.IN_PROGRESS]: filteredTasks.filter(
      (t) => t.status === TASK_STATUS.IN_PROGRESS
    ),
    [TASK_STATUS.COMPLETED]: filteredTasks.filter(
      (t) => t.status === TASK_STATUS.COMPLETED
    ),
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case TASK_STATUS.PENDING:
        return 'Pending';
      case TASK_STATUS.IN_PROGRESS:
        return 'In Progress';
      case TASK_STATUS.COMPLETED:
        return 'Completed';
      default:
        return status;
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border border-gray-300 border-t-primary"></div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No tasks yet. Create one to get started!</p>
      </div>
    );
  }

  return (
    <div>
      {/* Filter Buttons */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setFilterStatus(null)}
          className={`px-4 py-2 rounded-full font-medium transition-colors ${
            filterStatus === null
              ? 'bg-primary text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All ({tasks.length})
        </button>
        {Object.values(TASK_STATUS).map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-full font-medium transition-colors ${
              filterStatus === status
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {getStatusLabel(status)} ({tasksByStatus[status].length})
          </button>
        ))}
      </div>

      {/* Tasks Grid */}
      {filteredTasks.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">
            No tasks with status "{getStatusLabel(filterStatus)}"
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={onStatusChange}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
