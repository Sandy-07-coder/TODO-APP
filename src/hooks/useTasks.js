import { useContext } from 'react';
import { TaskContext } from '@/contexts/TaskContext';

/**
 * Hook to use task context
 * @returns {import('@/types/task.types').TaskContextType}
 */
export const useTasks = () => {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }

  return context;
};
