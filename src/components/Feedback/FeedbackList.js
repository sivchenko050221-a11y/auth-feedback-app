import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Rating,
  IconButton,
  Avatar,
  Chip,
  CircularProgress,
  Alert
} from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';
import { fetchFeedbacks, deleteFeedback } from '../../store/feedbackSlice';

const FeedbackList = () => {
  const dispatch = useDispatch();
  const { feedbacks, loading, error } = useSelector(state => state.feedback);
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    dispatch(fetchFeedbacks());
  }, [dispatch]);

  const handleDeleteFeedback = async (feedbackId) => {
    if (window.confirm('Вы уверены, что хотите удалить этот отзыв?')) {
      try {
        await dispatch(deleteFeedback(feedbackId)).unwrap();
      } catch (error) {
        console.error('Ошибка при удалении отзыва:', error);
      }
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight={200}>
        <CircularProgress className="loading-spinner" />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert className="alert-error">
        {error}
      </Alert>
    );
  }

  if (feedbacks.length === 0) {
    return (
      <Typography variant="h6" color="textSecondary" align="center" sx={{ py: 4 }}>
        Пока нет отзывов
      </Typography>
    );
  }

  return (
    <Box>
      <Typography className="page-title">
        Отзывы пользователей ({feedbacks.length})
      </Typography>
      
      {feedbacks.map((feedback) => (
        <Card key={feedback.id} className="feedback-card">
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Box>
                <Typography className="feedback-title">
                  {feedback.title}
                </Typography>
                <Box className="feedback-author">
                  <Avatar className="feedback-author-avatar">
                    {feedback.author?.charAt(0)}
                  </Avatar>
                  <Typography variant="body2" fontWeight="medium">
                    {feedback.author}
                  </Typography>
                </Box>
              </Box>
              <Rating className="rating-stars" value={feedback.rating} readOnly />
            </Box>

            <Typography className="feedback-text">
              {feedback.text}
            </Typography>

            {/* ИСПРАВЛЕННАЯ СЕКЦИЯ С КНОПКОЙ УДАЛЕНИЯ */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
              <Chip className="feedback-date" label={`Дата: ${feedback.date}`} />
              
              {/* Упрощенное условие - показываем кнопку всем авторизованным пользователям */}
              {user && (
                <IconButton 
                  color="error" 
                  size="small"
                  onClick={() => handleDeleteFeedback(feedback.id)}
                  title="Удалить отзыв"
                >
                  <DeleteIcon />
                </IconButton>
              )}
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default FeedbackList;