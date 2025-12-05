import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserProfile } from '../store/authSlice';
import {
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Dialog
} from '@mui/material';

const EditProfileForm = ({ onClose }) => {
  const dispatch = useDispatch();
  const { user, loading } = useSelector(state => state.auth);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    username: user?.username || '',
    email: user?.email || '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(updateUserProfile({
        userId: user.id,
        userData: formData
      })).unwrap();
      onClose();
    } catch (error) {
      console.error('Ошибка обновления профиля:', error);
    }
  };

  return (
    <div className="modal-overlay">
      <Paper className="modal-content">
        <Typography className="modal-title">
          Редактировать профиль
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            className="form-input"
            fullWidth
            label="Имя"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <TextField
            className="form-input"
            fullWidth
            label="Логин"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />

          <TextField
            className="form-input"
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
          />

          <TextField
            className="form-input"
            fullWidth
            type="password"
            label="Новый пароль"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Оставьте пустым, если не меняется"
          />

          <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
            <Button 
              className="btn-secondary"
              fullWidth
              onClick={onClose}
              disabled={loading}
            >
              Отмена
            </Button>
            <Button 
              className="btn-primary"
              fullWidth
              type="submit"
              disabled={loading}
            >
              {loading ? 'Сохранение...' : 'Сохранить'}
            </Button>
          </Box>
        </form>
      </Paper>
    </div>
  );
};

export default EditProfileForm;