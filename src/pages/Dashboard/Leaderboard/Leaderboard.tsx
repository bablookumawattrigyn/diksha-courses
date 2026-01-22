import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  fetchLeaderboard,
  setSelectedCourse,
  setCourses,
  setToken,
  openPopup,
  fetchMoreStudents,
} from '../../../store/slices/leaderboardSlice';
import CourseSelector from './components/CourseSelector';
import Podium from './components/Podium';
import LeaderboardList from './components/LeaderboardList';
import ScoreGroupPopup from './components/ScoreGroupPopup';
import Skeleton from '../../../components/Skeleton';
import './Leaderboard.scss';

interface LeaderboardProps {
  token: string;
  courses?: Array<{ id: string | number; name: string }>;
}

const Leaderboard: React.FC<LeaderboardProps> = ({
  token,
  courses = [],
}) => {
  const dispatch = useAppDispatch();
  const {
    topThree,
    remainingParticipants,
    scoreGroups,
    selectedCourse,
    loading,
    error,
  } = useAppSelector((state) => state.leaderboard);

  // Initialize token and courses
  useEffect(() => {
    if (token) {
      dispatch(setToken(token));
    }
    if (courses.length > 0) {
      dispatch(setCourses(courses));
    }
  }, [dispatch, token, courses]);

  // Fetch leaderboard when course or token changes
  useEffect(() => {
    if (token && selectedCourse) {
      dispatch(
        fetchLeaderboard({
          token,
          courseId: selectedCourse.id === 'overall' || selectedCourse.id === '' ? undefined : selectedCourse.id,
        })
      );
    }
  }, [dispatch, token, selectedCourse]);

  const handleCourseChange = (course: { id: string | number; name: string } | null) => {
    dispatch(setSelectedCourse(course));
  };

  const handleBadgeClick = async (score: number, displayRank: number, actualRank: number) => {
    if (!token || !actualRank) {
      return;
    }

    // Use displayRank for title, actualRank for API call
    const rankForTitle = displayRank || actualRank;

    dispatch(openPopup({ score, rank: rankForTitle, actualRank }));

    try {
      await dispatch(
        fetchMoreStudents({
          token,
          courseId: selectedCourse?.id === 'overall' || selectedCourse?.id === '' 
            ? undefined 
            : selectedCourse?.id,
          rank: actualRank,
          page: 1,
        })
      ).unwrap();
    } catch (err) {
      console.error('Error fetching more students:', err);
    }
  };

  return (
    <div className="leaderboard">
      <div className="leaderboard__container">
        <div className="leaderboard__header">
          <h2 className="leaderboard__title">Leaderboard</h2>
        </div>
        <div className="leaderboard__header-actions">
          {courses.length > 0 && (
            <CourseSelector
              courses={courses}
              selectedCourse={selectedCourse}
              onCourseChange={handleCourseChange}
            />
          )}
        </div>

        {loading && (
          <div className="leaderboard__loading">
            <Skeleton variant="rounded" width="100%" height={400} />
            <div className="leaderboard__loading-items">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} variant="rounded" width="100%" height={60} className="leaderboard__loading-item" />
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="leaderboard__error">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <Podium
            topThree={topThree}
            scoreGroups={scoreGroups}
            onBadgeClick={handleBadgeClick}
          />
        )}
      </div>
      {!loading && !error && (
        <LeaderboardList
          participants={remainingParticipants}
          token={token}
          selectedCourse={selectedCourse}
        />
      )}

      <ScoreGroupPopup />
    </div>
  );
};

export default Leaderboard;
