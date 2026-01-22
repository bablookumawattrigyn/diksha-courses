import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { fetchMoreStudents, closePopup } from '../../../../store/slices/leaderboardSlice';
import './ScoreGroupPopup.scss';

/**
 * ScoreGroupPopup Component - Bottom slide-up popup showing all participants with the same score
 * Supports infinite scrolling with pagination
 */
const ScoreGroupPopup: React.FC = () => {
  const dispatch = useAppDispatch();
  const { popup, token, selectedCourse } = useAppSelector((state) => state.leaderboard);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const { isOpen, participants, rank, actualRank, loading } = popup;

  // Reset state when popup opens/closes or rank changes
  useEffect(() => {
    if (isOpen) {
      setCurrentPage(1);
      setHasMore(participants.length >= 10); // If first page has 10, there might be more
    } else {
      // Reset when closed
      setCurrentPage(1);
      setHasMore(true);
    }
  }, [isOpen, participants.length]);

  // Load more participants when scrolling near bottom
  const loadMore = useCallback(async () => {
    // Use actualRank for API calls, fallback to rank if not provided
    const apiRank = actualRank || rank;
    if (!token || !apiRank || loadingMore || !hasMore || !isOpen) {
      return;
    }

    setLoadingMore(true);
    const nextPage = currentPage + 1;

    try {
      const result = await dispatch(
        fetchMoreStudents({
          token,
          courseId: selectedCourse?.id === 'overall' || selectedCourse?.id === '' 
            ? undefined 
            : selectedCourse?.id,
          rank: apiRank,
          page: nextPage,
        })
      ).unwrap();

      // Get the updated participants from the result
      const transformed = result.Data || [];
      setCurrentPage(nextPage);
      // If we got less than 10, there are no more pages
      setHasMore(transformed.length >= 10);
    } catch (err) {
      console.error('Error loading more students:', err);
      setHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  }, [token, rank, actualRank, selectedCourse, currentPage, loadingMore, hasMore, isOpen, dispatch]);

  // Handle scroll for infinite loading
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer || !isOpen) {
      return;
    }

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
      // Load more when user scrolls to within 100px of bottom
      if (scrollHeight - scrollTop - clientHeight < 100 && hasMore && !loadingMore) {
        loadMore();
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen, hasMore, loadingMore, loadMore]);

  const handleClose = () => {
    dispatch(closePopup());
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="popup-wrapper">
      <div className="popup-overlay" onClick={handleClose} />
      <div className="popup-container">
        <div className="popup-header">
          <h3 className="popup-title">
            No. {String(rank || 0).padStart(2, '0')} Rank Holders {!loading && `(${participants.length} ${participants.length === 1 ? 'Student' : 'Students'})`}
          </h3>
          <button
            type="button"
            className="popup-close"
            onClick={handleClose}
            aria-label="Close popup"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <div 
          className="popup-content"
          ref={scrollContainerRef}
        >
          {loading && (
            <div className="popup-loading">
              <p>Loading students...</p>
            </div>
          )}
          {!loading && participants.length === 0 && (
            <div className="popup-empty">
              <p>No students found</p>
            </div>
          )}
          {!loading && participants.map((participant, index) => (
            <div key={participant.id || index} className="popup-item">
              <div className="popup-rank">
                {String(rank || 0).padStart(2, '0')}
              </div>
              <div className="popup-avatar-container">
                <img
                  src={participant.avatar || '/default-avatar.png'}
                  alt={participant.name}
                  className="popup-avatar"
                />
              </div>
              <div className="popup-info">
                <div className="popup-name">{participant.name}</div>
                <div className="popup-location">{participant.location || ''}</div>
              </div>
              <div className="popup-score">
                <span className="popup-star">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="11"
                    viewBox="0 0 12 11"
                    fill="none"
                  >
                    <path
                      d="M4.58019 0.692674C4.87955 -0.228637 6.18295 -0.228635 6.48231 0.692676L7.10285 2.60251C7.23672 3.01453 7.62068 3.29349 8.0539 3.29349H10.062C11.0307 3.29349 11.4335 4.5331 10.6498 5.10251L9.0252 6.28285C8.67472 6.53749 8.52806 6.98886 8.66193 7.40088L9.28247 9.31071C9.58183 10.232 8.52735 10.9981 7.74363 10.4287L6.11903 9.2484C5.76855 8.99376 5.29395 8.99376 4.94346 9.2484L3.31886 10.4287C2.53515 10.9981 1.48067 10.232 1.78003 9.31071L2.40057 7.40088C2.53444 6.98886 2.38778 6.53749 2.03729 6.28285L0.412695 5.10251C-0.371019 4.5331 0.0317581 3.29349 1.00048 3.29349H3.0086C3.44182 3.29349 3.82578 3.01453 3.95965 2.60251L4.58019 0.692674Z"
                      fill="#A47864"
                    />
                  </svg>
                </span>
                {participant.score?.toLocaleString() || 0}
              </div>
            </div>
          ))}
          {loadingMore && (
            <div className="popup-loading-more">
              <p>Loading more students...</p>
            </div>
          )}
          {!hasMore && participants.length > 0 && (
            <div className="popup-end">
              <p>No more students to load</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScoreGroupPopup;
