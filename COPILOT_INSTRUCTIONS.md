# GitHub Copilot Instructions - React TODO App with Supabase

## Project Overview
- **Type**: Simple Task Management Application
- **Key Feature**: Confetti animation celebration on task completion
- **Tech Stack**: React, Tailwind CSS, Supabase (Backend), Email/Password Auth

---

## 1. RECOMMENDED PROJECT STRUCTURE for React + Supabase Apps

### A. High-Level Directory Organization
```
todo-app/
├── .github/
│   └── workflows/           (CI/CD configurations)
├── public/                  (Static assets)
├── src/
│   ├── components/          (Reusable UI components)
│   ├── pages/               (Page-level components/routes)
│   ├── hooks/               (Custom React hooks)
│   ├── services/            (API & business logic)
│   ├── contexts/            (React Context providers)
│   ├── utils/               (Utility functions, helpers)
│   ├── types/               (TypeScript type definitions)
│   ├── styles/              (Global styles, Tailwind configs)
│   ├── constants/           (App constants, magic strings)
│   ├── App.jsx              (Root component)
│   └── main.jsx             (Entry point)
├── tests/                   (Test files)
├── .env.example             (Environment variables template)
├── .env.local               (Local environment - gitignored)
├── vite.config.js           (Vite/build configuration)
└── package.json
```

### B. Rationale for This Structure
- **Separation of Concerns**: Services handle API/logic, components handle UI/presentation
- **Scalability**: Easy to add new features without touching existing structure
- **Testability**: Services and hooks can be tested independently
- **Maintainability**: Clear separation between data layer and presentation

---

## 2. BEST PRACTICES FOR COMPONENT ORGANIZATION

### A. Component Hierarchy
```
App (root)
├── AuthContext Provider
├── Layout (if needed)
│   ├── Header
│   ├── MainContent
│   │   ├── TaskList (container/smart component)
│   │   │   ├── TaskItem (presentational/dumb component)
│   │   │   ├── TaskFilter
│   │   │   └── TaskSort
│   │   ├── TaskForm (form component)
│   │   └── ConfettiAnimation
│   └── Footer
└── AuthPages (LoginPage, SignupPage)
```

### B. Component Classification

**1. Container/Smart Components** (handle state & logic)
   - Fetch data from services
   - Manage application state
   - Pass props down to presentational components
   - Examples: `TaskListContainer.jsx`, `LoginPage.jsx`

**2. Presentational/Dumb Components** (receive props, render UI)
   - Pure functional components
   - No side effects or API calls
   - Easy to test and reuse
   - Examples: `TaskItem.jsx`, `Button.jsx`, `TaskForm.jsx`

**3. Layout Components** (structural)
   - Define page layout structure
   - May manage viewport/sidebar state
   - Examples: `MainLayout.jsx`, `AuthLayout.jsx`

### C. File Naming Conventions
- **Files**: PascalCase for components (`TaskItem.jsx`)
- **Utilities/Hooks**: camelCase (`useAuth.js`, `useLocalStorage.js`)
- **Styles**: Match component name + `.module.css` or use Tailwind classes
- **Constants**: UPPER_SNAKE_CASE (`TASK_PRIORITY_LEVELS.js`)

### D. Component Best Practices
- Keep components focused on single responsibility
- Extract reusable logic into custom hooks
- Use composition over inheritance
- Prefer controlled components for forms
- Memoize expensive components with `React.memo()`
- Destructure props at the top of component

---

## 3. AUTH FLOW PATTERNS WITH SUPABASE

### A. Authentication Architecture

**Flow Overview:**
```
User Visits App
    ↓
Check Session (useAuthContext hook)
    ↓
├─ Session Exists → Load User Data → Protected Routes
│
└─ No Session → Show Auth Pages (Login/Signup)
    ↓
User Submits Credentials
    ↓
Supabase Auth Service Validates
    ↓
├─ Success → Store Session Token → Redirect to Dashboard
│
└─ Error → Show Error Message
```

### B. Context-Based Auth State Management
- **Use React Context for global auth state**: Avoids prop drilling
- **Provider Component**: `AuthContext.jsx` wraps entire app
- **Custom Hook**: `useAuth()` for accessing auth state anywhere
- **Session Persistence**: Check `localStorage` or Supabase session on app load
- **Protected Routes**: Check auth state before rendering protected pages

### C. Key Auth Patterns

**1. Session Management**
   - Store JWT token from Supabase (handle automatically or use localStorage)
   - Refresh tokens on app load
   - Clear tokens on logout
   - Add token to Authorization header on API requests

**2. Error Handling**
   - Invalid credentials → Show user-friendly message
   - Network errors → Retry with exponential backoff
   - Token expiration → Auto-refresh or redirect to login
   - Email verification → Show verification pending state

**3. Protected Routes Pattern**
   - Check if user is authenticated before rendering
   - Show loading state while checking auth
   - Redirect to login if not authenticated
   - Use route guards or middleware components

### D. Supabase Client Initialization
- Initialize Supabase client once in app (prevent multiple instances)
- Store in context or create module-level singleton
- Pass through custom hook (`useSupabase()`) to components
- Keep API keys in environment variables (`.env.local`)

### E. Security Considerations
- Never expose private API keys in frontend code
- Use environment variables for sensitive config
- Implement Row-Level Security (RLS) in Supabase database
- Validate user input on frontend AND backend
- Use HTTPS only in production

---

## 4. TYPICAL FILE/FOLDER CONVENTIONS for React + Supabase Stack

### A. Services Layer Structure
```
services/
├── auth/
│   ├── authService.js          (Login, signup, logout)
│   ├── sessionService.js        (Session management)
│   └── authErrors.js            (Auth-specific error handling)
├── tasks/
│   ├── taskService.js           (CRUD operations)
│   └── taskValidation.js        (Input validation)
├── supabase/
│   ├── client.js                (Supabase client initialization)
│   └── config.js                (Supabase configuration)
└── api/
    └── httpClient.js            (Shared HTTP utilities)
```

### B. Hooks Organization
```
hooks/
├── useAuth.js                   (Auth state & methods)
├── useLocalStorage.js           (Persist data to localStorage)
├── useFetch.js                  (Data fetching with loading/error states)
├── useForm.js                   (Form state management)
├── usePagination.js             (Pagination logic)
├── useConfetti.js               (Confetti animation trigger)
└── useDebounce.js               (Debounce utility)
```

### C. Context Organization
```
contexts/
├── AuthContext.jsx              (Auth state provider)
├── TaskContext.jsx              (Task state provider)
└── CelebrationContext.jsx       (Confetti celebration state)
```

### D. Types/TypeScript Conventions
```
types/
├── auth.types.ts                (User, Session types)
├── task.types.ts                (Task, TaskFilter types)
├── api.types.ts                 (API request/response types)
└── common.types.ts              (Shared types, enums)
```

### E. Constants Convention
```
constants/
├── auth.constants.js            (Auth-related constants)
├── task.constants.js            (Task priority, status enums)
├── validation.constants.js       (Regex patterns, validation rules)
├── api.constants.js             (API endpoints, timeouts)
└── ui.constants.js              (Colors, breakpoints, sizes)
```

### F. Environment Variables Naming
```
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_APP_ENV=development
VITE_API_TIMEOUT=5000
```

---

## 5. BUILD AND TEST SETUP RECOMMENDATIONS

### A. Recommended Build Tool: Vite

**Why Vite over Create React App:**
- ⚡ 10-100x faster HMR (Hot Module Replacement)
- 🚀 Optimized production builds
- 📦 Better tree-shaking and code splitting
- 🔧 Simpler configuration

**Vite Config Essentials:**
- Environment variable handling (VITE_ prefix)
- CSS module support
- Tailwind CSS integration
- Alias paths for clean imports (`@/components`)
- Source map generation for debugging

### B. Testing Setup Recommendations

**Unit Testing Framework:**
- **Framework**: Vitest (Vite-native, faster than Jest)
- **Assertion Library**: Chai or Vitest built-in expect
- **Location**: `tests/unit/` or colocate with components

**Component Testing:**
- **Framework**: Vitest + React Testing Library
- **Approach**: Test behavior not implementation
- **Location**: `tests/integration/` or `__tests__/` folders

**E2E Testing:**
- **Framework**: Playwright or Cypress
- **Scenarios**: Auth flow, task CRUD, confetti trigger
- **Location**: `tests/e2e/`

**Test Naming Convention:**
- `ComponentName.test.jsx` or `ComponentName.spec.jsx`
- Group tests by feature: `describe('TaskItem', () => { ... })`

### C. Code Quality & Linting

**ESLint Setup:**
- Use ESLint with React plugin
- Config: `eslint-config-react-app` or custom
- Rules: Enforce naming conventions, unused variables, hooks rules

**Prettier Integration:**
- Auto-format code on save
- Config in `.prettierrc` or `package.json`
- Integrate with ESLint to avoid conflicts

**TypeScript (Optional but Recommended):**
- Add type safety without overhead
- Enable `strict: true` in `tsconfig.json`
- Type all props, return values, state

### D. Development Environment Setup

**Package Manager**: npm or pnpm (faster)

**Essential Dev Dependencies:**
```
- @vitejs/plugin-react          (React plugin for Vite)
- tailwindcss                   (Styling)
- @supabase/supabase-js         (Supabase client)
- react-router-dom              (Client-side routing)
- axios or fetch                (HTTP requests)
- zustand or context            (State management)
- zod or yup                    (Data validation)
- vitest                        (Testing)
- @testing-library/react        (Component testing)
- eslint & prettier             (Code quality)
```

### E. Build Optimization Strategies

**Code Splitting:**
- Use React.lazy() for route-based code splitting
- Split vendor bundles (React, libraries) separately
- Lazy load heavy components like Confetti library

**Asset Optimization:**
- Compress images (use modern formats: WebP)
- Minify CSS and JavaScript in production
- Enable gzip compression on server

**Performance Monitoring:**
- Measure Core Web Vitals (LCP, CLS, FID)
- Use React Profiler during development
- Monitor bundle size with `vite-plugin-visualizer`

### F. Deployment Configuration

**Environment Management:**
- Development environment (.env.local)
- Staging environment (.env.staging)
- Production environment (.env.production)
- Never commit `.env` files with secrets

**Build Command:**
```
npm run build → Output to dist/
```

**Deployment Platforms:**
- Vercel (recommended for React + Supabase)
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

---

## 6. SPECIAL CONSIDERATIONS FOR CONFETTI FEATURE

### A. Animation Library Recommendation
- **Library**: Use lightweight library like `canvas-confetti` (~8KB)
- **Integration**: Create custom hook `useConfetti()` for reusability
- **Trigger Point**: Fire animation after successful task completion API call

### B. Implementation Pattern
```
1. Task completion → API call to Supabase
2. Success response → Trigger celebration context
3. CelebrationContext → Fire confetti animation
4. Reset state after animation completes
```

### C. Performance Considerations
- Don't block task update on animation completion
- Animation runs in separate canvas layer
- Clean up animations on component unmount
- Consider user preferences (prefers-reduced-motion)

---

## 7. GIT & PROJECT WORKFLOW CONVENTIONS

### A. Branch Naming
```
feature/task-xxxxxx             (New features)
fix/bug-short-description       (Bug fixes)
refactor/module-optimization    (Code improvements)
docs/update-readme              (Documentation)
```

### B. Commit Message Convention
```
feat: Add task deletion functionality
fix: Resolve auth token expiration bug
docs: Update setup instructions
refactor: Simplify task filtering logic
test: Add tests for TaskItem component
```

### C. PR Description Template
- **What**: What changes are made
- **Why**: Why these changes were needed
- **How**: How to test the changes
- **Breaking Changes**: Any breaking changes

---

## 8. RECOMMENDED TOOLS & EXTENSIONS

**VS Code Extensions:**
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Prettier - Code formatter
- ESLint
- Thunder Client or REST Client (API testing)

**Browser DevTools:**
- React Developer Tools
- Redux DevTools (if using Redux)
- Supabase Studio (for database inspection)

---

## KEY TAKEAWAYS FOR COPILOT INSTRUCTIONS

1. **Structure**: Services handle logic, components handle UI
2. **Auth**: Use Context + custom hooks for global auth state
3. **Components**: Separate smart and presentational components
4. **Conventions**: PascalCase files, camelCase functions, UPPER_SNAKE_CASE constants
5. **Build**: Use Vite for fast development and optimized builds
6. **Testing**: Implement unit, integration, and E2E tests with Vitest + RTL
7. **Environment**: Use .env files for sensitive configuration
8. **Supabase**: Initialize client once, use through context/hooks
9. **Performance**: Code split routes, lazy load components, optimize assets
10. **Confetti**: Use custom hook pattern for animation reusability with prefers-reduced-motion support
