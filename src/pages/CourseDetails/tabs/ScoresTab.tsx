import React from 'react';

const ScoresTab: React.FC = () => {
  return (
    <div className="course-details__panel">
      <div className="card course-details__card">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div className="fw-semibold course-details__scores-title">Device &amp; Network Security</div>
            <span className="material-symbols-outlined text-muted">expand_less</span>
          </div>

          <div className="table-responsive">
            <table className="table course-details__scores-table">
              <thead>
                <tr>
                  <th>Assessments Title</th>
                  <th>Status</th>
                  <th>Maximum Marks</th>
                  <th>Marks Obtained</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="fw-semibold">Assessments</td>
                  <td>Not Started</td>
                  <td>20</td>
                  <td>0</td>
                  <td>--</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoresTab;

