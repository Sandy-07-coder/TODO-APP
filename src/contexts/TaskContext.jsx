import React, { createContext, useReducer, useCallback, useEffect } from 'react';
import {
  getTasks,
  createTask as createTaskService,
  updateTask as updateTaskService,
  deleteTask as deleteTaskService,
  updateTaskStatus as updateTaskStatusService,
  subscribeToTaskChanges,
} from '@/services/tasksService';

/**
 * @type {React.Context<import('@/types/task.types').TaskContextType>}
 */
export const TaskContext = createContext();

const initialState = {
  tasks: [],
  isLoading: false,
  error: null,
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: action.payload, isLoading: false };
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // Fetch tasks on mount
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const tasks = await getTasks();
        dispatch({ type: 'SET_TASKS', payload: tasks });
      } catch (error) {
        const errorMessage = error.message || 'Failed to fetch tasks';
        dispatch({ type: 'SET_ERROR', payload: errorMessage });
        console.error('Fetch tasks error:', error);
      }
    };

    fetchTasks();

    // Subscribe to real-time changes
    const subscription = subscribeToTaskChanges((payload) => {
      if (payload.eventType === 'INSERT') {
        dispatch({ type: 'ADD_TASK', payload: payload.new });
      } else if (payload.eventType === 'UPDATE') {
        dispatch({ type: 'UPDATE_TASK', payload: payload.new });
      } else if (payload.eventType === 'DELETE') {
        dispatch({ type: 'DELETE_TASK', payload: payload.old.id });
      }
    });

    return () => {
      subscription?.unsubscribe?.();
    };
  }, []);

  const createTask = useCallback(
    async (title, description = '', priority = 'medium', due_date = null) => {
      try {
        dispatch({ type: 'CLEAR_ERROR' });
        const task = await createTaskService(title, description, priority, due_date);
        dispatch({ type: 'ADD_TASK', payload: task });
        return task;
      } catch (error) {
        const errorMessage = error.message || 'Failed to create task';
        dispatch({ type: 'SET_ERROR', payload: errorMessage });
        throw error;
      }
    },
    []
  );

  const updateTask = useCallback(async (id, updates) => {
    try {
      dispatch({ type: 'CLEAR_ERROR' });
      const task = await updateTaskService(id, updates);
      dispatch({ type: 'UPDATE_TASK', payload: task });
      return task;
    } catch (error) {
      const errorMessage = error.message || 'Failed to update task';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw error;
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    try {
      dispatch({ type: 'CLEAR_ERROR' });
      await deleteTaskService(id);
      dispatch({ type: 'DELETE_TASK', payload: id });
    } catch (error) {
      const errorMessage = error.message || 'Failed to delete task';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw error;
    }
  }, []);

  const updateTaskStatus = useCallback(async (taskId, newStatus) => {
    try {
      dispatch({ type: 'CLEAR_ERROR' });
      const task = await updateTaskStatusService(taskId, newStatus);
      dispatch({ type: 'UPDATE_TASK', payload: task });
      return task;
    } catch (error) {
      const errorMessage = error.message || 'Failed to update task status';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      throw error;
    }
  }, []);

  const filterTasks = useCallback(
    (filter) => {
      const filtered = state.tasks.filter((task) => {
        if (filter.status && task.status !== filter.status) return false;
        if (filter.priority && task.priority !== filter.priority)
          return false;
        if (
          filter.search &&
          !task.title
            .toLowerCase()
            .includes(filter.search.toLowerCase()) &&
          !task.description
            .toLowerCase()
            .includes(filter.search.toLowerCase())
        )
          return false;
        return true;
      });
      return filtered;
    },
    [state.tasks]
  );

  const value = {
    ...state,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    filterTasks,
  };

  return (
    <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
  );
};
