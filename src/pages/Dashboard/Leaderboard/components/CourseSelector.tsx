import React, { useState } from 'react';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { LeaderboardCourse } from '../../../../types/leaderboard';
import './CourseSelector.scss';

interface CourseSelectorProps {
  courses: LeaderboardCourse[];
  selectedCourse: LeaderboardCourse | null;
  onCourseChange: (course: LeaderboardCourse | null) => void;
}

const CourseSelector: React.FC<CourseSelectorProps> = ({
  courses,
  selectedCourse,
  onCourseChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen(!isOpen);
  const handleSelect = (course: LeaderboardCourse) => {
    onCourseChange(course);
    setIsOpen(false);
  };

  const selectedCourseName = selectedCourse
    ? courses.find((c) => c.id === selectedCourse.id)?.name || 'Select Course'
    : 'Select Course';

  return (
    <div className="course-selector">
      <button
        type="button"
        className="course-selector__button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="course-selector__selected">{selectedCourseName}</span>
        <KeyboardArrowDownIcon
          className={`course-selector__arrow ${isOpen ? 'course-selector__arrow--open' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="course-selector__dropdown">
          {courses.map((course) => (
            <button
              key={course.id}
              type="button"
              className={`course-selector__option ${
                selectedCourse && course.id === selectedCourse.id
                  ? 'course-selector__option--selected'
                  : ''
              }`}
              onClick={() => handleSelect(course)}
            >
              {course.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseSelector;
