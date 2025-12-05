import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import { useSelector } from 'react-redux';
import { lightTheme, darkTheme } from '../themes/themes';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import FeedbackForm from './Feedback/FeedbackForm';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const { darkMode } = useSelector(state => state.auth);

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const handleFeedbackOpen = () => {
    setFeedbackOpen(true);
  };

  const handleFeedbackClose = () => {
    setFeedbackOpen(false);
  };

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header onMenuToggle={handleMenuToggle} />
        <Sidebar 
          open={sidebarOpen} 
          onClose={handleSidebarClose}
          onFeedbackOpen={handleFeedbackOpen}
        />
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          {children}
          {feedbackOpen && (
            <div className="modal-overlay">
                <div className="modal-content">
                    <FeedbackForm 
                onSuccess={() => {
            setFeedbackOpen(false);
            // Можно добавить обновление списка отзывов
            }}
        onClose={() => setFeedbackOpen(false)}
        compact
      />
    </div>
  </div>
)}
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
    
  );
};

export default Layout;