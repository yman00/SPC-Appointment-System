import React, { useState } from 'react'
import Box from '@mui/material/Box'
import Header from '../components/shared/header'
import {Outlet} from 'react-router-dom'
import { Paper, Stack } from '@mui/material'
import { HEADER_HEIGHT } from '../utils/constant'
import TabNav from '../components/ui/TabNav'

const Layout = () => {

  return (
    <Box 
    sx={{
        display: 'flex', 
        flexDirection: 'column',
        width: '100%', 
        height: '100vh',
    }}>
        <Header/>
        <Box 
          sx={{
            width: '100%',
            mt: HEADER_HEIGHT,
            boxSizing:'border-box',
            px: 2 
          }}>
            <TabNav/>
        </Box>
        <Box 
        sx={{
            display: 'flex', 
            placeItems: 'center', 
            width: '100%',
            flexGrow: 1,
            boxSizing: 'border-box',
            px: 1,
            py: 2
        }}>
            <Outlet/>
        </Box>
    </Box>
  )
}

export default Layout