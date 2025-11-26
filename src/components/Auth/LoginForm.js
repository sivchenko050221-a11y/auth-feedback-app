import React, { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearError } from '../../store/authSlice';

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
      alert(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  return (
    <div className="auth-form">
      <h2>Авторизация</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Логин или Email:</label>
          <input
            {...register('login', { 
              required: 'Введите логин или email'
            })}
            placeholder="Введите ваш логин или email"
            disabled={loading}
          />
          {errors.login && <span className="error">{errors.login.message}</span>}
        </div>

        <div className="form-group">
          <label>Пароль:</label>
          <input
            type="password"
            {...register('password', { 
              required: 'Пароль обязателен',
              minLength: { value: 6, message: 'Минимум 6 символов' }
            })}
            placeholder="Введите ваш пароль"
            disabled={loading}
          />
          {errors.password && <span className="error">{errors.password.message}</span>}
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="submit-btn"
        >
          {loading ? 'Вход...' : 'Войти'}
        </button>
        <button 
          type="button" 
          onClick={switchToRegister} 
          className="switch-btn"
          disabled={loading}
        >
          Нет аккаунта? Зарегистрироваться
        </button>
      </form>
    </div>
  );
};

export default LoginForm;