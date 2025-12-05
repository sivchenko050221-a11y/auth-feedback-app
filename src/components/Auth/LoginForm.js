import React, { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearError } from '../../store/authSlice';
import {
  Paper,
  Box,
  Typography,
  TextField,
  Button,
  Alert
} from '@mui/material';

const LoginForm = ({ switchToRegister }) => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector(state => state.auth);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = useCallback(async (data) => {
    try {
      await dispatch(loginUser(data)).unwrap();
      alert('Вход выполнен успешно!');
    } catch (error) {
      // Ошибка уже обработана в slice
    }
  }, [dispatch]);

  React.useEffect(() => {
    if (error) {
      dispatch(clearError());
    }
  }, [error, dispatch]);

  return (
    <Paper className="auth-form">
      <Box className="text-center mb-2">
        <Typography className="auth-title">
          Авторизация
        </Typography>
        <Typography className="auth-subtitle">
          Войдите в свой аккаунт
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          className="form-input"
          fullWidth
          label="Логин или Email"
          {...register('login', { 
            required: 'Введите логин или email'
          })}
          placeholder="Введите ваш логин или email"
          disabled={loading}
          error={!!errors.login}
          helperText={errors.login?.message}
        />

        <TextField
          className="form-input"
          fullWidth
          type="password"
          label="Пароль"
          {...register('password', { 
            required: 'Пароль обязателен',
            minLength: { value: 6, message: 'Минимум 6 символов' }
          })}
          placeholder="Введите ваш пароль"
          disabled={loading}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <Button 
          className="btn-primary"
          fullWidth
          type="submit" 
          disabled={loading}
        >
          {loading ? 'Вход...' : 'Войти'}
        </Button>
        
        <Button 
          className="btn-secondary"
          fullWidth
          type="button" 
          onClick={switchToRegister} 
          disabled={loading}
          sx={{ mt: 1 }}
        >
          Нет аккаунта? Зарегистрироваться
        </Button>
      </form>
    </Paper>
  );
};

export default LoginForm;