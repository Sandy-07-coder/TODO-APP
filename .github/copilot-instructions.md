# Copilot Instructions - TODO App

## Code Style & Naming Conventions

- **Components**: PascalCase files and function names (`TaskCard.jsx`, `TaskForm.jsx`, `TaskList.jsx`)
- **Utilities/Hooks**: camelCase (`useTasks.js`, `useAuth.js`, `validateTask.js`)
- **Constants**: UPPER_SNAKE_CASE in `constants/` directory
- **Styling**: Tailwind CSS utility classes only - no CSS modules or inline styles
- **Async operations**: Use async/await pattern consistently, wrap in try-catch blocks

## Architecture

### Core Components Structure
```
src/
├── components/        # Reusable UI components
│   ├── TaskCard.jsx
│   ├── TaskForm.jsx
│   ├── TaskList.jsx
│   └── ConfettiWrapper.jsx
├── contexts/          # React Context (AuthContext, TaskContext)
├── hooks/             # Custom hooks (useAuth, useTasks, useConfetti)
├── services/          # Supabase integration layer
│   ├── supabase.js    # Supabase client init
│   ├── authService.js # Auth operations (signup, login, logout)
│   └── tasksService.js # CRUD operations for tasks
├── types/             # TypeScript/.JSDoc type definitions
├── utils/             # Helper functions
├── constants/         # App constants and config
└── App.jsx            # Main app component
```

### Authentication Flow
- **Provider Pattern**: AuthContext wraps entire app, manages user session state
- **Protected Routes**: Redirect unauthenticated users to login
- **Storage**: Session persisted via Supabase's built-in session management (no manual localStorage for auth tokens)
- **Logout**: Clears session and resets task context

### Task Management Layer
- **TaskContext**: Global state for task list, loading state, and errors
- **useTasks Hook**: Encapsulates all task CRUD logic and Supabase queries
- **Real-time Updates**: Subscribe to task table changes for live updates across tabs/windows

### Confetti Pattern
- **Trigger**: Fire on successful task completion (change status to "completed")
- **Library**: Use `canvas-confetti` for lightweight, performant animation
- **Implementation**: Custom `useConfetti()` hook that returns `triggerConfetti()` function
- **A11y**: Respect `prefers-reduced-motion` media query to skip animation if user prefers

## Build & Test

### Setup & Run
```bash
npm install
npm run dev           # Start Vite dev server (http://localhost:5173)
npm run build         # Production build to dist/
npm run preview       # Preview production build locally
npm run lint          # Run ESLint
npm run format        # Format with Prettier
```

### Environment Setup
Create `.env.local` with:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Testing (if implemented)
```bash
npm run test          # Vitest runner for unit tests
npm run test:ui       # Vitest UI dashboard
```

## Project Conventions

### Task Status States
- `pending` - New task, not started
- `in_progress` - Currently working on task
- `completed` - Task finished (triggers confetti)

### Error Handling
- All async operations wrapped in try-catch
- User-facing errors stored in context/state with clear messaging
- Console errors for debugging; production errors shown in UI toast/modal

### Supabase Row-Level Security (RLS)
- Tasks table: authenticated users can only read/write their own tasks (`user_id = auth.uid()`)
- Auth: Email/password authentication via Supabase Auth
- No sensitive data in RLS policies; rely on server-side validation

## Integration Points

### Supabase Client
- Initialize in `services/supabase.js` with `createClient(url, key)`
- Use anon key (fine for frontend auth) - public row-level security handles access control
- Handle connection errors gracefully in services layer

### Real-time Subscriptions
- Subscribe to task changes: `supabase.from('tasks').on('*', callback).subscribe()`
- Cleanup subscriptions in useEffect return to prevent memory leaks
- Only subscribe after user authenticated

### API Surface for Tasks
- `getTasks()` - Fetch user's tasks
- `createTask(title, description)` - Add new task
- `updateTask(id, updates)` - Modify task (status, title, etc.)
- `deleteTask(id)` - Remove task
- All return promises and handle errors

## Security Considerations

- **Environment Variables**: Never commit `.env.local` - use `.env.example` for reference
- **Token Handling**: Supabase SDK handles JWT tokens automatically; don't expose in URLs
- **RLS Bypass**: Never bypass Supabase RLS - always use authenticated client
- **Auth State**: Don't trust client-side auth state alone for sensitive operations; verify in Supabase RLS policies
- **Input Validation**: Validate task title length and content on frontend; Supabase DB constraints as fallback

## Confetti Feature Details

- **Trigger**: When task status changes from `pending`/`in_progress` to `completed`
- **Implementation Example**:
  ```javascript
  // In TaskCard or TaskList update handler
  const handleCompleteTask = async (taskId) => {
    await updateTask(taskId, { status: 'completed' });
    triggerConfetti(); // Fire animation
  };
  ```
- **Library**: Import from `canvas-confetti`
- **Performance**: Confetti animation is GPU-accelerated; safe for rapid-fire completions

## Key Files to Review

- `.env.example` - Environment variable reference
- `src/contexts/AuthContext.jsx` - Auth state management pattern
- `src/services/supabase.js` - Supabase client configuration
- `src/hooks/useTasks.js` - Task CRUD hook example
- `vite.config.js` - Build config (if using Vite)

---

**Last Updated**: April 2026  
**Stack**: React + Tailwind CSS + Supabase + canvas-confetti
