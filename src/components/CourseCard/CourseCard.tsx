import React from 'react';
import './CourseCard.scss';

interface CourseCardProps {
  title: string;
  image?: string;
  description?: string;
  endDate?: string;
  classes?: number;
  activities?: number;
  hours?: number;
  progress?: number;
  showProgress?: boolean;
  showBreadcrumbs?: boolean;
  onClick?: () => void;
}

const CourseCard: React.FC<CourseCardProps> = ({
  title,
  image,
  description,
  endDate,
  classes,
  activities,
  hours,
  progress,
  showProgress = true,
  showBreadcrumbs = true,
  onClick
}) => {
  const defaultImage = require('../../assets/images/img_default_logo_courses.png');
  const courseImage = image || defaultImage;
  const isDefaultImage = !image;

  return (
    <div className="course-card card mb-3 p-3" onClick={onClick}>
      <img 
        src={courseImage} 
        className={`card-img-top ${isDefaultImage ? 'card-img-top--default' : ''}`} 
        alt={title} 
      />
      <div className="card-body px-0 pb-0">
        <h5 className="card-title">{title}</h5>
        
        {description && (
          <p className="course-card__description">{description}</p>
        )}
        
        {endDate && (
          <div className="course-card__end-date">
            <span>Ends on : {endDate}</span>
          </div>
        )}
        
        {showBreadcrumbs && (
          <div className="course-card__breadcrumbs">
            {classes !== undefined && (
              <div className="course-card__breadcrumb-item">
                <span>{classes} Classes</span>
              </div>
            )}
            {activities !== undefined && (
              <div className="course-card__breadcrumb-item">
                <span>{activities} Activities</span>
              </div>
            )}
            {hours !== undefined && (
              <div className="course-card__breadcrumb-item">
                <span>{hours} Hours</span>
              </div>
            )}
          </div>
        )}
        
        {showProgress && progress !== undefined && (
          <div className="course-card__progress">
            <div className="course-card__progress-wrapper">
              <div className="progress">
                <div 
                  className="progress-bar" 
                  role="progressbar" 
                  style={{ width: `${progress}%` }}
                  aria-valuenow={progress} 
                  aria-valuemin={0} 
                  aria-valuemax={100}
                >
                </div>
              </div>
              <span className="course-card__progress-text">{progress}%</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCard;
