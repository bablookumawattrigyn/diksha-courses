import React, { useState } from 'react';
import CourseCard from '../../components/CourseCard';
import FilterSidebar from '../../components/FilterSidebar';
import FilterBadges from '../../components/FilterBadges';
import BatchDetailsModal, { type BatchDetailsCourse } from '../../components/BatchDetailsModal';
import './ExploreCourses.scss';

const ExploreCourses: React.FC = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [showBatchDetails, setShowBatchDetails] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<BatchDetailsCourse | null>(null);
  const [sortBy, setSortBy] = useState('relevant');
  const [filters, setFilters] = useState({
    rating: null as number | null,
    classes: [] as string[],
    languages: [] as string[],
    boards: [] as string[],
  });

  const courses = [
    {
      id: 1,
      title: 'Advanced React Development',
      description: 'Master advanced React concepts and patterns including hooks, context, performance optimization, and modern React architecture.',
      image: require('../../assets/images/img_default_logo_courses.png'),
      endDate: '15 Mar 2026',
      classes: 24,
      activities: 18,
      hours: 40,
      progress: 0,
      rating: 4.7,
      class: 'Class 12',
      language: 'English',
      board: 'CBSE',
    },
    {
      id: 2,
      title: 'TypeScript Fundamentals',
      description: 'Learn TypeScript from scratch and understand how to build type-safe applications with modern JavaScript features.',
      image: require('../../assets/images/img_default_logo_courses.png'),
      endDate: '28 Feb 2026',
      classes: 18,
      activities: 12,
      hours: 30,
      progress: 0,
      rating: 4.3,
      class: 'Class 11',
      language: 'Hindi',
      board: 'CBSE',
    },
    {
      id: 3,
      title: 'Node.js Backend Development',
      description: 'Build scalable backend applications with Node.js, Express, and databases. Learn RESTful APIs and authentication.',
      image: require('../../assets/images/img_default_logo_courses.png'),
      endDate: '10 Apr 2026',
      classes: 32,
      activities: 25,
      hours: 50,
      progress: 0,
      rating: 4.9,
      class: 'Class 12',
      language: 'English',
      board: 'ICSE',
    },
    {
      id: 4,
      title: 'JavaScript Basics',
      description: 'Complete JavaScript fundamentals covering variables, functions, arrays, objects, and modern ES6+ features for beginners.',
      image: require('../../assets/images/img_default_logo_courses.png'),
      endDate: '15 Jan 2026',
      classes: 16,
      activities: 10,
      hours: 25,
      progress: 0,
      rating: 3.8,
      class: 'Class 9',
      language: 'English',
      board: 'CBSE',
    },
    {
      id: 5,
      title: 'HTML & CSS Masterclass',
      description: 'Build beautiful responsive websites with HTML5 and CSS3. Master flexbox, grid, animations, and modern web design.',
      image: require('../../assets/images/img_default_logo_courses.png'),
      endDate: '20 Dec 2025',
      classes: 20,
      activities: 15,
      hours: 35,
      progress: 0,
      rating: 4.1,
      class: 'Class 10',
      language: 'Hindi',
      board: 'State Board',
    },
    {
      id: 6,
      title: 'Python for Beginners',
      description: 'Start your programming journey with Python. Learn syntax, data structures, functions, and build real-world projects.',
      image: require('../../assets/images/img_default_logo_courses.png'),
      endDate: '05 May 2026',
      classes: 22,
      activities: 16,
      hours: 42,
      progress: 0,
      rating: 4.6,
      class: 'Class 10',
      language: 'English',
      board: 'ICSE',
    },
  ];

  const handleFilterChange = (filterType: string, value: string | number) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      
      if (filterType === 'rating') {
        newFilters.rating = value as number;
      } else if (filterType === 'classes') {
        const className = value as string;
        const index = newFilters.classes.indexOf(className);
        if (index > -1) {
          newFilters.classes = newFilters.classes.filter(c => c !== className);
        } else {
          newFilters.classes = [...newFilters.classes, className];
        }
      } else if (filterType === 'languages') {
        const language = value as string;
        const index = newFilters.languages.indexOf(language);
        if (index > -1) {
          newFilters.languages = newFilters.languages.filter(l => l !== language);
        } else {
          newFilters.languages = [...newFilters.languages, language];
        }
      } else if (filterType === 'boards') {
        const board = value as string;
        const index = newFilters.boards.indexOf(board);
        if (index > -1) {
          newFilters.boards = newFilters.boards.filter(b => b !== board);
        } else {
          newFilters.boards = [...newFilters.boards, board];
        }
      }
      
      return newFilters;
    });
  };

  const applyFilters = (courses: any[]) => {
    return courses.filter(course => {
      // Rating filter
      if (filters.rating !== null) {
        if (filters.rating === 5) {
          if (course.rating < 4.5) return false;
        } else if (filters.rating === 4) {
          if (course.rating < 4.0 || course.rating >= 4.5) return false;
        } else if (filters.rating === 3) {
          if (course.rating < 3.0 || course.rating >= 4.0) return false;
        }
      }
      
      // Class filter
      if (filters.classes.length > 0 && !filters.classes.includes(course.class)) {
        return false;
      }
      
      // Language filter
      if (filters.languages.length > 0 && !filters.languages.includes(course.language)) {
        return false;
      }
      
      // Board filter
      if (filters.boards.length > 0 && !filters.boards.includes(course.board)) {
        return false;
      }
      
      return true;
    });
  };

  const clearFilters = () => {
    setFilters({
      rating: null,
      classes: [],
      languages: [],
      boards: [],
    });
  };

  const removeFilter = (filterType: string, value?: string | number) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      
      if (filterType === 'rating') {
        newFilters.rating = null;
      } else if (filterType === 'class' && value) {
        newFilters.classes = newFilters.classes.filter(c => c !== value);
      } else if (filterType === 'language' && value) {
        newFilters.languages = newFilters.languages.filter(l => l !== value);
      } else if (filterType === 'board' && value) {
        newFilters.boards = newFilters.boards.filter(b => b !== value);
      }
      
      return newFilters;
    });
  };

  const sortCourses = (courses: any[]) => {
    const sorted = [...courses];
    
    switch(sortBy) {
      case 'highest-rated':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'least-duration':
        return sorted.sort((a, b) => a.hours - b.hours);
      case 'newly-added':
        return sorted.sort((a, b) => new Date(b.endDate).getTime() - new Date(a.endDate).getTime());
      case 'relevant':
      default:
        return sorted;
    }
  };

  const filteredCourses = sortCourses(applyFilters(courses));

  return <div>
    <div className="explore-courses">
      <h1>Explore Courses</h1>
      <nav aria-label="breadcrumb mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/dashboard">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Explore Courses</li>
        </ol>
      </nav>
      
      <div className="d-flex gap-2 mb-3">
        <button 
          className="btn btn-primary d-flex align-items-center gap-2"
          onClick={() => setShowFilter(true)}
        >
          <span className="material-symbols-outlined">filter_list</span>
          Filter
        </button>
        <input 
          type="text" 
          className="form-control" 
          placeholder="Search By Course Name or Course Code"
          aria-label="Search courses"
        />
      </div>

      <FilterSidebar
        showFilter={showFilter}
        filters={filters}
        onClose={() => setShowFilter(false)}
        onFilterChange={handleFilterChange}
        onClearFilters={clearFilters}
      />

      {/* Filter Badges and Sort Section */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <FilterBadges
          filters={filters}
          onRemoveFilter={removeFilter}
          onClearAll={clearFilters}
        />
        <div className="d-flex align-items-center gap-2">
          <select 
            id="sort-select"
            className="form-select form-select-sm" 
            style={{ width: 'auto' }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="relevant">Most Relevant</option>
            <option value="highest-rated">Highest Rated</option>
            <option value="least-duration">Least Duration</option>
            <option value="newly-added">Newly Added</option>
          </select>
        </div>
      </div>

      <div className="row">
        {filteredCourses.map((course) => (
          <div key={course.id} className="col-md-4">
            <CourseCard
              title={course.title}
              description={course.description}
              image={course.image}
              endDate={course.endDate}
              classes={course.classes}
              activities={course.activities}
              hours={course.hours}
              showProgress={false}
              onClick={() => {
                setSelectedCourse({
                  id: course.id,
                  title: course.title,
                  description: course.description,
                  modules: 14,
                  durationHours: course.hours,
                });
                setShowBatchDetails(true);
              }}
            />
          </div>
        ))}
      </div>

      <BatchDetailsModal
        open={showBatchDetails}
        course={selectedCourse}
        onClose={() => setShowBatchDetails(false)}
        onEnroll={(c) => {
          // later: move course to My Learning via API/store
          console.log('Enroll clicked', c);
        }}
      />
    </div>
  </div>;
};

export default ExploreCourses;
