import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useTasks } from '@/hooks/useTasks';
import { useConfetti } from '@/hooks/useConfetti';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import ConfettiWrapper from '@/components/ConfettiWrapper';

/**
 * DashboardPage - main task management interface
 */
const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout, isLoading: authLoading } = useAuth();
  const {
    tasks,
    isLoading,
    error,
    createTask,
    updateTaskStatus,
    deleteTask,
  } = useTasks();
  const { triggerConfetti, isAnimating } = useConfetti();

  // Redirect to auth if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/');
    }
  }, [user, authLoading, navigate]);

  const handleCreateTask = async (taskData) => {
    try {
      await createTask(
        taskData.title,
        taskData.description,
        taskData.priority,
        taskData.due_date
      );
    } catch (error) {
      console.error('Create task error:', error);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTaskStatus(taskId, newStatus);

      // Trigger confetti on task completion
      if (newStatus === 'completed') {
        triggerConfetti({ particleCount: 100, duration: 3000 });
      }
    } catch (error) {
      console.error('Update task status error:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(taskId);
      } catch (error) {
        console.error('Delete task error:', error);
      }
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border border-gray-300 border-t-primary"></div>
      </div>
    );
  }

  return (
    <ConfettiWrapper
      triggerConfetti={triggerConfetti}
      isAnimating={isAnimating}
    >
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Task Todo</h1>
              {user && (
                <p className="text-sm text-gray-600 mt-1">{user.email}</p>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 py-8">
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded text-red-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <aside className="lg:col-span-1">
              <TaskForm
                onSubmit={handleCreateTask}
                isLoading={isLoading}
                errorMessage={error}
              />
            </aside>

            {/* Tasks Section */}
            <section className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                <h2 className="text-xl font-bold mb-6 text-gray-900">
                  Your Tasks
                </h2>
                <TaskList
                  tasks={tasks}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteTask}
                  isLoading={isLoading}
                />
              </div>
            </section>
          </div>
        </main>
      </div>
    </ConfettiWrapper>
  );
};

export default DashboardPage;
