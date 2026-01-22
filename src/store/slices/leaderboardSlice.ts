import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import * as leaderboardAPI from '../../services/api';
import {
  LeaderboardParticipant,
  LeaderboardCourse,
  LeaderboardApiResponse,
} from '../../types/leaderboard';

/**
 * Transform API response to component format
 */
const transformApiData = (apiData: LeaderboardApiResponse['Data']): LeaderboardParticipant[] => {
  if (!apiData || !Array.isArray(apiData)) {
    return [];
  }

  return apiData.map((item) => ({
    id: item.user_id,
    name: `${item.firstname} ${item.lastname}`.trim(),
    score: typeof item.total_score === 'string' ? parseFloat(item.total_score) || 0 : item.total_score || 0,
    rank: item.user_rank,
    avatar: item.user_pic,
    location: item.user_city !== 'NA' ? item.user_city : 'NA',
    is_user: item.is_user === 1,
    more_students: item.more_students || 0,
  }));
};

interface PopupState {
  isOpen: boolean;
  score: number | null;
  rank: number | null;
  actualRank: number | null;
  participants: LeaderboardParticipant[];
  loading: boolean;
}

interface LeaderboardState {
  participants: LeaderboardParticipant[];
  topThree: LeaderboardParticipant[];
  remainingParticipants: LeaderboardParticipant[];
  scoreGroups: Record<number, LeaderboardParticipant[]>;
  selectedCourse: LeaderboardCourse | null;
  courses: LeaderboardCourse[];
  loading: boolean;
  error: string | null;
  token: string | null;
  popup: PopupState;
}

const initialState: LeaderboardState = {
  participants: [],
  topThree: [],
  remainingParticipants: [],
  scoreGroups: {},
  selectedCourse: null,
  courses: [],
  loading: false,
  error: null,
  token: null,
  popup: {
    isOpen: false,
    score: null,
    rank: null,
    actualRank: null,
    participants: [],
    loading: false,
  },
};

// Async thunks
export const fetchLeaderboard = createAsyncThunk(
  'leaderboard/fetchLeaderboard',
  async (
    { token, courseId }: { token: string; courseId?: string | number },
    { rejectWithValue }
  ) => {
    try {
      let response: LeaderboardApiResponse;
      if (!courseId || courseId === 'overall' || courseId === '') {
        response = await leaderboardAPI.leaderboardAPI.getOverallLeaderboard(token);
      } else {
        response = await leaderboardAPI.leaderboardAPI.getCourseLeaderboard(token, courseId);
      }
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch leaderboard');
    }
  }
);

export const fetchMoreStudents = createAsyncThunk(
  'leaderboard/fetchMoreStudents',
  async (
    {
      token,
      courseId,
      rank,
      page = 1,
    }: { token: string; courseId?: string | number; rank: number; page?: number },
    { rejectWithValue }
  ) => {
    try {
      let response: LeaderboardApiResponse;
      if (!courseId || courseId === 'overall' || courseId === '') {
        response = await leaderboardAPI.leaderboardAPI.getOverallMoreStudents(token, rank, page);
      } else {
        response = await leaderboardAPI.leaderboardAPI.getCourseMoreStudents(token, courseId, rank, page);
      }
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch more students');
    }
  }
);

const leaderboardSlice = createSlice({
  name: 'leaderboard',
  initialState,
  reducers: {
    setCourses: (state, action: PayloadAction<LeaderboardCourse[]>) => {
      state.courses = action.payload;
      if (action.payload.length > 0 && !state.selectedCourse) {
        state.selectedCourse = action.payload[0];
      }
    },
    setSelectedCourse: (state, action: PayloadAction<LeaderboardCourse | null>) => {
      state.selectedCourse = action.payload;
    },
    setToken: (state, action: PayloadAction<string | null>) => {
      state.token = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    openPopup: (state, action: PayloadAction<{ score: number; rank: number; actualRank: number }>) => {
      state.popup.isOpen = true;
      state.popup.score = action.payload.score;
      state.popup.rank = action.payload.rank;
      state.popup.actualRank = action.payload.actualRank;
      state.popup.participants = [];
      state.popup.loading = true;
    },
    closePopup: (state) => {
      state.popup.isOpen = false;
      state.popup.score = null;
      state.popup.rank = null;
      state.popup.actualRank = null;
      state.popup.participants = [];
      state.popup.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch leaderboard
      .addCase(fetchLeaderboard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLeaderboard.fulfilled, (state, action) => {
        state.loading = false;
        const transformed = transformApiData(action.payload.Data || []);

        // Sort by actual rank
        const sorted = [...transformed].sort((a, b) => {
          const rankA = a.rank !== undefined ? a.rank : Infinity;
          const rankB = b.rank !== undefined ? b.rank : Infinity;
          return rankA - rankB;
        });

        // Assign display ranks: ranks 1-10 are sequential, ranks 11+ keep actual rank
        const participantsWithDisplayRank = sorted.map((participant, index) => ({
          ...participant,
          displayRank: index < 10 ? index + 1 : participant.rank,
        }));

        state.participants = participantsWithDisplayRank;
        state.topThree = participantsWithDisplayRank.slice(0, 3);
        state.remainingParticipants = participantsWithDisplayRank.slice(3);

        // Build score groups
        const groups: Record<number, LeaderboardParticipant[]> = {};
        sorted.forEach((participant) => {
          const score = participant.score || 0;
          if (!groups[score]) {
            groups[score] = [];
          }
          groups[score].push(participant);
        });
        state.scoreGroups = groups;
      })
      .addCase(fetchLeaderboard.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Failed to fetch leaderboard';
      })
      // Fetch more students
      .addCase(fetchMoreStudents.pending, (state, action) => {
        // Only set loading to true if it's the first page (page 1)
        const page = action.meta.arg.page || 1;
        if (page === 1) {
          state.popup.loading = true;
        }
      })
      .addCase(fetchMoreStudents.fulfilled, (state, action) => {
        state.popup.loading = false;
        const transformed = transformApiData(action.payload.Data || []);
        const page = action.meta.arg.page || 1;
        if (page === 1) {
          // First page - replace participants
          state.popup.participants = transformed;
        } else {
          // Subsequent pages - append participants
          state.popup.participants = [...state.popup.participants, ...transformed];
        }
      })
      .addCase(fetchMoreStudents.rejected, (state) => {
        state.popup.loading = false;
      });
  },
});

export const { setCourses, setSelectedCourse, setToken, clearError, openPopup, closePopup } = leaderboardSlice.actions;
export default leaderboardSlice.reducer;
