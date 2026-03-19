import React from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/Dashboard';
import MyLearning from './pages/MyLearning';
import ExploreCourses from './pages/ExploreCourses';
import CourseDetails from './pages/CourseDetails';
import CheckYourKnowledge from './pages/CheckYourKnowledge/CheckYourKnowledge';
import ChapterMockTest from './pages/ChapterMockTest/ChapterMockTest';
import MockTestSubmitted from './pages/MockTestSubmitted/MockTestSubmitted';
import DetailedTestSummary from './pages/DetailedTestSummary/DetailedTestSummary';
import './App.scss';

const CourseRedirect: React.FC = () => {
  const { id } = useParams();
  return <Navigate to={`/course-details/${id}/about`} replace />;
};

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="my-learning" element={<MyLearning />} />
        <Route path="explore-courses" element={<ExploreCourses />} />
        {/* Back-compat route */}
        <Route path="course/:id" element={<CourseRedirect />} />
        <Route path="my-learning/:id/*" element={<CourseDetails />} />
        <Route path="check-your-knowledge" element={<CheckYourKnowledge />} />
        <Route path="chapter-mock-test" element={<ChapterMockTest />} />
        <Route path="mock-test-submitted" element={<MockTestSubmitted />} />
        <Route path="detailed-test-summary" element={<DetailedTestSummary />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
};

export default App;
