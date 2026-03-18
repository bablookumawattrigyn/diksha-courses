import React from 'react';

const CourseUpdatesTab: React.FC = () => {
  return (
    <div className="course-details__panel">
      <div className="mb-3" style={{ maxWidth: 280 }}>
        <input className="form-control course-details__search" placeholder="What do you want to learn?" />
      </div>

      <div className="course-details__empty d-flex flex-column align-items-center justify-content-center">
        <div className="course-details__empty-icon">
          <span className="material-symbols-outlined">campaign</span>
        </div>
        <div className="course-details__empty-text">No new announcements yet. Stay tuned!</div>
      </div>
    </div>
  );
};

export default CourseUpdatesTab;

