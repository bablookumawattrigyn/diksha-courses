# DIKSHA COURSES - Coding Standards

This document outlines the coding standards and best practices for the DIKSHA COURSES project. **Always follow these guidelines** when working on this codebase.

## 📋 Table of Contents
1. [Core Principles](#core-principles)
2. [Code Quality Standards](#code-quality-standards)
3. [Redux State Management](#redux-state-management)
4. [API Management](#api-management)
5. [Component Development](#component-development)
6. [Loading States & Skeletons](#loading-states--skeletons)
7. [Code Organization](#code-organization)

---

## 🎯 Core Principles

### 1. **Code Should Be Minimal**
- Write only what is necessary
- Avoid over-engineering
- Remove unused code, imports, and variables
- Keep functions focused and single-purpose
- Use concise syntax where appropriate

```typescript
// ❌ BAD - Verbose
const handleClick = () => {
  if (isActive === true) {
    setActive(false);
  } else {
    setActive(true);
  }
};

// ✅ GOOD - Minimal
const handleClick = () => setActive(!isActive);
```

### 2. **Code Should Be Optimized**
- Use React.memo() for expensive components
- Implement useMemo() and useCallback() when appropriate
- Avoid unnecessary re-renders
- Lazy load routes and heavy components
- Optimize bundle size

```typescript
// ✅ GOOD - Optimized
const ExpensiveComponent = React.memo(({ data }: Props) => {
  const processedData = useMemo(() => processData(data), [data]);
  return <div>{processedData}</div>;
});
```

### 3. **Code Should Be Professional**
- Use meaningful variable and function names
- Add JSDoc comments for complex functions
- Follow TypeScript best practices
- Consistent code formatting
- Proper error handling

```typescript
// ✅ GOOD - Professional
/**
 * Fetches course details from the API
 * @param courseId - The unique identifier for the course
 * @returns Promise resolving to course details
 */
export const fetchCourseDetails = async (courseId: string): Promise<Course> => {
  try {
    const response = await httpClient.get(`/courses/${courseId}`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch course details:', error);
    throw error;
  }
};
```

---

## 🔴 **MOST IMPORTANT: Always Use Redux**

### ⚠️ **CRITICAL RULE: Redux is MANDATORY for ALL state management**

- **Never use useState for shared/global state**
- **Never use Context API for application state**
- **Always dispatch actions through Redux**
- **Always use selectors from Redux store**
- **Use local state (useState) ONLY for UI-only state** (e.g., modal open/close, form input values before submission)

### Redux Pattern:

```typescript
// ✅ GOOD - Using Redux
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { fetchCourses } from '@store/slices/coursesSlice';

const MyComponent = () => {
  const dispatch = useAppDispatch();
  const { courses, loading, error } = useAppSelector(state => state.courses);

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  if (loading) return <Skeleton />;
  return <CourseList courses={courses} />;
};
```

```typescript
// ❌ BAD - Using useState for shared data
const [courses, setCourses] = useState([]);
useEffect(() => {
  fetchCourses().then(setCourses);
}, []);
```

### Redux Slice Example:

```typescript
// store/slices/coursesSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as coursesAPI from '@services/api';

export const fetchCourses = createAsyncThunk(
  'courses/fetchCourses',
  async (_, { rejectWithValue }) => {
    try {
      return await coursesAPI.getCourses();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const coursesSlice = createSlice({
  name: 'courses',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default coursesSlice.reducer;
```

---

## 🌐 API Management

### Rule: **ALL API calls MUST go through `src/services/api.ts`**

- Never make direct API calls in components
- Centralize all API endpoints in `api.ts`
- Use consistent error handling
- Always use the httpClient from `src/services/httpClient.ts`

### API Service Structure:

```typescript
// services/api.ts
import { httpClient } from './httpClient';
import { Course, CourseDetails } from '@types/course';

export const coursesAPI = {
  // Get all courses
  getCourses: async (): Promise<Course[]> => {
    const response = await httpClient.get('/courses');
    return response.data;
  },

  // Get course details
  getCourseDetails: async (id: string): Promise<CourseDetails> => {
    const response = await httpClient.get(`/courses/${id}`);
    return response.data;
  },

  // Create course
  createCourse: async (data: CreateCourseDTO): Promise<Course> => {
    const response = await httpClient.post('/courses', data);
    return response.data;
  },

  // Update course
  updateCourse: async (id: string, data: UpdateCourseDTO): Promise<Course> => {
    const response = await httpClient.put(`/courses/${id}`, data);
    return response.data;
  },

  // Delete course
  deleteCourse: async (id: string): Promise<void> => {
    await httpClient.delete(`/courses/${id}`);
  },
};
```

### Using API in Redux:

```typescript
// store/slices/coursesSlice.ts
import { createAsyncThunk } from '@reduxjs/toolkit';
import * as coursesAPI from '@services/api';

export const fetchCourses = createAsyncThunk(
  'courses/fetchCourses',
  async () => await coursesAPI.getCourses()
);
```

---

## 🧩 Component Development

### Code and Functions Should Be Reusable

- Extract common logic into custom hooks
- Create reusable components
- Use composition over duplication
- Write utility functions for shared logic

### Reusable Component Example:

```typescript
// components/Card/Card.tsx
interface CardProps {
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ 
  title, 
  children, 
  actions, 
  className 
}) => {
  return (
    <div className={`card ${className || ''}`}>
      <div className="card__header">
        <h3>{title}</h3>
        {actions && <div className="card__actions">{actions}</div>}
      </div>
      <div className="card__body">{children}</div>
    </div>
  );
};
```

### Reusable Hook Example:

```typescript
// hooks/useDebounce.ts
import { useEffect, useState } from 'react';

export const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};
```

---

## ⏳ Loading States & Skeletons

### **ALWAYS use Skeleton Loading** - It's MANDATORY

- **Never show blank screens during loading**
- **Always use the reusable Skeleton component** from `@components/Skeleton`
- **Match skeleton shape to actual content layout**
- **Show skeletons for async operations**

### Skeleton Usage Pattern:

```typescript
// ✅ GOOD - Using Skeleton
import Skeleton from '@components/Skeleton';
import { useAppSelector } from '@store/hooks';

const CourseList = () => {
  const { courses, loading } = useAppSelector(state => state.courses);

  if (loading) {
    return (
      <div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="course-card-skeleton">
            <Skeleton variant="rounded" width="100%" height={200} />
            <Skeleton width="80%" height={24} style={{ marginTop: 16 }} />
            <Skeleton width="60%" height={16} style={{ marginTop: 8 }} />
          </div>
        ))}
      </div>
    );
  }

  return <CourseGrid courses={courses} />;
};
```

### Skeleton Component Usage:

```typescript
// Basic skeleton
<Skeleton width="100%" height="20px" />

// Variants
<Skeleton variant="circular" width={50} height={50} />
<Skeleton variant="rounded" width="100%" height={100} />
<Skeleton variant="rectangular" width="100%" height={200} />

// Animations
<Skeleton animation="pulse" />
<Skeleton animation="wave" />
```

### Loading States in Redux:

```typescript
// Always track loading in Redux state
const initialState = {
  data: [],
  loading: false,  // ✅ Always include loading state
  error: null,
};

// Update loading in async thunks
export const fetchData = createAsyncThunk('data/fetch', async () => {
  // Loading will be handled automatically by Redux Toolkit
});
```

---

## 📁 Code Organization

### File Structure Standards:

```
src/
├── components/          # Reusable UI components
│   └── ComponentName/
│       ├── ComponentName.tsx
│       ├── ComponentName.scss
│       └── index.ts
├── pages/              # Page components (route-level)
│   └── PageName/
│       ├── PageName.tsx
│       ├── PageName.scss
│       └── index.ts
├── store/              # Redux store
│   ├── store.ts
│   └── slices/
│       └── sliceName.ts
├── services/           # API and external services
│   ├── api.ts          # ⚠️ ALL APIs go here
│   └── httpClient.ts
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
└── types/              # TypeScript type definitions
```

### Import Order:

```typescript
// 1. React and React-related
import React from 'react';
import { useNavigate } from 'react-router-dom';

// 2. Third-party libraries
import { useAppDispatch, useAppSelector } from '@store/hooks';

// 3. Material UI
import SearchIcon from '@mui/icons-material/Search';

// 4. Internal components
import Skeleton from '@components/Skeleton';
import Button from '@components/Button';

// 5. Internal utilities and types
import { formatDate } from '@utils/helpers';
import { Course } from '@types/course';

// 6. Styles
import './Component.scss';
```

---

## ✅ Checklist Before Committing

- [ ] Code is minimal and optimized
- [ ] Using Redux for all shared state (NOT useState/Context)
- [ ] All API calls go through `services/api.ts`
- [ ] Components and functions are reusable
- [ ] Skeleton loading is implemented for async operations
- [ ] TypeScript types are properly defined
- [ ] No console.logs or debug code left
- [ ] Error handling is implemented
- [ ] Code follows professional standards

---

## 🚫 Common Mistakes to Avoid

1. **❌ Using useState for shared data** → ✅ Use Redux
2. **❌ Making API calls directly in components** → ✅ Use `services/api.ts`
3. **❌ Showing blank screens during loading** → ✅ Use Skeleton
4. **❌ Creating non-reusable components** → ✅ Extract common patterns
5. **❌ Ignoring TypeScript types** → ✅ Always type your code
6. **❌ Not handling errors** → ✅ Implement proper error handling

---

## 📝 Notes

- **Always refer to this document** when starting new work
- **Update this document** if new patterns emerge
- **When in doubt, follow Redux-first approach**

---

**Last Updated:** January 2026  
**Maintained By:** Development Team
