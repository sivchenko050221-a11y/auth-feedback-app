import React from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';
import FeedbackList from '../components/Feedback/FeedbackList';

const HomePage = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Отзывы пользователей
        </Typography>
        <Paper sx={{ p: 3, mt: 3 }}>
          <FeedbackList />
        </Paper>
      </Box>
    </Container>
  );
};

export default HomePage;