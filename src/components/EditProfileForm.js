import React, { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserProfile } from '../store/authSlice';

const EditProfileForm = ({ onClose }) => {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const { loading } = useSelector(state => state.auth);

  // Добавьте watch в деструктуризацию
  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    defaultValues: {
      name: user?.name || '',
      username: user?.username || '',
      email: user?.email || '',
      password: ''
    }
  });
  
  const password = watch('password');

  const onSubmit = useCallback(async (data) => {
    try {
      const userData = { ...data };
      if (!userData.password) {
        delete userData.password;
        delete userData.confirmPassword;
      }
      
      // Исправьте: передавайте userData, а не data
      await dispatch(updateUserProfile({
        userId: user.id,
        userData: userData // ИЗМЕНИТЕ data на userData
      })).unwrap();
      
      alert('Профиль успешно обновлен!');
      onClose();
    } catch (error) {
      alert('Ошибка при обновлении профиля: ' + error);
    }
  }, [dispatch, user?.id, onClose]);

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Редактировать профиль</h3>
          <button onClick={onClose} className="close-btn">×</button>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Имя:</label>
            <input
              {...register('name', { 
                required: 'Имя обязательно',
                minLength: { value: 2, message: 'Минимум 2 символа' }
              })}
            />
            {errors.name && <span className="error">{errors.name.message}</span>}
          </div>

          <div className="form-group">
            <label>Логин:</label>
            <input
              {...register('username', { 
                required: 'Логин обязателен',
                minLength: { value: 3, message: 'Минимум 3 символа' }
              })}
            />
            {errors.username && <span className="error">{errors.username.message}</span>}
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              {...register('email', { 
                required: 'Email обязателен',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Некорректный email адрес'
                }
              })}
            />
            {errors.email && <span className="error">{errors.email.message}</span>}
          </div>
          
          <div className="form-group">
            <label>Новый пароль (оставьте пустым, если не меняется):</label>
            <input
              type="password"
              {...register('password', { 
                minLength: { value: 6, message: 'Минимум 6 символов' }
              })}
              placeholder="Оставьте пустым, если не меняете пароль"
            />
            {errors.password && <span className="error">{errors.password.message}</span>}
          </div>

          {password && (
            <div className="form-group">
              <label>Подтвердите новый пароль:</label>
              <input
                type="password"
                {...register('confirmPassword', { 
                  validate: value => value === password || 'Пароли не совпадают'
                })}
              />
              {errors.confirmPassword && <span className="error">{errors.confirmPassword.message}</span>}
            </div>
          )}

          <div className="form-actions">
            <button 
              type="submit" 
              disabled={loading}
              className="submit-btn"
            >
              {loading ? 'Сохранение...' : 'Сохранить'}
            </button>
            <button 
              type="button" 
              onClick={onClose}
              className="cancel-btn"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfileForm;