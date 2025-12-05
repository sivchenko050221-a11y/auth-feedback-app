import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import {
  Card,
  CardContent,
  Avatar,
  Typography,
  Button,
  Box,
  Chip,
  Stack
} from '@mui/material';
import { Edit as EditIcon } from '@mui/icons-material';
import EditProfileForm from './EditProfileForm';

const UserProfile = () => {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const [showEditForm, setShowEditForm] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', p: 2 }}>
      <Card 
        sx={{ 
          borderRadius: 2,
          boxShadow: 3
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Avatar 
              sx={{ 
                width: 100, 
                height: 100, 
                mx: 'auto',
                mb: 2,
                bgcolor: 'primary.main',
                fontSize: '2rem'
              }} 
              src={user?.avatar}
            >
              {user?.name?.charAt(0)}
            </Avatar>
            
            <Typography variant="h5" sx={{ mb: 1, fontWeight: 'bold' }}>
              {user?.name}
            </Typography>
            
            <Chip 
              label={`@${user?.username}`}
              size="small"
              sx={{ mb: 2 }}
            />
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Email: {user?.email}
          </Typography>

          <Stack spacing={2}>
            <Button 
              variant="contained"
              fullWidth
              startIcon={<EditIcon />}
              onClick={() => setShowEditForm(true)}
              sx={{ py: 1.5 }}
            >
              Редактировать профиль
            </Button>
            
            <Button 
              variant="outlined"
              fullWidth
              onClick={handleLogout}
              color="error"
              sx={{ py: 1.5 }}
            >
              Выйти
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {showEditForm && (
        <EditProfileForm onClose={() => setShowEditForm(false)} />
      )}
    </Box>
  );
};

export default UserProfile;