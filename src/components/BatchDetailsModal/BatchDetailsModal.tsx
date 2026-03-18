import React from 'react';
import Modal from '../Modal';
import './BatchDetailsModal.scss';

export type BatchDetailsCourse = {
  id: number | string;
  title: string;
  description?: string;
  modules?: number;
  durationHours?: number;
};

type Props = {
  open: boolean;
  course: BatchDetailsCourse | null;
  onClose: () => void;
  onEnroll?: (course: BatchDetailsCourse) => void;
};

const BatchDetailsModal: React.FC<Props> = ({ open, course, onClose, onEnroll }) => {
  const c = course;
  return (
    <Modal
      open={open}
      title="Batch Details"
      onClose={onClose}
      width={640}
      footer={
        <button
          type="button"
          className="btn btn-primary px-4 batch-details__enroll"
          onClick={() => {
            if (c && onEnroll) onEnroll(c);
            onClose();
          }}
          disabled={!c}
        >
          Enroll Now
        </button>
      }
    >
      {!c ? null : (
        <div className="batch-details">
          <div className="batch-details__course-title">{c.title}</div>

          <div className="batch-details__section">
            <div className="batch-details__label">Course Description</div>
            <div className="batch-details__text">
              {c.description ||
                'This course introduces std. 9 students to key events in modern Indian and world history, with a focus on post-independence India and its political, economic, and social changes.'}
            </div>
            <button type="button" className="btn btn-link batch-details__link px-0">View Full Description</button>
          </div>

          <div className="batch-details__section">
            <div className="batch-details__label">Course Outline</div>
            <ul className="batch-details__list">
              <li><span className="material-symbols-outlined">check</span> Education and Social Change</li>
              <li><span className="material-symbols-outlined">check</span> Empowerment Of Women And Weaker Sections</li>
              <li><span className="material-symbols-outlined">check</span> Science, Technology, And Changing Life</li>
            </ul>
            <button type="button" className="btn btn-link batch-details__link px-0">View All Topics</button>
          </div>

          <div className="batch-details__section">
            <div className="batch-details__label">Course Modules &amp; Duration</div>
            <div className="batch-details__metrics">
              <div className="batch-details__metric">
                <span className="material-symbols-outlined">menu_book</span>
                <span>{c.modules ?? 14} Modules</span>
              </div>
              <div className="batch-details__metric">
                <span className="material-symbols-outlined">schedule</span>
                <span>{c.durationHours ?? 64} Hours</span>
              </div>
            </div>
          </div>

          <div className="batch-details__section">
            <div className="batch-details__label">Batch Details</div>
            <div className="batch-details__batch-box">
              <div className="batch-details__batch-item">
                <span className="material-symbols-outlined">event</span>
                <div>
                  <div className="batch-details__batch-k">Start Date</div>
                  <div className="batch-details__batch-v">24 Dec 2025</div>
                </div>
              </div>
              <div className="batch-details__batch-item">
                <span className="material-symbols-outlined">event</span>
                <div>
                  <div className="batch-details__batch-k">End Date</div>
                  <div className="batch-details__batch-v">24 Jan 2026</div>
                </div>
              </div>
              <div className="batch-details__batch-item">
                <span className="material-symbols-outlined">event</span>
                <div>
                  <div className="batch-details__batch-k">Enrollment Date</div>
                  <div className="batch-details__batch-v">14 Dec 2025</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default BatchDetailsModal;

