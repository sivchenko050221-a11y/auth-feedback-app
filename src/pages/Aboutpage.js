import React from 'react';
import { Container, Typography, Box, Paper, Avatar } from '@mui/material';

const AboutPage = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          О себе
        </Typography>
        
        <Paper sx={{ p: 4, mt: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar
              sx={{ width: 100, height: 100, mr: 3 }}
              src="/avatar.jpg"
            />
            <Box>
              <Typography variant="h5" gutterBottom>
                Ваше Имя
              </Typography>
              <Typography variant="body1" color="textSecondary">
                Студент
              </Typography>
            </Box>
          </Box>
          
          <Typography variant="body1" paragraph>
            Информация о вас, ваших навыках и интересах.
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
};

export default AboutPage;