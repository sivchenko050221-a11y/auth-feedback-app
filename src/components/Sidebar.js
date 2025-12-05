import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Divider,
  Typography,
  Box,
  IconButton,
} from '@mui/material';
import {
  Assignment as LabIcon,
  Feedback as FeedbackIcon,
  Close as CloseIcon,
} from '@mui/icons-material';

const Sidebar = ({ open, onClose, onFeedbackOpen }) => {
  const labWorks = [
    { text: 'Лабораторная работа 1', icon: <LabIcon />, labNumber: 0 },
    { text: 'Лабораторная работа 2', icon: <LabIcon />, labNumber: 1 },
    { text: 'Лабораторная работа 3', icon: <LabIcon />, labNumber: 2 },
    { text: 'Лабораторная работа 4', icon: <LabIcon />, labNumber: 3 },
    { text: 'Лабораторная работа 5', icon: <LabIcon />, labNumber: 4 },
    { text: 'Лабораторная работа 6', icon: <LabIcon />, labNumber: 5 },
    { text: 'Лабораторная работа 7', icon: <LabIcon />, labNumber: 6 },
  ];

  const handleLabClick = (labNumber) => {
    localStorage.setItem('currentLab', labNumber);
    onClose();
    window.location.href = '/labs';
  };

  const handleFeedbackClick = () => {
    onClose();
    if (onFeedbackOpen) {
      onFeedbackOpen(); // Проверяем, что функция существует
    } else {
      console.error('onFeedbackOpen function is not provided');
      // Альтернатива: открываем модальное окно напрямую
      window.location.href = '/feedback';
    }
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: 300,
          boxSizing: 'border-box',
        },
      }}
    >
      {/* Заголовок с кнопкой закрытия */}
      <Box sx={{ 
        p: 2, 
        bgcolor: 'primary.main', 
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Typography variant="h6" component="div">
          Лабораторные работы
        </Typography>
        <IconButton 
          color="inherit" 
          onClick={onClose}
          size="small"
        >
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Лабораторные работы */}
      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle1" fontWeight="bold" color="primary">
          Список лабораторных
        </Typography>
      </Box>
      
      <List sx={{ flexGrow: 1 }}>
        {labWorks.map((lab) => (
          <ListItem key={lab.text} disablePadding>
            <ListItemButton 
              onClick={() => handleLabClick(lab.labNumber)}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>{lab.icon}</ListItemIcon>
              <ListItemText 
                primary={lab.text} 
                primaryTypographyProps={{ fontSize: '0.9rem' }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider />

      {/* Быстрые действия - только обратная связь */}
      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={handleFeedbackClick}>
            <ListItemIcon><FeedbackIcon /></ListItemIcon>
            <ListItemText primary="Обратная связь" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;