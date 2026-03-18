import React from 'react';

type Props = {
  title: string;
};

const SimpleEmptyTab: React.FC<Props> = ({ title }) => {
  return (
    <div className="course-details__panel">
      <div className="card course-details__card">
        <div className="card-body">
          <div className="fw-semibold mb-1">{title}</div>
          <div className="text-muted">Content will be added here as per API integration.</div>
        </div>
      </div>
    </div>
  );
};

export default SimpleEmptyTab;

