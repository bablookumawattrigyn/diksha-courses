import React, { useState } from 'react';
import './FilterSidebar.scss';

export interface FilterState {
  rating: number | null;
  classes: string[];
  languages: string[];
  boards: string[];
}

interface FilterSidebarProps {
  showFilter: boolean;
  filters: FilterState;
  onClose: () => void;
  onFilterChange: (filterType: string, value: string | number) => void;
  onClearFilters: () => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  showFilter,
  filters,
  onClose,
  onFilterChange,
  onClearFilters,
}) => {
  // State to track which sections are expanded
  const [expandedSections, setExpandedSections] = useState({
    rating: false,
    class: false,
    language: false,
    board: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Define available filter options
  const ratingOptions = [
    { value: 5, label: '★★★★★ 4.5 & above' },
    { value: 4, label: '★★★★☆ 4.0 - 4.4' },
    { value: 3, label: '★★★☆☆ 3.0 - 3.9' }
  ];

  // Generate class options from 1 to 12
  const allClassOptions = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);
  
  // Sort classes: selected ones first, then remaining in order
  const sortedClassOptions = [
    ...allClassOptions.filter(cls => filters.classes.includes(cls)),
    ...allClassOptions.filter(cls => !filters.classes.includes(cls))
  ];

  // All Indian languages (22 scheduled languages + English)
  const allLanguageOptions = [
    'English',
    'Hindi',
    'Bengali',
    'Telugu',
    'Marathi',
    'Tamil',
    'Urdu',
    'Gujarati',
    'Kannada',
    'Malayalam',
    'Odia',
    'Punjabi',
    'Assamese',
    'Maithili',
    'Sanskrit',
    'Santali',
    'Kashmiri',
    'Nepali',
    'Sindhi',
    'Konkani',
    'Dogri',
    'Manipuri',
    'Bodo'
  ];

  // Sort languages: selected ones first, then remaining in alphabetical order
  const sortedLanguageOptions = [
    ...allLanguageOptions.filter(lang => filters.languages.includes(lang)),
    ...allLanguageOptions.filter(lang => !filters.languages.includes(lang))
  ];

  // All boards available in India (National boards + State boards)
  const allBoardOptions = [
    // National Boards
    'CBSE',
    'ICSE',
    'CISCE',
    'NIOS',
    // State Boards (28 States)
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
    // Union Territories
    'Andaman and Nicobar',
    'Chandigarh',
    'Dadra and Nagar Haveli',
    'Daman and Diu',
    'Delhi',
    'Jammu and Kashmir',
    'Ladakh',
    'Lakshadweep',
    'Puducherry'
  ];

  // Sort boards: selected ones first, then remaining in order
  const sortedBoardOptions = [
    ...allBoardOptions.filter(board => filters.boards.includes(board)),
    ...allBoardOptions.filter(board => !filters.boards.includes(board))
  ];

  // Get visible items based on expand state
  const getVisibleItems = <T,>(items: T[], section: keyof typeof expandedSections, limit = 5): T[] => {
    return expandedSections[section] ? items : items.slice(0, limit);
  };

  return (
    <>
      {/* Filter Overlay */}
      {showFilter && (
        <div className="filter-overlay"></div>
      )}

      {/* Filter Sidebar */}
      <div className={`filter-sidebar ${showFilter ? 'filter-sidebar--open' : ''}`}>
        <div className="filter-sidebar__header">
          <h5>Filter Courses</h5>
          <button 
            className="btn-close" 
            aria-label="Close filter"
            onClick={onClose}
          ></button>
        </div> 
        <div className="filter-sidebar__content">         
          <div className="d-flex gap-2 mb-3">
            <button className="btn btn-outline-secondary flex-grow-1" onClick={onClearFilters}>Reset & Close</button>
            <button className="btn btn-primary flex-grow-1" onClick={onClose}>Apply</button>
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">By Course Rating ({ratingOptions.length})</label>
            {getVisibleItems(ratingOptions, 'rating').map((option) => (
              <div key={option.value} className="form-check">
                <input 
                  className="form-check-input" 
                  type="radio" 
                  name="rating" 
                  id={`filter-rating-${option.value}`}
                  checked={filters.rating === option.value}
                  onChange={() => onFilterChange('rating', option.value)}
                />
                <label className="form-check-label" htmlFor={`filter-rating-${option.value}`}>
                  <span className="text-warning">{option.label.split(' ')[0]}</span> {option.label.split(' ').slice(1).join(' ')}
                </label>
              </div>
            ))}
            {ratingOptions.length > 5 && (
              <a 
                href="#" 
                className="text-decoration-none" 
                onClick={(e) => { e.preventDefault(); toggleSection('rating'); }}
              >
                {expandedSections.rating ? (
                  <>
                    See Less <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle' }}>expand_less</span>
                  </>
                ) : (
                  <>
                    See More <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle' }}>expand_more</span>
                  </>
                )}
              </a>
            )}
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">By Class ({allClassOptions.length})</label>
            {getVisibleItems(sortedClassOptions, 'class').map((cls) => {
              const classNumber = cls.replace('Class ', '');
              return (
                <div key={cls} className="form-check">
                  <input 
                    className="form-check-input" 
                    type="checkbox" 
                    id={`filter-class-${classNumber}`}
                    checked={filters.classes.includes(cls)}
                    onChange={() => onFilterChange('classes', cls)}
                  />
                  <label className="form-check-label" htmlFor={`filter-class-${classNumber}`}>
                    {cls}
                  </label>
                </div>
              );
            })}
            {sortedClassOptions.length > 5 && (
              <a 
                href="#" 
                className="text-decoration-none" 
                onClick={(e) => { e.preventDefault(); toggleSection('class'); }}
              >
                {expandedSections.class ? (
                  <>
                    See Less <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle' }}>expand_less</span>
                  </>
                ) : (
                  <>
                    See More <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle' }}>expand_more</span>
                  </>
                )}
              </a>
            )}
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">By Language ({allLanguageOptions.length})</label>
            {getVisibleItems(sortedLanguageOptions, 'language').map((lang) => (
              <div key={lang} className="form-check">
                <input 
                  className="form-check-input" 
                  type="checkbox" 
                  id={`filter-lang-${lang.toLowerCase()}`}
                  checked={filters.languages.includes(lang)}
                  onChange={() => onFilterChange('languages', lang)}
                />
                <label className="form-check-label" htmlFor={`filter-lang-${lang.toLowerCase()}`}>
                  {lang}
                </label>
              </div>
            ))}
            {sortedLanguageOptions.length > 5 && (
              <a 
                href="#" 
                className="text-decoration-none" 
                onClick={(e) => { e.preventDefault(); toggleSection('language'); }}
              >
                {expandedSections.language ? (
                  <>
                    See Less <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle' }}>expand_less</span>
                  </>
                ) : (
                  <>
                    See More <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle' }}>expand_more</span>
                  </>
                )}
              </a>
            )}
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">By Board ({allBoardOptions.length})</label>
            {getVisibleItems(sortedBoardOptions, 'board').map((board) => (
              <div key={board} className="form-check">
                <input 
                  className="form-check-input" 
                  type="checkbox" 
                  id={`filter-board-${board.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '')}`}
                  checked={filters.boards.includes(board)}
                  onChange={() => onFilterChange('boards', board)}
                />
                <label className="form-check-label" htmlFor={`filter-board-${board.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '')}`}>
                  {board}
                </label>
              </div>
            ))}
            {sortedBoardOptions.length > 5 && (
              <a 
                href="#" 
                className="text-decoration-none" 
                onClick={(e) => { e.preventDefault(); toggleSection('board'); }}
              >
                {expandedSections.board ? (
                  <>
                    See Less <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle' }}>expand_less</span>
                  </>
                ) : (
                  <>
                    See More <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle' }}>expand_more</span>
                  </>
                )}
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;
