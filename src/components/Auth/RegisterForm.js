import React, { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../../store/authSlice';
import {
  Paper,
  Box,
  Typography,
  TextField,
  Button,
  Alert
} from '@mui/material';

const RegisterForm = ({ switchToLogin }) => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector(state => state.auth);

  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const password = watch('password');

  const onSubmit = useCallback(async (data) => {
    try {
      await dispatch(registerUser(data)).unwrap();
      alert('Регистрация успешна!');
      switchToLogin();
    } catch (error) {
      // Ошибка уже обработана в slice
    }
  }, [dispatch, switchToLogin]);

  React.useEffect(() => {
    if (error) {
      dispatch(clearError());
    }
  }, [error, dispatch]);

  return (
    <Paper className="auth-form">
      <Box className="text-center mb-2">
        <Typography className="auth-title">
          Регистрация
        </Typography>
        <Typography className="auth-subtitle">
          Создайте новый аккаунт
        </Typography>
      </Box>

      {error && (
        <Alert className="alert-error">
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          className="form-input"
          fullWidth
          label="Имя"
          {...register('name', { 
            required: 'Введите ваше имя'
          })}
          placeholder="Введите ваше имя"
          disabled={loading}
          error={!!errors.name}
          helperText={errors.name?.message}
        />

        <TextField
          className="form-input"
          fullWidth
          label="Логин"
          {...register('username', { 
            required: 'Придумайте логин'
          })}
          placeholder="Придумайте логин"
          disabled={loading}
          error={!!errors.username}
          helperText={errors.username?.message}
        />

        <TextField
          className="form-input"
          fullWidth
          label="Email"
          type="email"
          {...register('email', { 
            required: 'Email обязателен',
            pattern: {
              value: /^\S+@\S+$/i,
              message: 'Введите корректный email'
            }
          })}
          placeholder="example@mail.com"
          disabled={loading}
          error={!!errors.email}
          helperText={errors.email?.message}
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
          placeholder="Не менее 6 символов"
          disabled={loading}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <TextField
          className="form-input"
          fullWidth
          type="password"
          label="Подтвердите пароль"
          {...register('confirmPassword', { 
            required: 'Подтвердите пароль',
            validate: value => value === password || 'Пароли не совпадают'
          })}
          placeholder="Повторите пароль"
          disabled={loading}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
        />

        <Button 
          className="btn-primary"
          fullWidth
          type="submit" 
          disabled={loading}
        >
          {loading ? 'Регистрация...' : 'Зарегистрироваться'}
        </Button>
        
        <Button 
          className="btn-secondary"
          fullWidth
          type="button" 
          onClick={switchToLogin} 
          disabled={loading}
          sx={{ mt: 1 }}
        >
          Уже есть аккаунт? Войти
        </Button>
      </form>
    </Paper>
  );
};

export default RegisterForm;