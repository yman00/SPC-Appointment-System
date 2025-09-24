import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';

const Dashboard = () => {

  return (
    <>
    <Paper elevation={10} sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%', 
        height: '100%', 
        p: 1
        }}>
        <Box sx={{
          px: 1
        }}>
          <Typography variant='h6'>Dashboard</Typography>
          <Typography variant='caption' color='primary.sub'>Records of list appointed schedules</Typography>
        </Box>

    </Paper>
    </>
  )
}

export default Dashboard