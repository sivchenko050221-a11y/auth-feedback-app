import React from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    Box,
    Button,
    useMediaQuery,
} from '@mui/material';
import {
    Menu as MenuIcon,
    Brightness4,
    Brightness7,
    AccountCircle,
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../store/authSlice';
import { logout } from '../store/authSlice';

const Header = ({ onMenuToggle }) => {
    const dispatch = useDispatch();
    const { darkMode, user } = useSelector(state => state.auth);
    const isMobile = useMediaQuery('(max-width:768px)');
    const location = useLocation();

    const handleThemeToggle = () => {
        dispatch(toggleTheme());
    };

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <AppBar position="static" className="header-gradient">
            <Toolbar>
                {/* Кнопка меню должна быть ВСЕГДА, а не только в мобильной версии! */}
                <IconButton
                    edge="start"
                    color="inherit"
                    onClick={onMenuToggle}
                    sx={{ mr: 2 }}
                >
                    <MenuIcon />
                </IconButton>
                
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    Лабораторные работы
                </Typography>
                
                {/* Навигация для десктопа */}
                {!isMobile && (
                    <Box sx={{ display: 'flex', gap: 2, mr: 2 }}>
                        <Button 
                            color="inherit" 
                            component={Link} 
                            to="/"
                            sx={{ 
                                fontWeight: location.pathname === '/' ? 'bold' : 'normal',
                                borderBottom: location.pathname === '/' ? '2px solid white' : 'none'
                            }}
                        >
                            Главная
                        </Button>
                        <Button 
                            color="inherit" 
                            component={Link} 
                            to="/about"
                            sx={{ 
                                fontWeight: location.pathname === '/about' ? 'bold' : 'normal',
                                borderBottom: location.pathname === '/about' ? '2px solid white' : 'none'
                            }}
                        >
                            О себе
                        </Button>
                        <Button 
                            color="inherit" 
                            component={Link} 
                            to="/profile"
                            sx={{ 
                                fontWeight: location.pathname === '/profile' ? 'bold' : 'normal',
                                borderBottom: location.pathname === '/profile' ? '2px solid white' : 'none'
                            }}
                        >
                            Профиль
                        </Button>
                    </Box>
                )}

                <IconButton color="inherit" onClick={handleThemeToggle}>
                    {darkMode ? <Brightness7 /> : <Brightness4 />}
                </IconButton>
                
                <Box sx={{ display: 'flex', alignItems: 'center', ml: 2 }}>
                    <AccountCircle sx={{ mr: 1 }} />
                    <Typography variant="body2">
                        {user?.name}
                    </Typography>
                    <Button color="inherit" onClick={handleLogout} sx={{ ml: 2 }}>
                        Выйти
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;