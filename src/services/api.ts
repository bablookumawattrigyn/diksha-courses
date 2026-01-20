/**
 * API Service - ALL API calls go through this file
 * Follow CODING_STANDARDS.md for API management
 */
import { httpClient } from './httpClient';
import { LeaderboardApiResponse, LeaderboardCourse } from '../types/leaderboard';

export const leaderboardAPI = {
  /**
   * Fetch overall leaderboard
   * @param token - Authorization token
   * @returns Promise with leaderboard data
   */
  getOverallLeaderboard: async (token: string): Promise<LeaderboardApiResponse> => {
    const response = await httpClient.get('/leaderBoard', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  /**
   * Fetch course-wise leaderboard
   * @param token - Authorization token
   * @param courseId - Course ID
   * @returns Promise with leaderboard data
   */
  getCourseLeaderboard: async (
    token: string,
    courseId: string | number
  ): Promise<LeaderboardApiResponse> => {
    const response = await httpClient.get(`/leaderBoard/${courseId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  /**
   * Fetch more students for a specific rank in overall leaderboard
   * @param token - Authorization token
   * @param rank - Rank number
   * @param page - Page number (default: 1)
   * @returns Promise with more students data
   */
  getOverallMoreStudents: async (
    token: string,
    rank: number,
    page: number = 1
  ): Promise<LeaderboardApiResponse> => {
    const url = page === 1 ? `/leaderBoardRank/${rank}` : `/leaderBoardRank/${rank}/${page}`;
    const response = await httpClient.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  /**
   * Fetch more students for a specific rank in course leaderboard
   * @param token - Authorization token
   * @param courseId - Course ID
   * @param rank - Rank number
   * @param page - Page number (default: 1)
   * @returns Promise with more students data
   */
  getCourseMoreStudents: async (
    token: string,
    courseId: string | number,
    rank: number,
    page: number = 1
  ): Promise<LeaderboardApiResponse> => {
    const url =
      page === 1
        ? `/leaderBoardCourseRank/${courseId}/${rank}`
        : `/leaderBoardCourseRank/${courseId}/${rank}/${page}`;
    const response = await httpClient.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },
};
