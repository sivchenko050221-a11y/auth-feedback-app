import React from 'react';
import {
  Box,
  Typography,
  Container,
  AppBar,
  Toolbar,
} from '@mui/material';

const Footer = () => {
  return (
    <AppBar 
      position="static" 
      component="footer"
      sx={{ 
        top: 'auto', 
        bottom: 0,
        mt: 2 
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'center' }}>
          <Typography variant="body2">
            © 2025 Лабораторные работы
          </Typography>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Footer;