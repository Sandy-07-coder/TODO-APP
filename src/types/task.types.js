/**
 * @typedef {'pending' | 'in_progress' | 'completed'} TaskStatus
 */

/**
 * @typedef {'high' | 'medium' | 'low'} TaskPriority
 */

/**
 * @typedef {Object} Task
 * @property {string} id - Task ID
 * @property {string} user_id - Owner user ID
 * @property {string} title - Task title
 * @property {string} [description] - Task description
 * @property {TaskStatus} status - Task status
 * @property {TaskPriority} [priority] - Task priority level
 * @property {string} [due_date] - Due date ISO string
 * @property {number} created_at - Created timestamp
 * @property {number} updated_at - Last updated timestamp
 */

/**
 * @typedef {Object} TaskFilter
 * @property {TaskStatus} [status] - Filter by status
 * @property {TaskPriority} [priority] - Filter by priority
 * @property {string} [search] - Search in title/description
 */

/**
 * @typedef {Object} TaskContextType
 * @property {Task[]} tasks - List of tasks
 * @property {boolean} isLoading - Tasks are loading
 * @property {string | null} error - Task operation error
 * @property {(title: string, description?: string, priority?: TaskPriority, due_date?: string) => Promise<Task>} createTask - Create new task
 * @property {(id: string, updates: Partial<Task>) => Promise<Task>} updateTask - Update existing task
 * @property {(id: string) => Promise<void>} deleteTask - Delete task
 * @property {(taskId: string, newStatus: TaskStatus) => Promise<void>} updateTaskStatus - Update task status
 * @property {(filter: TaskFilter) => Promise<void>} filterTasks - Apply filters
 */

export {};
