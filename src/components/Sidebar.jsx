import React from 'react';
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, styled, Typography } from '@mui/material';
import { Description, History, QueryStats, Settings, Dashboard } from '@mui/icons-material';
import { motion } from 'framer-motion';

const SidebarContainer = styled(Box)(({ theme }) => ({
  width: '280px',
  height: '100vh',
  position: 'fixed',
  background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
  borderRight: `1px solid rgba(255, 255, 255, 0.1)`,
  padding: '1rem 0',
  backdropFilter: 'blur(10px)',
  boxShadow: '4px 0 20px rgba(0, 0, 0, 0.3)',
  [theme.breakpoints.down('md')]: {
    width: '100%',
    height: 'auto',
    position: 'relative',
    borderRight: 'none',
    borderBottom: `1px solid rgba(255, 255, 255, 0.1)`,
  },
}));

const LogoSection = styled(Box)(({ theme }) => ({
  padding: '0 1.5rem',
  marginBottom: '2rem',
  borderBottom: `1px solid rgba(255, 255, 255, 0.1)`,
  paddingBottom: '1.5rem',
}));

const MenuItem = styled(ListItemButton)(({ theme, active }) => ({
  margin: '0.25rem 1rem',
  borderRadius: '12px',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: active 
      ? 'linear-gradient(90deg, rgba(0, 255, 170, 0.1) 0%, rgba(0, 136, 255, 0.05) 100%)'
      : 'transparent',
    opacity: active ? 1 : 0,
    transition: 'opacity 0.3s ease',
  },
  '&:hover': {
    backgroundColor: active 
      ? 'rgba(0, 255, 170, 0.15)' 
      : 'rgba(255, 255, 255, 0.05)',
    transform: 'translateX(4px)',
    '&::before': {
      opacity: active ? 1 : 0.3,
    },
  },
  '&.Mui-selected': {
    backgroundColor: 'rgba(0, 255, 170, 0.1)',
    borderLeft: '3px solid #00ffaa',
    '&:hover': {
      backgroundColor: 'rgba(0, 255, 170, 0.2)',
    },
  },
}));

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'upload', label: 'Upload Documents', icon: <Description />, description: 'Process new documents' },
    { id: 'status', label: 'Processing Status', icon: <QueryStats />, description: 'Monitor AI processing' },
    { id: 'history', label: 'History', icon: <History />, description: 'View processed documents' },
  ];

  return (
    <SidebarContainer>
      <LogoSection>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Typography 
            variant="h4" 
            sx={{ 
              color: 'white', 
              margin: 0,
              background: 'linear-gradient(45deg, #00ffaa, #0088ff)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 800,
              letterSpacing: '1px',
            }}
          >
            ATLAS 
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.6)', 
              margin: '0.5rem 0 0 0',
              fontWeight: 300,
              letterSpacing: '0.5px',
            }}
          >
            Advanced Text Learning & Analysis System
          </Typography>
        </motion.div>
      </LogoSection>
      
      <List sx={{ padding: '0 0.5rem' }}>
        {menuItems.map((item, index) => (
          <ListItem key={item.id} disablePadding>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              style={{ width: '100%' }}
            >
              <MenuItem
                selected={activeTab === item.id}
                onClick={() => setActiveTab(item.id)}
                active={activeTab === item.id}
                sx={{
                  '& .MuiListItemIcon-root': {
                    color: activeTab === item.id ? '#00ffaa' : 'rgba(255, 255, 255, 0.7)',
                    transition: 'color 0.3s ease',
                  },
                  '& .MuiListItemText-primary': {
                    color: activeTab === item.id ? 'white' : 'rgba(255, 255, 255, 0.9)',
                    fontWeight: activeTab === item.id ? 600 : 400,
                    transition: 'all 0.3s ease',
                  },
                  '& .MuiListItemText-secondary': {
                    color: activeTab === item.id ? 'rgba(255, 255, 255, 0.7)' : 'rgba(255, 255, 255, 0.5)',
                    fontSize: '0.75rem',
                    transition: 'color 0.3s ease',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: '40px' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.label} 
                  secondary={item.description}
                  primaryTypographyProps={{
                    variant: 'body1',
                    sx: { fontWeight: activeTab === item.id ? 600 : 400 }
                  }}
                  secondaryTypographyProps={{
                    variant: 'caption',
                    sx: { 
                      color: activeTab === item.id ? 'rgba(255, 255, 255, 0.7)' : 'rgba(255, 255, 255, 0.5)',
                      fontSize: '0.75rem',
                    }
                  }}
                />
              </MenuItem>
            </motion.div>
          </ListItem>
        ))}
      </List>
      
      {/* Footer Section */}
      <Box sx={{ 
        position: 'absolute', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        padding: '1rem 1.5rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        background: 'rgba(0, 0, 0, 0.2)',
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Typography 
            variant="caption" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.4)',
              display: 'block',
              textAlign: 'center',
              fontWeight: 300,
            }}
          >
            Powered by AI Technology
          </Typography>
          <Typography 
            variant="caption" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.3)',
              display: 'block',
              textAlign: 'center',
              marginTop: '0.25rem',
              fontWeight: 300,
            }}
          >
            v2.1.0
          </Typography>
        </motion.div>
      </Box>
    </SidebarContainer>
  );
};

export default Sidebar;