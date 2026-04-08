# Task Todo App

A simple yet elegant task management application built with React, Tailwind CSS, and Supabase. Celebrate task completion with confetti animations!

## Features

- ✅ **Task Management**: Create, update, delete, and manage your daily tasks
- 🔐 **Secure Authentication**: Email/password authentication via Supabase
- 📊 **Task Filtering**: Filter tasks by status (pending, in progress, completed)
- 🎉 **Celebration Animation**: Confetti animation on task completion
- 📱 **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- ⚡ **Real-time Updates**: Live task updates across tabs/windows
- ♿ **Accessible**: Respects user preferences (prefers-reduced-motion)

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth)
- **Testing**: Vitest + React Testing Library
- **Code Quality**: ESLint + Prettier
- **Animation**: canvas-confetti

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm or pnpm
- Supabase account (free tier available at [supabase.com](https://supabase.com))

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd todo-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Set up Supabase database**

Create these tables in your Supabase project:

```sql
-- Users table (auto-created by Supabase Auth)

-- Tasks table
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  priority VARCHAR(10) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  due_date DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS on tasks table
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can only access their own tasks" ON tasks
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own tasks" ON tasks
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

5. **Start development server**
```bash
npm run dev
```

Visit http://localhost:5173 in your browser.

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run tests
npm run test

# Run tests with UI
npm run test:ui

# Run linter
npm run lint

# Format code
npm run format
```

## Project Structure

See [.github/copilot-instructions.md](.github/copilot-instructions.md) for detailed architecture documentation.

```
src/
├── components/        # Reusable UI components
├── pages/            # Page-level components
├── contexts/         # React Context providers
├── hooks/            # Custom React hooks
├── services/         # API services (Supabase)
├── utils/            # Helper functions
├── types/            # JSDoc type definitions
├── constants/        # App constants
├── App.jsx           # Root component
└── main.jsx          # Entry point
```

## Key Features Implementation

### Task Status Flow
- **Pending**: New task, not started
- **In Progress**: Currently being worked on
- **Completed**: Finished (triggers confetti! 🎉)

### Authentication
- Email/password signup and login
- Session persistence via Supabase
- Automatic token refresh
- Protected routes

### Real-time Updates
- Subscribe to task changes
- Live updates across browser tabs
- No manual refresh needed

## Confetti Celebration

When you mark a task as completed, a confetti animation is triggered to celebrate your progress! The animation respects user accessibility preferences (prefers-reduced-motion).

## Development Guidelines

See [.github/copilot-instructions.md](.github/copilot-instructions.md) for:
- Code style and naming conventions
- Component organization best practices
- Architecture decisions
- Security considerations
- Testing strategies

## Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test -- --coverage
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

Build the app:
```bash
npm run build
```

The `dist/` folder is ready to be deployed on any static hosting service.

## Troubleshooting

### "Supabase URL and Anon Key are required"
Ensure `.env.local` is properly configured with your Supabase credentials.

### Tasks not loading
Check browser console for errors. Verify Supabase RLS policies are correctly set.

### Confetti not showing
Check if user has `prefers-reduced-motion` enabled in OS settings.

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## Security

- Never commit `.env.local` - it's in `.gitignore`
- All Supabase connections use environment variables
- Row-Level Security (RLS) policies protect user data
- Tokens are handled automatically by Supabase SDK

## License

MIT License - see LICENSE file for details

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Happy task managing!** 🚀
