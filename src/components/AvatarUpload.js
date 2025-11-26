import React, { useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateAvatar } from '../store/authSlice';

const AvatarUpload = () => {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const fileInputRef = useRef(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = useCallback((event) => {
    const file = event.target.files[0];
    if (file) {
      // Проверяем тип файла
      if (!file.type.startsWith('image/')) {
        alert('Пожалуйста, выберите изображение');
        return;
      }

      // Проверяем размер файла (максимум 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('Размер файла не должен превышать 2MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        // Сохраняем base64 строку
        dispatch(updateAvatar(e.target.result));
      };
      reader.readAsDataURL(file);
    }
  }, [dispatch]);

  const handleRemoveAvatar = useCallback(() => {
    if (window.confirm('Удалить аватарку?')) {
      dispatch(updateAvatar(null));
    }
  }, [dispatch]);

  return (
    <div className="avatar-upload">
      <div className="avatar-preview" onClick={handleAvatarClick}>
        {user?.avatar ? (
          <img src={user.avatar} alt="Аватар" className="avatar-image" />
        ) : (
          <div className="avatar-placeholder">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
        )}
        <div className="avatar-overlay">
          <span>✎</span>
        </div>
      </div>
      
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        style={{ display: 'none' }}
      />
      
      {user?.avatar && (
        <button 
          onClick={handleRemoveAvatar}
          className="remove-avatar-btn"
        >
          Удалить аватар
        </button>
      )}
      
      <p className="avatar-hint">Нажмите на аватар для загрузки</p>
    </div>
  );
};

export default AvatarUpload;