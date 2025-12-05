import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import UserProfile from '../components/UserProfile';

const ProfilePage = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Профиль пользователя
        </Typography>
        <UserProfile />
      </Box>
    </Container>
  );
};

export default ProfilePage;