import { getSupabase } from './supabase';
import { TASK_ERRORS } from '@/constants/task.constants';

/**
 * Create a new task
 * @param {string} title - Task title
 * @param {string} [description] - Task description
 * @param {string} [priority] - Task priority (low, medium, high)
 * @param {string} [due_date] - Task due date
 * @returns {Promise<Object>} Created task object
 */
export const createTask = async (title, description = '', priority = 'medium', due_date = null) => {
  try {
    const supabase = getSupabase();
    
    if (!title || title.trim().length === 0) {
      throw new Error(TASK_ERRORS.EMPTY_TITLE);
    }

    // Get current authenticated user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        throw new Error('User not authenticated');
      }

      // Insert task with user_id from authenticated session
      const { data, error } = await supabase
        .from('tasks')
        .insert({
          title: title.trim(),
          description: description.trim(),
          priority,
          due_date,
          status: 'pending',
          user_id: user.id,
        })
        .select()
        .single();

      if (error) {
        throw new Error(error.message);
      }

      return data;
    } catch (error) {
      console.error('Create task error:', error);
      throw new Error(error.message || 'Failed to create task');
    }
};

/**
 * Get all tasks for current user
 * @returns {Promise<Array>} Array of tasks
 */
export const getTasks = async () => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data || [];
  } catch (error) {
    console.error('Get tasks error:', error);
    throw new Error(error.message || TASK_ERRORS.TASK_NOT_FOUND);
  }
};

/**
 * Update an existing task
 * @param {string} id - Task ID
 * @param {Partial<Object>} updates - Updates to apply
 * @returns {Promise<Object>} Updated task object
 */
export const updateTask = async (id, updates) => {
  try {
    const supabase = getSupabase();

    const { data, error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  } catch (error) {
    console.error('Update task error:', error);
    throw new Error(error.message || 'Failed to update task');
  }
};

/**
 * Delete a task
 * @param {string} id - Task ID
 * @returns {Promise<void>}
 */
export const deleteTask = async (id) => {
  try {
    const supabase = getSupabase();

    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    console.error('Delete task error:', error);
    throw new Error(error.message || 'Failed to delete task');
  }
};

/**
 * Subscribe to real-time task changes
 * @param {Function} callback - Callback function for task changes
 * @returns {Object} Subscription object with unsubscribe method
 */
export const subscribeToTaskChanges = (callback) => {
  try {
    const supabase = getSupabase();

    return supabase
      .from('tasks')
      .on('*', (payload) => {
        callback(payload);
      })
      .subscribe();
  } catch (error) {
    console.error('Subscribe to task changes error:', error);
    return {};
  }
};

/**
 * Update task status
 * @param {string} id - Task ID
 * @param {string} status - New status (pending, in_progress, completed)
 * @returns {Promise<Object>} Updated task
 */
export const updateTaskStatus = async (id, status) => {
  try {
    return await updateTask(id, { status });
  } catch (error) {
    console.error('Update task status error:', error);
    throw error;
  }
};
