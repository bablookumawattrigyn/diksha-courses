import React from 'react';
import { LeaderboardParticipant, LeaderboardCourse } from '../../../../types/leaderboard';
import { useAppDispatch } from '../../../../store/hooks';
import { fetchMoreStudents } from '../../../../store/slices/leaderboardSlice';
import firstPodiumSvg from '../../../../assets/images/1st_Podium.svg';
import secondPodiumSvg from '../../../../assets/images/2nd_Podium.svg';
import thirdPodiumSvg from '../../../../assets/images/3rd_Podium.svg';
import firstRibbonSvg from '../../../../assets/images/1st_Ribbon.svg';
import secondRibbonSvg from '../../../../assets/images/2nd_Ribbon.svg';
import thirdRibbonSvg from '../../../../assets/images/3rd_Ribbon_1.svg';
import './Podium.scss';

interface PodiumProps {
  topThree: LeaderboardParticipant[];
  token: string;
  selectedCourse: LeaderboardCourse | null;
  scoreGroups: Record<number, LeaderboardParticipant[]>;
}

const Podium: React.FC<PodiumProps> = ({
  topThree,
  token,
  selectedCourse,
  scoreGroups = {},
}) => {
  const dispatch = useAppDispatch();

  // Always show all three podium positions, even if empty
  // Get first 3 participants by display rank (positions 1, 2, 3)
  const first = topThree && topThree.length > 0 ? topThree[0] : null;
  const second = topThree && topThree.length > 1 ? topThree[1] : null;
  const third = topThree && topThree.length > 2 ? topThree[2] : null;

  const getAdditionalCount = (participant: LeaderboardParticipant) => {
    // Use more_students field directly from API response
    return participant.more_students || 0;
  };

  const getFirstAdditionalParticipant = (score: number, currentParticipant: LeaderboardParticipant) => {
    const group = scoreGroups[score] || [];
    // Find the first participant in the group that's not the current one
    return group.find(p => p.id !== currentParticipant.id) || group[1] || null;
  };

  const handleBadgeClick = async (score: number, displayRank: number, actualRank: number) => {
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
          <div className="podium__avatar-container">
            {second && (
              <div className="podium__ribbon">
                <img
                  src={secondRibbonSvg}
                  alt="2nd Place Ribbon"
                  className="podium__ribbon-svg"
                />
              </div>
            )}
            {second ? (
              <>
                <img
                  src={second.avatar || '/default-avatar.png'}
                  alt={second.name}
                  className="podium__avatar"
                />
                {getAdditionalCount(second) > 0 && (() => {
                  const firstAdditional = getFirstAdditionalParticipant(second.score, second);
                  return (
                    <button
                      type="button"
                      className="podium__badge"
                      onClick={() => {
                        // Pass displayRank for title and actual rank for API
                        const displayRankForTitle = second.displayRank !== undefined 
                          ? second.displayRank 
                          : (second.rank || 2);
                        const actualRankForAPI = second.rank || 2;
                        handleBadgeClick(second.score, displayRankForTitle, actualRankForAPI);
                      }}
                    >
                      {firstAdditional && (
                        <img
                          src={firstAdditional.avatar || '/default-avatar.png'}
                          alt={firstAdditional.name}
                          className="podium__badge-avatar"
                        />
                      )}
                      <span className="podium__badge-text">
                        +{getAdditionalCount(second)}
                      </span>
                    </button>
                  );
                })()}
              </>
            ) : (
              <div className="podium__empty-avatar"></div>
            )}
          </div>
          <div className="podium__info">
            {second ? (
              <>
                <div className="podium__name">{second.name}</div>
                <div className="podium__score">
                  <span className="podium__star">
                    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M4.27082 0.692674C4.57017 -0.228637 5.87358 -0.228636 6.17293 0.692675L6.72051 2.37794C6.85438 2.78996 7.23834 3.06892 7.67156 3.06892H9.44355C10.4123 3.06892 10.8151 4.30854 10.0313 4.87794L8.59777 5.91949C8.24728 6.17413 8.10062 6.6255 8.2345 7.03752L8.78207 8.72278C9.08142 9.64409 8.02694 10.4102 7.24323 9.84081L5.80966 8.79926C5.45917 8.54462 4.98458 8.54462 4.63409 8.79926L3.20052 9.84081C2.41681 10.4102 1.36233 9.64409 1.66168 8.72278L2.20925 7.03752C2.34313 6.6255 2.19647 6.17413 1.84598 5.91949L0.412415 4.87794C-0.371299 4.30854 0.0314763 3.06892 1.0002 3.06892H2.77219C3.20541 3.06892 3.58937 2.78996 3.72324 2.37794L4.27082 0.692674Z" fill="#EBAB0A"/>
                    </svg>
                  </span>
                  {second.score?.toLocaleString() || 0}
                </div>
              </>
            ) : (
              <>
                <div className="podium__name">-</div>
                <div className="podium__score">-</div>
              </>
            )}
          </div>
          <div className="podium__base">
            <img
              src={secondPodiumSvg}
              alt="2nd Place Podium"
              className="podium__svg"
            />
          </div>
        </div>

        {/* First Place */}
        <div className="podium__item podium__item--first">
          <div className="podium__avatar-container">
            {first && (
              <div className="podium__ribbon">
                <img
                  src={firstRibbonSvg}
                  alt="1st Place Ribbon"
                  className="podium__ribbon-svg"
                />
              </div>
            )}
            {first ? (
              <>
                <img
                  src={first.avatar || '/default-avatar.png'}
                  alt={first.name}
                  className="podium__avatar"
                />
                {getAdditionalCount(first) > 0 && (() => {
                  const firstAdditional = getFirstAdditionalParticipant(first.score, first);
                  return (
                    <button
                      type="button"
                      className="podium__badge"
                      onClick={() => {
                        // Pass displayRank for title and actual rank for API
                        const displayRankForTitle = first.displayRank !== undefined 
                          ? first.displayRank 
                          : (first.rank || 1);
                        const actualRankForAPI = first.rank || 1;
                        handleBadgeClick(first.score, displayRankForTitle, actualRankForAPI);
                      }}
                    >
                      {firstAdditional && (
                        <img
                          src={firstAdditional.avatar || '/default-avatar.png'}
                          alt={firstAdditional.name}
                          className="podium__badge-avatar"
                        />
                      )}
                      <span className="podium__badge-text">
                        +{getAdditionalCount(first)}
                      </span>
                    </button>
                  );
                })()}
              </>
            ) : (
              <div className="podium__empty-avatar"></div>
            )}
          </div>
          <div className="podium__info">
            {first ? (
              <>
                <div className="podium__name">{first.name}</div>
                <div className="podium__score">
                  <span className="podium__star">
                    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M4.27082 0.692674C4.57017 -0.228637 5.87358 -0.228636 6.17293 0.692675L6.72051 2.37794C6.85438 2.78996 7.23834 3.06892 7.67156 3.06892H9.44355C10.4123 3.06892 10.8151 4.30854 10.0313 4.87794L8.59777 5.91949C8.24728 6.17413 8.10062 6.6255 8.2345 7.03752L8.78207 8.72278C9.08142 9.64409 8.02694 10.4102 7.24323 9.84081L5.80966 8.79926C5.45917 8.54462 4.98458 8.54462 4.63409 8.79926L3.20052 9.84081C2.41681 10.4102 1.36233 9.64409 1.66168 8.72278L2.20925 7.03752C2.34313 6.6255 2.19647 6.17413 1.84598 5.91949L0.412415 4.87794C-0.371299 4.30854 0.0314763 3.06892 1.0002 3.06892H2.77219C3.20541 3.06892 3.58937 2.78996 3.72324 2.37794L4.27082 0.692674Z" fill="#EBAB0A"/>
                    </svg>
                  </span>
                  {first.score?.toLocaleString() || 0}
                </div>
              </>
            ) : (
              <>
                <div className="podium__name">-</div>
                <div className="podium__score">-</div>
              </>
            )}
          </div>
          <div className="podium__base">
            <img
              src={firstPodiumSvg}
              alt="1st Place Podium"
              className="podium__svg"
            />
          </div>
        </div>

        {/* Third Place */}
        <div className="podium__item podium__item--third">
          <div className="podium__avatar-container">
            {third && (
              <div className="podium__ribbon">
                <img
                  src={thirdRibbonSvg}
                  alt="3rd Place Ribbon"
                  className="podium__ribbon-svg"
                />
              </div>
            )}
            {third ? (
              <>
                <img
                  src={third.avatar || '/default-avatar.png'}
                  alt={third.name}
                  className="podium__avatar"
                />
                {getAdditionalCount(third) > 0 && (() => {
                  const firstAdditional = getFirstAdditionalParticipant(third.score, third);
                  return (
                    <button
                      type="button"
                      className="podium__badge"
                      onClick={() => {
                        // Pass displayRank for title and actual rank for API
                        const displayRankForTitle = third.displayRank !== undefined 
                          ? third.displayRank 
                          : (third.rank || 3);
                        const actualRankForAPI = third.rank || 3;
                        handleBadgeClick(third.score, displayRankForTitle, actualRankForAPI);
                      }}
                    >
                      {firstAdditional && (
                        <img
                          src={firstAdditional.avatar || '/default-avatar.png'}
                          alt={firstAdditional.name}
                          className="podium__badge-avatar"
                        />
                      )}
                      <span className="podium__badge-text">
                        +{getAdditionalCount(third)}
                      </span>
                    </button>
                  );
                })()}
              </>
            ) : (
              <div className="podium__empty-avatar"></div>
            )}
          </div>
          <div className="podium__info">
            {third ? (
              <>
                <div className="podium__name">{third.name}</div>
                <div className="podium__score">
                  <span className="podium__star">
                    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M4.27082 0.692674C4.57017 -0.228637 5.87358 -0.228636 6.17293 0.692675L6.72051 2.37794C6.85438 2.78996 7.23834 3.06892 7.67156 3.06892H9.44355C10.4123 3.06892 10.8151 4.30854 10.0313 4.87794L8.59777 5.91949C8.24728 6.17413 8.10062 6.6255 8.2345 7.03752L8.78207 8.72278C9.08142 9.64409 8.02694 10.4102 7.24323 9.84081L5.80966 8.79926C5.45917 8.54462 4.98458 8.54462 4.63409 8.79926L3.20052 9.84081C2.41681 10.4102 1.36233 9.64409 1.66168 8.72278L2.20925 7.03752C2.34313 6.6255 2.19647 6.17413 1.84598 5.91949L0.412415 4.87794C-0.371299 4.30854 0.0314763 3.06892 1.0002 3.06892H2.77219C3.20541 3.06892 3.58937 2.78996 3.72324 2.37794L4.27082 0.692674Z" fill="#EBAB0A"/>
                    </svg>
                  </span>
                  {third.score?.toLocaleString() || 0}
                </div>
              </>
            ) : (
              <>
                <div className="podium__name">-</div>
                <div className="podium__score">-</div>
              </>
            )}
          </div>
          <div className="podium__base">
            <img
              src={thirdPodiumSvg}
              alt="3rd Place Podium"
              className="podium__svg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Podium;
