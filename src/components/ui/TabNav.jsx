// src/components/Tab.js
import React from 'react';
import { Tabs, Tab } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';

const TabNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const routes = ['/calendar', '/appointments'];
  const currentTab = routes.findIndex((route) => location.pathname.includes(route));

  const handleChange = (event, newValue) => {
    navigate(routes[newValue]);
  };

  return (
    <Tabs
      value={currentTab === -1 ? 0 : currentTab}
      onChange={handleChange}
      sx={{
        '& .MuiTabs-indicator': {
          backgroundColor: '#347433', // Indicator color
        },
      }}
    >
      {/* <Tab
        label="Dashboard"
        sx={{
          p: 1,
          '&.Mui-selected': {
            color: '#347433', // Active tab text color
          },
        }}
      /> */}
      <Tab
        label="Calendar"
        sx={{
          px: 1,
          '&.Mui-selected': {
            color: '#347433',
          },
        }}
      />
      <Tab
        label="Appointments"
        sx={{
          p: 1,
          '&.Mui-selected': {
            color: '#347433',
          },
        }}
      />
    </Tabs>
  );
};

export default TabNav;
