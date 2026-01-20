# DIKSHA COURSES

React + TypeScript + Redux project with SCSS

## ⚠️ Important: Coding Standards

**Before starting any work, please read [CODING_STANDARDS.md](./CODING_STANDARDS.md)**

This project follows strict coding standards:
- **Redux is MANDATORY** for all state management
- **All APIs** must go through `services/api.ts`
- **Always use Skeleton loading** for async operations
- Code must be minimal, optimized, and professional
- Components and functions must be reusable

## Project Structure

```
src/
├── assets/           # Images, icons, fonts
├── components/       # Reusable UI components
│   ├── Button/
│   ├── Card/
│   ├── Header/
│   ├── Modal/
│   ├── Sidebar/
│   └── Skeleton/    # Reusable skeleton loading component
├── hooks/           # Custom React hooks
├── layouts/         # Layout components (AppLayout)
├── pages/           # Page components
│   ├── Dashboard/
│   ├── MyLearning/
│   ├── ExploreCourses/
│   └── CourseDetails/
├── services/        # API services
├── store/           # Redux store
│   ├── slices/
│   └── hooks.ts
├── styles/          # Global SCSS files
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
```

## Setup Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm build

# Run tests
npm test
```

## Skeleton Component Usage

```tsx
import Skeleton from '@components/Skeleton';

// Basic usage
<Skeleton width="100%" height="20px" />

// Variants
<Skeleton variant="circular" width={50} height={50} />
<Skeleton variant="rounded" width="100%" height="100px" />

// Animations
<Skeleton animation="pulse" />
<Skeleton animation="wave" />
```
