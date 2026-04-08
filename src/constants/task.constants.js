export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
};

export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
};

export const TASK_DEFAULTS = {
  PRIORITY: TASK_PRIORITY.MEDIUM,
  STATUS: TASK_STATUS.PENDING,
};

export const TASK_ERRORS = {
  EMPTY_TITLE: 'Task title cannot be empty',
  TITLE_TOO_LONG: 'Task title must be less than 200 characters',
  DESCRIPTION_TOO_LONG: 'Task description must be less than 1000 characters',
  INVALID_DATE: 'Due date must be a valid date',
  TASK_NOT_FOUND: 'Task not found',
  UNAUTHORIZED: 'You are not authorized to modify this task',
};

export const TASK_API_TIMEOUT = 10000; // 10 seconds
