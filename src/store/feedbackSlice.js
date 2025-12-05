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

// Добавляем sendFeedback (это то, что вы пытаетесь использовать)
export const sendFeedback = createAsyncThunk(
  'feedback/sendFeedback',
  async (feedbackData, { rejectWithValue }) => {
    try {
      return await feedbackService.addFeedback(feedbackData);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// DELETE - удалить отзыв
export const deleteFeedback = createAsyncThunk(
  'feedback/deleteFeedback',
  async (feedbackId, { rejectWithValue }) => {
    try {
      return await feedbackService.deleteFeedback(feedbackId);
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
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Загрузка отзывов
      .addCase(fetchFeedbacks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeedbacks.fulfilled, (state, action) => {
        state.loading = false;
        state.feedbacks = action.payload;
      })
      .addCase(fetchFeedbacks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Отправка отзыва
      .addCase(sendFeedback.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendFeedback.fulfilled, (state, action) => {
        state.loading = false;
        state.feedbacks.push(action.payload);
      })
      .addCase(sendFeedback.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Удаление отзыва
      .addCase(deleteFeedback.fulfilled, (state, action) => {
        state.feedbacks = state.feedbacks.filter(
          feedback => feedback.id !== action.payload
        );
      });
  }
});

export const { clearError } = feedbackSlice.actions;
export default feedbackSlice.reducer;