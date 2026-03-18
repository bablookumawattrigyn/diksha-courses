import React, { Suspense, useMemo } from 'react';
import { NavLink, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import './CourseDetails.scss';

type TabKey =
  | 'about'
  | 'lessons'
  | 'assignments'
  | 'scores'
  | 'course-updates'
  | 'ask-diksha'
  | 'course-discussions'
  | 'mock-test';

type CourseLike = {
  id: number | string;
  title: string;
};

const AboutTab = React.lazy(() => import('./tabs/AboutTab'));
const LessonsTab = React.lazy(() => import('./tabs/LessonsTab'));
const AssignmentsTab = React.lazy(() => import('./tabs/AssignmentsTab'));
const ScoresTab = React.lazy(() => import('./tabs/ScoresTab'));
const CourseUpdatesTab = React.lazy(() => import('./tabs/CourseUpdatesTab'));
const SimpleEmptyTab = React.lazy(() => import('./tabs/SimpleEmptyTab'));

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'about', label: 'About the Course' },
  { key: 'lessons', label: 'Lessons' },
  { key: 'assignments', label: 'Assignments' },
  { key: 'scores', label: 'Scores' },
  { key: 'course-updates', label: 'Course Updates' },
  { key: 'ask-diksha', label: 'Ask DIKSHA' },
  { key: 'course-discussions', label: 'Course Discussions' },
  { key: 'mock-test', label: 'Mock Test' },
];

function useActiveTabKey(): TabKey {
  const location = useLocation();
  const maybeKey = (location.pathname.split('/').pop() || 'about') as TabKey;
  const valid = TABS.some(t => t.key === maybeKey);
  return valid ? maybeKey : 'about';
}

const CourseDetails: React.FC = () => {
  const { id } = useParams();
  const location = useLocation();
  const activeKey = useActiveTabKey();

  const courseTitle = useMemo(() => {
    const stateCourse = (location.state as any)?.course as CourseLike | undefined;
    return stateCourse?.title || 'Course Name';
  }, [location.state]);

  const activeLabel = useMemo(() => TABS.find(t => t.key === activeKey)?.label || 'About the Course', [activeKey]);

  return (
    <div className="course-details">
      <div className="course-details__header">
        <h1 className="mb-1">{activeLabel}</h1>
        <nav aria-label="breadcrumb mb-3">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/my-learning">My Learning</a></li>
            <li className="breadcrumb-item"><span className="fw-semibold">{courseTitle}</span></li>
            <li className="breadcrumb-item active" aria-current="page">{activeLabel}</li>
          </ol>
        </nav>
      </div>

      <div className="course-details__tabs">
        {TABS.map(t => (
          <NavLink
            key={t.key}
            to={`/my-learning/${id}/${t.key}`}
            className={({ isActive }) => `course-details__tab ${isActive ? 'course-details__tab--active' : ''}`}
          >
            {t.label}
          </NavLink>
        ))}
      </div>

      <div className="course-details__content">
        <Suspense fallback={<div className="course-details__panel text-muted">Loading...</div>}>
          <Routes>
            <Route index element={<Navigate to="about" replace />} />
            <Route path="about" element={<AboutTab courseTitle={courseTitle} />} />
            <Route path="lessons" element={<LessonsTab />} />
            <Route path="assignments" element={<AssignmentsTab />} />
            <Route path="scores" element={<ScoresTab />} />
            <Route path="course-updates" element={<CourseUpdatesTab />} />
            <Route path="ask-diksha" element={<SimpleEmptyTab title="Ask DIKSHA" />} />
            <Route path="course-discussions" element={<SimpleEmptyTab title="Course Discussions" />} />
            <Route path="mock-test" element={<SimpleEmptyTab title="Mock Test" />} />
            <Route path="*" element={<Navigate to="about" replace />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
};

export default CourseDetails;
