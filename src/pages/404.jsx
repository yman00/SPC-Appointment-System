import { Box, Stack, Typography } from '@mui/material'
import React from 'react'

const PageNotFound = () => {
  return (
    <Box sx={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        height: '100vh'
    }}>
        <Stack sx={{
            textAlign: 'center'
        }}>
        <Typography variant='h1'>404</Typography>
        <Typography>Page Not Found</Typography>
        </Stack>
    </Box>
  )
}

export default PageNotFound