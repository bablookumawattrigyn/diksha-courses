import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CourseCard from '../../components/CourseCard';
import FilterSidebar from '../../components/FilterSidebar';
import FilterBadges from '../../components/FilterBadges';
import './MyLearning.scss';

const MyLearning: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('ongoing');
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    rating: null as number | null,
    classes: [] as string[],
    languages: [] as string[],
    boards: [] as string[],
  });

  const ongoingCourses = [
    {
      id: 1,
      title: 'Advanced React Development',
      endDate: '15 Mar 2026',
      classes: 24,
      activities: 18,
      hours: 40,
      progress: 65,
      rating: 4.5,
      class: 'Class 10',
      language: 'English',
      board: 'CBSE',
    },
    {
      id: 2,
      title: 'TypeScript Fundamentals',
      image: require('../../assets/images/logo_dikshacourses.png'),
      endDate: '28 Feb 2026',
      classes: 18,
      activities: 12,
      hours: 30,
      progress: 40,
      rating: 4.0,
      class: 'Class 12',
      language: 'Hindi',
      board: 'CBSE',
    },
    {
      id: 3,
      title: 'Node.js Backend Development',
      endDate: '10 Apr 2026',
      classes: 32,
      activities: 25,
      hours: 50,
      progress: 75,
      rating: 4.8,
      class: 'Class 11',
      language: 'English',
      board: 'ICSE',
    },
  ];

  const finishedCourses = [
    {
      id: 4,
      title: 'JavaScript Basics',
      endDate: '15 Jan 2026',
      classes: 16,
      activities: 10,
      hours: 25,
      progress: 100,
      rating: 3.5,
      class: 'Class 9',
      language: 'English',
      board: 'CBSE',
    },
    {
      id: 5,
      title: 'HTML & CSS Masterclass',
      image: require('../../assets/images/logo_dikshacourses.png'),
      endDate: '20 Dec 2025',
      classes: 20,
      activities: 15,
      hours: 35,
      progress: 100,
      rating: 4.2,
      class: 'Class 10',
      language: 'Hindi',
      board: 'State Board',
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

  const filteredOngoingCourses = applyFilters(ongoingCourses);
  const filteredFinishedCourses = applyFilters(finishedCourses);

  return <div>
    <div className="mylearning">
      <h1>My Learning Journey</h1>
      <nav aria-label="breadcrumb mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/dashboard">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">My Learning Journey</li>
        </ol>
      </nav>
      
      <div className="btn-group learnings mb-3" role="group" aria-label="My Learning Journey">
        <button type="button" className={`btn ${activeTab === 'ongoing' ? 'btn btn-active' : ''}`} onClick={() => setActiveTab('ongoing')}>
          Ongoing Courses
        </button>
        <button type="button" className={`btn ${activeTab === 'finished' ? 'btn btn-active' : ''}`} onClick={() => setActiveTab('finished')}>
          Finished Courses
        </button>
      </div>
      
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
      
      {/* Filter Badges Section */}
      <div className="mb-3">
        <FilterBadges
          filters={filters}
          onRemoveFilter={removeFilter}
          onClearAll={clearFilters}
        />
      </div>
      
      <div className="tab-content mt-3">
        {activeTab === 'ongoing' && 
          <div>
            <div className="row">
              {filteredOngoingCourses.map((course) => (
                <div key={course.id} className="col-md-4">
                  <CourseCard
                    title={course.title}
                    image={course.image}
                    endDate={course.endDate}
                    classes={course.classes}
                    activities={course.activities}
                    hours={course.hours}
                    progress={course.progress}
                    showProgress={true}
                    showBreadcrumbs={false}
                    onClick={() => navigate(`/my-learning/${course.id}/about`, { state: { course } })}
                  />
                </div>
              ))}
            </div>
          </div>
        }
        {activeTab === 'finished' && 
          <div>
            <div className="row">
              {filteredFinishedCourses.map((course) => (
                <div key={course.id} className="col-md-4">
                  <CourseCard
                    title={course.title}
                    image={course.image}
                    endDate={course.endDate}
                    classes={course.classes}
                    activities={course.activities}
                    hours={course.hours}
                    progress={course.progress}
                    showProgress={true}
                    showBreadcrumbs={false}
                    onClick={() => navigate(`/course-details/${course.id}/about`, { state: { course } })}
                  />
                </div>
              ))}
            </div>
          </div>
        }
      </div>
    </div>
  </div>;
};

export default MyLearning;
