// Импорт функции configureStore из Redux Toolkit — для создания Redux-стора
import { configureStore } from '@reduxjs/toolkit';

// Импорт редьюсера аутентификации (отвечает за логин, регистрацию и т.д.)
import authReducer from './authSlice';

// Импорт редьюсера обратной связи (отвечает за отзывы: добавление, удаление и т.д.)
import feedbackReducer from './feedbackSlice';

// Создание глобального Redux-стора
export const store = configureStore({
  // Объект редьюсеров: определяет, какая часть состояния управляется каким редьюсером
  reducer: {
    auth: authReducer,      // Состояние auth будет управляться authReducer
    feedback: feedbackReducer, // Состояние feedback будет управляться feedbackReducer
  },
});
