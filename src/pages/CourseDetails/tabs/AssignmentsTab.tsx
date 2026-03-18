import React from 'react';

const AssignmentCard: React.FC<{
  title: string;
  statusColorClass: string;
  disabled?: boolean;
}> = ({ title, statusColorClass, disabled }) => {
  return (
    <div className={`course-details__assignment card ${disabled ? 'course-details__assignment--disabled' : ''}`}>
      <div className={`course-details__assignment-top ${statusColorClass}`} />
      <div className="card-body">
        <div className="course-details__assignment-label">Assignment Title</div>
        <div className="course-details__assignment-title">{title}</div>

        <div className="course-details__assignment-meta">
          <div>
            <div className="course-details__assignment-k">Topic</div>
            <div className="course-details__assignment-v">Crop Production</div>
          </div>
          <div>
            <div className="course-details__assignment-k">Type</div>
            <div className="course-details__assignment-v">Group Assignment</div>
          </div>
          <div>
            <div className="course-details__assignment-k">Start Date</div>
            <div className="course-details__assignment-v">20 Jan 2022</div>
          </div>
          <div className="d-flex justify-content-between">
            <div>
              <div className="course-details__assignment-k">Attempts</div>
              <div className="course-details__assignment-v">1 of 4 Attempts</div>
            </div>
            <div className="text-end">
              <div className="course-details__assignment-k">Deadline</div>
              <div className="course-details__assignment-v">31 Feb 2022</div>
              <div className="course-details__assignment-k mt-1">Total Marks</div>
              <div className="course-details__assignment-v">20 Marks</div>
            </div>
          </div>
        </div>
      </div>
      <div className="card-footer pt-0">
        <button className={`btn btn-sm w-100 ${disabled ? 'btn-secondary' : 'btn-primary'}`}>View Assignment</button>
      </div>
    </div>
  );
};

const AssignmentsTab: React.FC = () => {
  return (
    <div className="course-details__panel">
      <div className="course-details__assign-filters d-flex align-items-center gap-4 mb-3">
        <div className="d-flex align-items-center gap-2">
          <span className="course-details__dot course-details__dot--blue" />
          <span>Not Started</span>
        </div>
        <div className="d-flex align-items-center gap-2">
          <span className="course-details__dot course-details__dot--green" />
          <span>Submitted</span>
        </div>
        <div className="d-flex align-items-center gap-2">
          <span className="course-details__dot course-details__dot--orange" />
          <span>Deadline near</span>
        </div>
        <div className="d-flex align-items-center gap-2">
          <span className="course-details__dot course-details__dot--red" />
          <span>Overdue</span>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-4">
          <AssignmentCard title="Crop Production Practicals" statusColorClass="course-details__assignment-top--blue" />
        </div>
        <div className="col-md-4">
          <AssignmentCard title="Crop Production Practicals" statusColorClass="course-details__assignment-top--orange" />
        </div>
        <div className="col-md-4">
          <AssignmentCard title="Crop Production Practicals" statusColorClass="course-details__assignment-top--red" />
        </div>
        <div className="col-md-4">
          <AssignmentCard title="Crop Production Practicals" statusColorClass="course-details__assignment-top--green" disabled />
        </div>
      </div>
    </div>
  );
};

export default AssignmentsTab;

