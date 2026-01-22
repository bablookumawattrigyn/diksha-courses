import React from 'react';
import { LeaderboardParticipant, LeaderboardCourse } from '../../../../types/leaderboard';
import { useAppDispatch } from '../../../../store/hooks';
import { fetchMoreStudents } from '../../../../store/slices/leaderboardSlice';
import './LeaderboardList.scss';

interface LeaderboardListProps {
  participants: LeaderboardParticipant[];
  token: string;
  selectedCourse: LeaderboardCourse | null;
}

const LeaderboardList: React.FC<LeaderboardListProps> = ({
  participants,
  token,
  selectedCourse,
}) => {
  const dispatch = useAppDispatch();

  const getAdditionalCount = (participant: LeaderboardParticipant) => {
    return participant.more_students || 0;
  };

  const handleBadgeClick = (score: number, displayRank: number, actualRank: number) => {
    if (token && actualRank) {
      dispatch(
        fetchMoreStudents({
          token,
          courseId: selectedCourse?.id === 'overall' || selectedCourse?.id === '' 
            ? undefined 
            : selectedCourse?.id,
          rank: actualRank,
        })
      );
    }
  };

  if (!participants || participants.length === 0) {
    return (
      <div className="leaderboard-list">
        <div className="leaderboard-list__empty">No participants</div>
      </div>
    );
  }

  return (
    <div className="leaderboard-list">
      {participants.map((participant, index) => {
        const displayRank = participant.displayRank !== undefined
          ? String(participant.displayRank)
          : String(participant.rank || index + 4);
        const additionalCount = getAdditionalCount(participant);

        return (
          <div
            key={participant.id || index}
            className={`leaderboard-list__item ${
              participant.is_user === true ? 'leaderboard-list__item--highlighted' : ''
            }`}
          >
            <div className="leaderboard-list__rank">{displayRank.padStart(2, '0')}</div>
            <div className="leaderboard-list__avatar-container">
              <img
                src={participant.avatar || '/default-avatar.png'}
                alt={participant.name}
                className="leaderboard-list__avatar"
              />
              {additionalCount > 0 && (
                <button
                  className="leaderboard-list__badge"
                  onClick={() =>
                    handleBadgeClick(
                      participant.score,
                      participant.displayRank || participant.rank,
                      participant.rank
                    )
                  }
                >
                  +{additionalCount}
                </button>
              )}
            </div>
            <div className="leaderboard-list__info">
              <div className="leaderboard-list__name">{participant.name}</div>
              <div className="leaderboard-list__location">{participant.location || ''}</div>
            </div>
            <div className="leaderboard-list__score">
              <span className="leaderboard-list__star"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="11" viewBox="0 0 12 11" fill="none"><path d="M4.58019 0.692674C4.87955 -0.228637 6.18295 -0.228635 6.48231 0.692676L7.10285 2.60251C7.23672 3.01453 7.62068 3.29349 8.0539 3.29349H10.062C11.0307 3.29349 11.4335 4.5331 10.6498 5.10251L9.0252 6.28285C8.67472 6.53749 8.52806 6.98886 8.66193 7.40088L9.28247 9.31071C9.58183 10.232 8.52735 10.9981 7.74363 10.4287L6.11903 9.2484C5.76855 8.99376 5.29395 8.99376 4.94346 9.2484L3.31886 10.4287C2.53515 10.9981 1.48067 10.232 1.78003 9.31071L2.40057 7.40088C2.53444 6.98886 2.38778 6.53749 2.03729 6.28285L0.412695 5.10251C-0.371019 4.5331 0.0317581 3.29349 1.00048 3.29349H3.0086C3.44182 3.29349 3.82578 3.01453 3.95965 2.60251L4.58019 0.692674Z" fill="#A47864"></path></svg></span>
              {participant.score?.toLocaleString() || 0}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default LeaderboardList;
