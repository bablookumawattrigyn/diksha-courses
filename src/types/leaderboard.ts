// Leaderboard type definitions

export interface LeaderboardParticipant {
  id: string;
  name: string;
  score: number;
  rank: number;
  displayRank?: number;
  avatar: string;
  location: string;
  is_user: boolean;
  more_students?: number;
}

export interface LeaderboardCourse {
  id: string | number;
  name: string;
}

export interface LeaderboardApiResponse {
  Data: Array<{
    user_id: string;
    firstname: string;
    lastname: string;
    total_score: string | number;
    user_rank: number;
    user_pic: string;
    user_city: string;
    is_user: number;
    more_students?: number;
  }>;
}

export interface LeaderboardState {
  participants: LeaderboardParticipant[];
  topThree: LeaderboardParticipant[];
  remainingParticipants: LeaderboardParticipant[];
  selectedCourse: LeaderboardCourse | null;
  loading: boolean;
  error: string | null;
  scoreGroups: Record<number, LeaderboardParticipant[]>;
}
