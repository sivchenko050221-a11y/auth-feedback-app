import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLoginState } from '../hooks/useLoginState';
import { fetchFeedbacks } from '../store/feedbackSlice';

import LoginForm from './Auth/LoginForm';
import RegisterForm from './Auth/RegisterForm';
import UserProfile from './UserProfile';
import FeedbackForm from './Feedback/FeedbackForm';
import FeedbackList from './Feedback/FeedbackList';
import '../styles/App.css';
import {fetchUsers} from '../store/authSlice';

function App() {
  const isLoggedIn = useLoginState();
  const dispatch = useDispatch();
  const [isLoginForm, setIsLoginForm] = useState(true);

  // GET запрос при входе пользователя
  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchFeedbacks());
      dispatch(fetchUsers());
    }
  }, [isLoggedIn, dispatch]);

  const switchToRegister = () => setIsLoginForm(false);
  const switchToLogin = () => setIsLoginForm(true);

  if (!isLoggedIn) {
    return (
      <div className="app">
        <div className="auth-container">
          {isLoginForm ? (
            <LoginForm switchToRegister={switchToRegister} />
          ) : (
            <RegisterForm switchToLogin={switchToLogin} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Система отзывов</h1>
        <UserProfile />
      </header>
      
      <main className="main-content">
        <div className="container">
          <FeedbackForm />
          <FeedbackList />
        </div>
      </main>
    </div>
  );
}

export default App;