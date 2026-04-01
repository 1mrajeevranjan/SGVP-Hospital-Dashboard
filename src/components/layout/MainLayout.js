import React, { useState } from 'react';
import { Box, useMediaQuery, useTheme, IconButton, Drawer } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import HealthinkHeader from './HealthinkHeader';
import Sidebar from './Sidebar';

const MainLayout = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawerWidth = 280;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F7F8FA' }}>
      {/* Mobile menu button */}
      {isMobile && (
        <IconButton
          onClick={handleDrawerToggle}
          sx={{ 
            position: 'fixed', 
            top: 20, 
            left: 20, 
            zIndex: 1300,
            backgroundColor: '#2B52FF',
            color: 'white',
            '&:hover': {
              backgroundColor: '#1e42dd',
            }
          }}
        >
          <MenuIcon />
        </IconButton>
      )}

      {/* Main Sidebar */}
      {!isMobile && (
        <Box sx={{ 
          width: drawerWidth, 
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto'
        }}>
          <Sidebar />
        </Box>
      )}

      {/* Mobile Drawer */}
      {isMobile && (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              backgroundColor: '#FFFFFF',
            },
          }}
        >
          <Sidebar />
        </Drawer>
      )}

      {/* Main content area */}
      <Box sx={{ 
        flexGrow: 1, 
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        p: { xs: 2, sm: 3 },
        gap: 3
      }}>
        <HealthinkHeader />
        <Box sx={{ flexGrow: 1 }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;