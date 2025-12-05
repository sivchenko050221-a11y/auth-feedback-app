import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useLoginState } from '../hooks/useLoginState';
import { fetchFeedbacks } from '../store/feedbackSlice';
import { fetchUsers } from '../store/authSlice';

// Components
import LoginForm from '../components/Auth/LoginForm';
import RegisterForm from '../components/Auth/RegisterForm';
import Layout from '../components/Layout';
import FeedbackList from '../components/Feedback/FeedbackList';
import HomePage from '../pages/Homepage';
import AboutPage from '../pages/Aboutpage';
import ProfilePage from '../pages/Profilepage';
import FeedbackForm from '../components/Feedback/FeedbackForm';
import LabsPage from '../pages/Labspage';
import "../styles/App.css";

function App() {
  const isLoggedIn = useLoginState();
  const dispatch = useDispatch();
  const [isLoginForm, setIsLoginForm] = useState(true);
  // В App.js добавьте состояние для модалки обратной связи
  const [feedbackOpen, setFeedbackOpen] = useState(false);

// И модальное окно в return (после Routes)
  {feedbackOpen && (
    <div className="modal-overlay">
      <div className="modal-content">
        <FeedbackForm 
          onSuccess={() => setFeedbackOpen(false)}
          onClose={() => setFeedbackOpen(false)}
        />
      </div>
    </div>
  )}

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchFeedbacks());
      dispatch(fetchUsers());
    }
  }, [isLoggedIn, dispatch]);

  const switchToRegister = () => setIsLoginForm(false);
  const switchToLogin = () => setIsLoginForm(true);

  // Если не авторизован - показываем формы входа/регистрации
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

  // Если авторизован - показываем приложение с роутингом
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          {/* Резервный маршрут */}
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="/labs" element={<LabsPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;