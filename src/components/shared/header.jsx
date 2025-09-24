import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { AccountCircleRounded } from '@mui/icons-material';
import { HEADER_HEIGHT, users } from '../../utils/constant';
import { Box, Button, Stack } from '@mui/material';
import UserPopover from './UserPopover';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const currentUser = users[0];
  const fullName = `${currentUser.firstname} ${currentUser.lastname}`
  const email = currentUser.email
  const role = currentUser.role

  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const pop = Boolean(anchorEl);
  const id = pop ? 'simple-popover' : undefined;

  const handleLogout = () => {
    navigate("")
  }

  return (
    <>
      <AppBar position="fixed" elevation={2} sx={{height: HEADER_HEIGHT, backgroundColor: '#fff'}}>
        <Toolbar>
           <Typography variant="h6" fontWeight={600} component="div" color='#347433' sx={{ flexGrow: 1 }}>
             SPC APPOINTMENT SYSTEM
           </Typography>

          <Stack 
            direction={'row'} 
            onClick={handleClick}
            // onClick={() => console.log(users)}
            sx={{
              display: 'flex', 
              alignItems: 'center', 
              mr: {xs: 'none', md: '5'},
              px: 1,
              cursor: 'pointer',
              '&:hover': {  
                // example hover effect
                backgroundColor: 'rgba(0, 0, 0, 0.04)'
              }
            }}>
            <IconButton
              size="large"
              edge="start"
              aria-label="menu"
            >
              <AccountCircleRounded sx={{fontSize: 35, color: '#347433' }} />
            </IconButton>
            <Stack direction={'column'} sx={{display: {xs: 'none', md: 'flex'}}}>
              <Typography variant='body2' color='black'>{fullName}</Typography>
              <Typography variant='caption' color='black'>{email}</Typography>
            </Stack>
          </Stack>
        </Toolbar>
      </AppBar>

      <UserPopover
        id={id}
        open={pop}
        anchorEl={anchorEl}
        handleClose={handleClose}
        Content={
          <>
            <Box sx={{
              width: 200,
              p: 1
            }}>
              <Stack direction={'column'} sx={{textAlign: 'center', pb: 1}}>
                <Typography variant='body1' color='black'>{fullName}</Typography>
                <Typography variant='caption' color='black'>{email}</Typography>
                <Typography variant='caption' color='black'>{role}</Typography>
              </Stack>
              <Button 
              fullWidth 
              variant='contained' 
              color='error'
              onClick={handleLogout}
              >
                Logout
              </Button>
            </Box>
          </>
        }
      />
    </>
  );
}