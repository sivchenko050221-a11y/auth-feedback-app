import React, { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, loginUser, clearError } from '../../store/authSlice';

const RegisterForm = ({ switchToLogin }) => {
  const dispatch = useDispatch();
  const { loading, error, users } = useSelector(state => state.auth);

  const { register: registerField, handleSubmit, formState: { errors }, watch } = useForm();
  const password = watch('password');

  const onSubmit = useCallback(async (data) => {
    try {
      // Проверяем существование пользователя локально
      const emailExists = users.find(user => user.email === data.email);
      const usernameExists = users.find(user => user.username === data.username);
      
      if (emailExists) {
        alert('Пользователь с таким email уже существует');
        return;
      }
      
      if (usernameExists) {
        alert('Пользователь с таким именем уже существует');
        return;
      }

      const newUser = await dispatch(registerUser(data)).unwrap();
      await dispatch(loginUser({ 
        login: data.email, 
        password: data.password 
      })).unwrap();
      
      alert('Регистрация успешна!');
    } catch (error) {
      // Ошибка уже обработана
    }
  }, [dispatch, users]);

  React.useEffect(() => {
    if (error) {
      alert(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  return (
    <div className="auth-form">
      <h2>Регистрация</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Имя:</label>
          <input
            {...registerField('name', { 
              required: 'Имя обязательно',
              minLength: { value: 2, message: 'Минимум 2 символа' }
            })}
            placeholder="Введите ваше имя"
            disabled={loading}
          />
          {errors.name && <span className="error">{errors.name.message}</span>}
        </div>

        <div className="form-group">
          <label>Логин:</label>
          <input
            {...registerField('username', { 
              required: 'Логин обязателен',
              minLength: { value: 3, message: 'Минимум 3 символа' },
              pattern: {
                value: /^[a-zA-Z0-9_]+$/,
                message: 'Только буквы, цифры и подчеркивания'
              }
            })}
            placeholder="Придумайте логин"
            disabled={loading}
          />
          {errors.username && <span className="error">{errors.username.message}</span>}
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            {...registerField('email', { 
              required: 'Email обязателен',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Некорректный email адрес'
              }
            })}
            placeholder="example@mail.com"
            disabled={loading}
          />
          {errors.email && <span className="error">{errors.email.message}</span>}
        </div>

        <div className="form-group">
          <label>Пароль:</label>
          <input
            type="password"
            {...registerField('password', { 
              required: 'Пароль обязателен',
              minLength: { value: 6, message: 'Минимум 6 символов' }
            })}
            placeholder="Не менее 6 символов"
            disabled={loading}
          />
          {errors.password && <span className="error">{errors.password.message}</span>}
        </div>

        <div className="form-group">
          <label>Подтвердите пароль:</label>
          <input
            type="password"
            {...registerField('confirmPassword', { 
              required: 'Подтверждение пароля обязательно',
              validate: value => value === password || 'Пароли не совпадают'
            })}
            placeholder="Повторите пароль"
            disabled={loading}
          />
          {errors.confirmPassword && <span className="error">{errors.confirmPassword.message}</span>}
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="submit-btn"
        >
          {loading ? 'Регистрация...' : 'Зарегистрироваться'}
        </button>
        <button 
          type="button" 
          onClick={switchToLogin} 
          className="switch-btn"
          disabled={loading}
        >
          Уже есть аккаунт? Войти
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;