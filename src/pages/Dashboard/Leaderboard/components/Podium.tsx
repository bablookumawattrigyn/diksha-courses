import React from 'react';
import { LeaderboardParticipant, LeaderboardCourse } from '../../../../types/leaderboard';
import { useAppDispatch } from '../../../../store/hooks';
import { fetchMoreStudents } from '../../../../store/slices/leaderboardSlice';
import './Podium.scss';

interface PodiumProps {
  topThree: LeaderboardParticipant[];
  scoreGroups: Record<number, LeaderboardParticipant[]>;
  allParticipants: LeaderboardParticipant[];
  token: string;
  selectedCourse: LeaderboardCourse | null;
}

const Podium: React.FC<PodiumProps> = ({
  topThree,
  scoreGroups,
  allParticipants,
  token,
  selectedCourse,
}) => {
  const dispatch = useAppDispatch();
  const [popupState, setPopupState] = React.useState({
    isOpen: false,
    score: 0,
    rank: 1,
    actualRank: 1,
  });

  const first = topThree[0] || null;
  const second = topThree[1] || null;
  const third = topThree[2] || null;

  const getAdditionalCount = (participant: LeaderboardParticipant) => {
    return participant.more_students || 0;
  };

  const handleBadgeClick = async (score: number, displayRank: number, actualRank: number) => {
    setPopupState({ isOpen: true, score, rank: displayRank, actualRank });
    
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

  return (
    <div className="podium">
      <div className="podium__container">
        {/* Second Place */}
        <div className="podium__item podium__item--second">
          {second ? (
            <>
              <div className="podium__avatar-container">
                <img src={second.avatar || '/default-avatar.png'} alt={second.name} className="podium__avatar" />
                {getAdditionalCount(second) > 0 && (
                  <button
                    className="podium__badge"
                    onClick={() => handleBadgeClick(second.score, second.displayRank || 2, second.rank)}
                  >
                    +{getAdditionalCount(second)}
                  </button>
                )}
              </div>
              <div className="podium__info">
                <div className="podium__name">{second.name}</div>
                <div className="podium__score">
                  <span className="podium__star">⭐</span>
                  {second.score?.toLocaleString() || 0}
                </div>
              </div>
            </>
          ) : (
            <div className="podium__empty">2nd</div>
          )}
        </div>

        {/* First Place */}
        <div className="podium__item podium__item--first">
          {first ? (
            <>
              <div className="podium__avatar-container">
                <img src={first.avatar || '/default-avatar.png'} alt={first.name} className="podium__avatar" />
                {getAdditionalCount(first) > 0 && (
                  <button
                    className="podium__badge"
                    onClick={() => handleBadgeClick(first.score, first.displayRank || 1, first.rank)}
                  >
                    +{getAdditionalCount(first)}
                  </button>
                )}
              </div>
              <div className="podium__info">
                <div className="podium__name">{first.name}</div>
                <div className="podium__score">
                  <span className="podium__star">⭐</span>
                  {first.score?.toLocaleString() || 0}
                </div>
              </div>
            </>
          ) : (
            <div className="podium__empty">1st</div>
          )}
        </div>

        {/* Third Place */}
        <div className="podium__item podium__item--third">
          {third ? (
            <>
              <div className="podium__avatar-container">
                <img src={third.avatar || '/default-avatar.png'} alt={third.name} className="podium__avatar" />
                {getAdditionalCount(third) > 0 && (
                  <button
                    className="podium__badge"
                    onClick={() => handleBadgeClick(third.score, third.displayRank || 3, third.rank)}
                  >
                    +{getAdditionalCount(third)}
                  </button>
                )}
              </div>
              <div className="podium__info">
                <div className="podium__name">{third.name}</div>
                <div className="podium__score">
                  <span className="podium__star">⭐</span>
                  {third.score?.toLocaleString() || 0}
                </div>
              </div>
            </>
          ) : (
            <div className="podium__empty">3rd</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Podium;
