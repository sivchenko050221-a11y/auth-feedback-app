import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import AvatarUpload from './AvatarUpload';
import EditProfileForm from './EditProfileForm';

const UserProfile = () => {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const [showEditForm, setShowEditForm] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="user-profile">
      <div className="profile-info">
        <AvatarUpload />
        <div className="user-details">
          <span className="user-name">Привет, {user?.name}!</span>
          <span className="user-login">@{user?.username}</span>
          <span className="user-email">{user?.email}</span>
        </div>
      </div>

      <div className="profile-actions">
        <button 
          onClick={() => setShowEditForm(true)}
          className="edit-profile-btn"
        >
          Редактировать профиль
        </button>
        <button 
          onClick={handleLogout}
          className="logout-btn"
        >
          Выйти
        </button>
      </div>

      {showEditForm && (
        <EditProfileForm 
          onClose={() => setShowEditForm(false)}
        />
      )}
    </div>
  );
};

export default UserProfile;