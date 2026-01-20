import React from 'react';
import { LeaderboardParticipant, LeaderboardCourse } from '../../../../types/leaderboard';
import { useAppDispatch } from '../../../../store/hooks';
import { fetchMoreStudents } from '../../../../store/slices/leaderboardSlice';
import './LeaderboardList.scss';

interface LeaderboardListProps {
  participants: LeaderboardParticipant[];
  scoreGroups: Record<number, LeaderboardParticipant[]>;
  allParticipants: LeaderboardParticipant[];
  token: string;
  selectedCourse: LeaderboardCourse | null;
}

const LeaderboardList: React.FC<LeaderboardListProps> = ({
  participants,
  scoreGroups,
  allParticipants,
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
        const isCurrentUser = participant.is_user === true;
        const displayRank = participant.displayRank !== undefined
          ? String(participant.displayRank)
          : String(participant.rank || index + 4);
        const additionalCount = getAdditionalCount(participant);

        return (
          <div
            key={participant.id || index}
            className={`leaderboard-list__item ${
              isCurrentUser ? 'leaderboard-list__item--highlighted' : ''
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
              <span className="leaderboard-list__star">⭐</span>
              {participant.score?.toLocaleString() || 0}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default LeaderboardList;
