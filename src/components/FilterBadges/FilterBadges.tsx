import React from 'react';
import { FilterState } from '../FilterSidebar';
import './FilterBadges.scss';

interface FilterBadgesProps {
  filters: FilterState;
  onRemoveFilter: (filterType: string, value?: string | number) => void;
  onClearAll: () => void;
}

const FilterBadges: React.FC<FilterBadgesProps> = ({
  filters,
  onRemoveFilter,
  onClearAll,
}) => {
  const getRatingLabel = (rating: number) => {
    if (rating === 5) return '4.5 & above';
    if (rating === 4) return '4.0 - 4.4';
    if (rating === 3) return '3.0 - 3.9';
    return '';
  };

  const hasActiveFilters = filters.rating !== null || 
                          filters.classes.length > 0 || 
                          filters.languages.length > 0 || 
                          filters.boards.length > 0;

  return (
    <div className="d-flex flex-wrap gap-2 align-items-center">
      {filters.rating !== null && (
        <div className="btn-group">
          <button 
            className="btn btn-sm btn-outline-primary dropdown-toggle filter-dropdown-btn" 
            type="button" 
            data-bs-toggle="dropdown" 
            aria-expanded="false"
          >
            Rating <span className="filter-count-badge">1</span>
          </button>
          <ul className="dropdown-menu">
            <li>
              <a className="dropdown-item d-flex justify-content-between align-items-center" href="#">
                {getRatingLabel(filters.rating)}
                <button 
                  type="button" 
                  className="btn-close" 
                  style={{ fontSize: '0.6rem' }}
                  aria-label="Remove"
                  onClick={(e) => { e.preventDefault(); onRemoveFilter('rating'); }}
                ></button>
              </a>
            </li>
          </ul>
        </div>
      )}
      {filters.classes.length > 0 && (
        <div className="btn-group">
          <button 
            className="btn btn-sm btn-outline-primary dropdown-toggle filter-dropdown-btn" 
            type="button" 
            data-bs-toggle="dropdown" 
            aria-expanded="false"
          >
            Class <span className="filter-count-badge">{filters.classes.length}</span>
          </button>
          <ul className="dropdown-menu">
            {filters.classes.map(cls => (
              <li key={cls}>
                <a className="dropdown-item d-flex justify-content-between align-items-center" href="#">
                  {cls}
                  <button 
                    type="button" 
                    className="btn-close" 
                    style={{ fontSize: '0.6rem' }}
                    aria-label="Remove"
                    onClick={(e) => { e.preventDefault(); onRemoveFilter('class', cls); }}
                  ></button>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {filters.languages.length > 0 && (
        <div className="btn-group">
          <button 
            className="btn btn-sm btn-outline-primary dropdown-toggle filter-dropdown-btn" 
            type="button" 
            data-bs-toggle="dropdown" 
            aria-expanded="false"
          >
            Language <span className="filter-count-badge">{filters.languages.length}</span>
          </button>
          <ul className="dropdown-menu">
            {filters.languages.map(lang => (
              <li key={lang}>
                <a className="dropdown-item d-flex justify-content-between align-items-center" href="#">
                  {lang}
                  <button 
                    type="button" 
                    className="btn-close" 
                    style={{ fontSize: '0.6rem' }}
                    aria-label="Remove"
                    onClick={(e) => { e.preventDefault(); onRemoveFilter('language', lang); }}
                  ></button>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {filters.boards.length > 0 && (
        <div className="btn-group">
          <button 
            className="btn btn-sm btn-outline-primary dropdown-toggle filter-dropdown-btn" 
            type="button" 
            data-bs-toggle="dropdown" 
            aria-expanded="false"
          >
            Board <span className="filter-count-badge">{filters.boards.length}</span>
          </button>
          <ul className="dropdown-menu">
            {filters.boards.map(board => (
              <li key={board}>
                <a className="dropdown-item d-flex justify-content-between align-items-center" href="#">
                  {board}
                  <button 
                    type="button" 
                    className="btn-close" 
                    style={{ fontSize: '0.6rem' }}
                    aria-label="Remove"
                    onClick={(e) => { e.preventDefault(); onRemoveFilter('board', board); }}
                  ></button>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {hasActiveFilters && (
        <a 
          href="#" 
          className="text-decoration-none clear-all-link" 
          onClick={(e) => { e.preventDefault(); onClearAll(); }}
        >
          Clear All
        </a>
      )}
    </div>
  );
};

export default FilterBadges;
