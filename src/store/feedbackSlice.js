import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { feedbackService } from '../services/feedbackService';

// Асинхронные thunk'и для API запросов
export const fetchFeedbacks = createAsyncThunk(
  'feedback/fetchFeedbacks',
  async (_, { rejectWithValue }) => {
    try {
      return await feedbackService.getFeedbacks();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addNewFeedback = createAsyncThunk(
  'feedback/addNewFeedback',
  async (feedbackData, { rejectWithValue }) => {
    try {
      return await feedbackService.addFeedback(feedbackData);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteExistingFeedback = createAsyncThunk(
  'feedback/deleteExistingFeedback',
  async (feedbackId, { rejectWithValue }) => {
    try {
      await feedbackService.deleteFeedback(feedbackId);
      return feedbackId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  feedbacks: [],
  loading: false,
  error: null
};

const feedbackSlice = createSlice({
  name: 'feedback',
  initialState,
  reducers: {
    // Синхронные экшены для обратной совместимости
    addFeedback: (state, action) => {
      state.feedbacks.push({
        ...action.payload,
        id: Date.now(),
        date: new Date().toLocaleDateString(),
      });
    },
    deleteFeedback: (state, action) => {
      state.feedbacks = state.feedbacks.filter(fb => fb.id !== action.payload);
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Получение отзывов
      .addCase(fetchFeedbacks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchFeedbacks.fulfilled, (state, action) => {
        state.loading = false;
        state.feedbacks = action.payload;
      })
      .addCase(fetchFeedbacks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Добавление отзыва
      .addCase(addNewFeedback.fulfilled, (state, action) => {
        state.feedbacks.push(action.payload);
      })
      // Удаление отзыва
      .addCase(deleteExistingFeedback.fulfilled, (state, action) => {
        state.feedbacks = state.feedbacks.filter(fb => fb.id !== action.payload);
      });
  }
});

// Экспортируем ВСЕ нужные функции
export const { addFeedback, deleteFeedback, clearError } = feedbackSlice.actions;
export default feedbackSlice.reducer;