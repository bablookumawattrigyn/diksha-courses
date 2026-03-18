import React from 'react';

type Props = {
  courseTitle: string;
};

const AboutTab: React.FC<Props> = ({ courseTitle }) => {
  return (
    <div className="course-details__panel">
      <div className="course-details__about">
        <p className="course-details__about-text">
          This course equips learners with the knowledge and practical skills to safeguard their digital devices and networks in an increasingly
          connected world. It explores the principles and practices of device security, the use of biometrics and multi-factor authentication, and
          the importance of securing mobile applications and operating systems. Learners will understand common network threats, foundational defense
          mechanisms, and the unique vulnerabilities of IoT devices.
        </p>
        <div className="text-end">
          <button className="btn btn-primary btn-sm px-3 course-details__view-more">View More</button>
        </div>
      </div>

      <div className="course-details__section-title">Course Overview</div>

      <div className="card course-details__card">
        <div className="card-body p-0">
          <div className="course-details__table-head d-flex justify-content-between">
            <div className="fw-semibold">Lessons Details</div>
            <div className="fw-semibold">Duration (hrs)</div>
          </div>
          <div className="course-details__table-row d-flex justify-content-between">
            <div>Name of Module/Chapter one - Topic science</div>
            <div>10</div>
          </div>
          <div className="course-details__table-row d-flex justify-content-between">
            <div>Name of Module/Chapter two - What is Science</div>
            <div>15</div>
          </div>
          <div className="course-details__table-row d-flex justify-content-between">
            <div>Name of Module/Chapter three - Micro-organism</div>
            <div>05</div>
          </div>
          <div className="course-details__table-row d-flex justify-content-between">
            <div>Name of Module/Chapter four - Amoeba &amp; Bacteria</div>
            <div>07</div>
          </div>
          <div className="course-details__table-row d-flex justify-content-between">
            <div>Name of Module/Chapter five - Atom theory</div>
            <div>05</div>
          </div>
        </div>
      </div>

      <div className="course-details__note mt-3">
        <span className="text-muted">Course:</span> <span className="fw-semibold">{courseTitle}</span>
      </div>
    </div>
  );
};

export default AboutTab;

