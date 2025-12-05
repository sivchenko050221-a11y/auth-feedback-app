import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  TextField,
  Button,
  Rating,
  Typography,
  Paper,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress
} from '@mui/material';
import { sendFeedback } from '../../store/feedbackSlice'; // исправлен путь

const FeedbackForm = ({ onSuccess, compact = false }) => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { loading, error } = useSelector(state => state.feedback);
  
  const [formData, setFormData] = useState({
    title: '',
    rating: 0,
    text: '',
    category: ''
  });

  const categories = [
    'Функциональность',
    'Дизайн',
    'Производительность',
    'Юзабилити',
    'Другое'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRatingChange = (event, newValue) => {
    setFormData(prev => ({
      ...prev,
      rating: newValue
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.text.trim() || formData.rating === 0) {
      return;
    }

    const feedbackData = {
      ...formData,
      author: user?.name || 'Аноним',
      authorId: user?.id,
      date: new Date().toLocaleDateString('ru-RU'),
      rating: formData.rating
    };

    try {
      await dispatch(sendFeedback(feedbackData)).unwrap();
      setFormData({
        title: '',
        rating: 0,
        text: '',
        category: ''
      });
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Ошибка при отправке отзыва:', error);
    }
  };

  const containerStyles = compact ? { pt: 1 } : { p: 3 };

  return (
    <Box sx={containerStyles}>
      <Paper elevation={compact ? 0 : 2} sx={compact ? null : { p: 3 }}>
        <Typography 
          variant={compact ? "h6" : "h5"} 
          gutterBottom
          sx={{ mb: 3 }}
        >
          {compact ? "Оставить отзыв" : "Новый отзыв"}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Заголовок отзыва"
            name="title"
            value={formData.title}
            onChange={handleChange}
            margin="normal"
            required
            disabled={loading}
          />

          <FormControl fullWidth margin="normal" disabled={loading}>
            <InputLabel>Категория</InputLabel>
            <Select
              name="category"
              value={formData.category}
              label="Категория"
              onChange={handleChange}
            >
              <MenuItem value="">
                <em>Выберите категорию</em>
              </MenuItem>
              {categories.map(category => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box sx={{ mt: 2, mb: 2 }}>
            <Typography component="legend" gutterBottom>
              Оценка
            </Typography>
            <Rating
              name="rating"
              value={formData.rating}
              onChange={handleRatingChange}
              size="large"
              disabled={loading}
            />
          </Box>

          <TextField
            fullWidth
            label="Текст отзыва"
            name="text"
            value={formData.text}
            onChange={handleChange}
            margin="normal"
            multiline
            rows={compact ? 3 : 4}
            required
            disabled={loading}
          />

          <Box sx={{ 
            mt: 3, 
            display: 'flex', 
            gap: 2,
            justifyContent: compact ? 'space-between' : 'flex-end'
          }}>
            {compact && onSuccess && (
              <Button 
                onClick={onSuccess}
                disabled={loading}
              >
                Отмена
              </Button>
            )}
            <Button
              type="submit"
              variant="contained"
              disabled={loading || !formData.title.trim() || !formData.text.trim() || formData.rating === 0}
              startIcon={loading ? <CircularProgress size={20} /> : null}
              sx={{ minWidth: 120 }}
            >
              {loading ? 'Отправка...' : 'Отправить'}
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default FeedbackForm;