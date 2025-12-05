import React, { useEffect } from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';

const LabsPage = () => {
  const [currentLab, setCurrentLab] = React.useState(0);

  const labContents = [
    {
      title: "Лабораторная работа 1",
      description: "Изучение базовых компонентов React и создание первого приложения"
    },
    {
      title: "Лабораторная работа 2", 
      description: "Работа с состоянием компонентов и обработка событий"
    },
    {
      title: "Лабораторная работа 3",
      description: "Взаимодействие с API и асинхронные операции"
    },
    {
      title: "Лабораторная работа 4",
      description: "Управление состоянием приложения с помощью Redux"
    },
    {
      title: "Лабораторная работа 5",
      description: "Маршрутизация и навигация в React-приложении"
    },
    {
      title: "Лабораторная работа 6", 
      description: "Создание системы аутентификации и авторизации"
    },
    {
      title: "Лабораторная работа 7",
      description: "Разработка адаптивного интерфейса с использованием Material-UI"
    }
  ];

  // При загрузке страницы читаем сохраненный номер лабораторной
  useEffect(() => {
    const savedLab = localStorage.getItem('currentLab');
    if (savedLab) {
      setCurrentLab(parseInt(savedLab));
    }
  }, []);

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Лабораторные работы
        </Typography>

        {/* Убраны Tabs - навигация больше не отображается */}

        <Paper sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom color="primary">
            {labContents[currentLab].title}
          </Typography>
          <Typography variant="body1">
            {labContents[currentLab].description}
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
};

export default LabsPage;