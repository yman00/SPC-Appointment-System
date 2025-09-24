import React from 'react'
import { AccountCircleRounded } from '@mui/icons-material'
import { Box, IconButton, Stack, Typography } from '@mui/material'
import BG from '../../assets/loading-bg.jpg';


const ClientHeader = ({action}) => {
  return (
    <Box sx={{
      display: 'flex',
      width: '100%',
      height: {xs: '60vh', md: '75vh'},
      alignItems: 'center',
      boxSizing: 'border-box',
      px: '10%',
      color: 'white', 
      backgroundImage: `linear-gradient(rgba(70, 129, 69, 0.33), rgba(70, 129, 69, 0.56)), url(${BG})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}>
      <Stack 
      direction={'column'}
      gap={1}
      >
        <Typography variant='h6'>WELCOME!</Typography>
        <Typography variant='h4' fontWeight={600}>SPC APPOINTMENT SYSTEM</Typography>
        <Typography
          variant="body1"
          sx={{
            fontSize: {
              xs: '0.875rem', // equivalent to body2
              md: '1rem'      // equivalent to body1
            }
          }}
        >
          Streamlining your scheduling experience — fast, easy, and hassle-free.
        </Typography>
        <br />
        {action}
      </Stack>
    </Box>
  )
}

export default ClientHeader