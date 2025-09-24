import { useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, IconButton, Paper, Stack, TextField, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DialogFrame from '../components/shared/Dialog';
import { papers, users, accordionData } from '../utils/constant';
import Footer from '../components/ui/Footer';
import { AccountCircleRounded } from '@mui/icons-material';
import ClientHeader from '../components/ui/ClientHeader';
import UserPopover from '../components/shared/UserPopover';
import { useNavigate } from 'react-router-dom';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { MobileDateTimePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

const isWeekend = (date) => {
  const day = date.day();
  return day === 0 || day === 6; // Sunday is 0, Saturday is 6
};

const ClientPage = () => {
  const [dialogTitle, setDialogTitle] = useState('');
  const [open, setOpen] = useState(false);
  const [openAppointments, setOpenAppointments] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  
  const currentUser = users[1];
  const fullName = `${currentUser.firstname} ${currentUser.lastname}`
  const email = currentUser.email
  const role = currentUser.role

  const isEven = papers.length % 2 === 0;

  const handleClickOpen = (title) => {
    setDialogTitle(title);
    setOpen(true);
  };

  const handleOpenAppointments = (title) => {
    setOpenAppointments(true);
  };
  const handleClose = () => {
    setOpen(false);
    setOpenAppointments(false);
    setAnchorEl(null);
  };


  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const pop = Boolean(anchorEl);
  const id = pop ? 'simple-popover' : undefined;

  const handleLogout = () => {
    navigate("/")
  }

  const today = dayjs();
  const oneMonthFromNow = dayjs().add(1, 'month');
  const minTime = dayjs().hour(8).minute(0);   // 8:00 AM
  const maxTime = dayjs().hour(16).minute(0);  // 4:00 PM

  return (
    <>
      <ClientHeader
        action={
          <Stack 
            direction={'row'} 
            onClick={handleClick}
            sx={{
              width: 250,
              display: 'flex', 
              justifyContent: 'center',
              alignItems: 'center', 
              bgcolor: '#dcefdcff',
              borderRadius: 2,
              cursor: 'pointer'
            }}>
            <IconButton
              size="large"
              edge="start"
              aria-label="menu"
            >
              <AccountCircleRounded sx={{fontSize: 35, color: '#347433' }} />
            </IconButton>
            <Stack direction={'column'} sx={{display: 'flex'}}>
              <Typography variant='body2' color='black'>{fullName}</Typography>
              <Typography variant='caption' color='black'>{email}</Typography>
            </Stack>
          </Stack>
        }
      />

      <Box
        sx={{
          display: { xs: 'flex', md: 'grid' },
          p: { xs: 1, md: 5 },
          py: {xs: 3},
          gap: { xs: 1, md: 3 },
          flexDirection: {
            xs: 'column',
            md: 'row',
          },
          gridTemplateColumns: {
            md: isEven ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
          },
          bgcolor: '#fff'
        }}
      >
        {papers.map(({ id, icon, title, subTitle }) => (
          <Paper
            elevation={3}
            onClick={() => handleClickOpen(title)}
            key={id}
            sx={{
              display: 'grid',
              placeItems: 'center',
              bgcolor: '#dcefdcff',
              boxSizing: 'border-box',
              px: 5,
              width: {
                xs: '100%',
                md: '100%',
              },
              height: {
                xs: 200,
                md: 300,
              },
              cursor: 'pointer',
            }}
          >
            <Stack direction={'column'} gap={1} sx={{textAlign: 'center'}}>
              <Box>{icon}</Box>
              <Typography variant="h6" fontWeight={600} gutterBottom>{title}</Typography>
              <Typography variant="body2">{subTitle}</Typography>
            </Stack>
          </Paper>
        ))}
      </Box>
      <Footer/>

      <DialogFrame 
        open={open} 
        handleClose={handleClose}
        title={dialogTitle}
        dialogContent={
          <>
          <Typography variant='body2'>
            Basic Info
          </Typography>

            <Stack direction={{xs: 'column', md:'row'}} gap={1} sx={{mb: 1}}>            
                <TextField
                  placeholder="First name"
                  fullWidth
                  sx={{
                    '& input': {
                      textTransform: 'uppercase',
                    },
                  }}
                />
                <TextField
                  placeholder="Middle name"
                  fullWidth
                  sx={{
                    '& input': {
                      textTransform: 'uppercase',
                    },
                  }}
                />
                <TextField
                  placeholder="Last name"
                  fullWidth
                  sx={{
                    '& input': {
                      textTransform: 'uppercase',
                    },
                  }}
                />
            </Stack>

            <TextField
              placeholder="Address"
              fullWidth
              sx={{
                '& input': {
                  textTransform: 'uppercase',
                },
              }}
            />

          <Typography variant='body2' sx={{pt: 2}}>
            Provide Purpose and Description
          </Typography>

            <Stack gap={1} fullWidth>            
                <TextField
                  placeholder="Purpose"
                  fullWidth
                  sx={{
                    '& input': {
                      textTransform: 'uppercase',
                    },
                  }}
                />
                <TextField
                  placeholder="Description"
                  fullWidth
                  multiline
                  minRows={5} // Adjust to get roughly 500px height depending on font size
                />
            </Stack>

          <Typography variant='body2' sx={{pt: 2}}>
            Pick Date and time
          </Typography>

            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <Stack gap={1} sx={{py: 1}}>
                <MobileDateTimePicker 
                  label="Start Date and Time" 
                  // defaultValue={today}
                  shouldDisableDate={isWeekend}
                  minDate={today}
                  maxDate={oneMonthFromNow}
                  minTime={minTime} // 8:00 AM
                  maxTime={maxTime} // 4:00 PM
                />

                {/* <MobileDateTimePicker 
                  label="End Date and Time" 
                  defaultValue={today}
                  shouldDisableDate={isWeekend}
                  minDate={today}
                  maxDate={oneMonthFromNow}
                  /> */}
                </Stack>
            </LocalizationProvider>
          </>
        }
        actionButton={
          <>
            <Button color='error' autoFocus onClick={handleClose}>
              Cancel
            </Button>
            <Button color='success' autoFocus onClick={handleClose}>
              Submit
            </Button>
          </>
        }
      />

      <DialogFrame 
        open={openAppointments} 
        handleClose={handleClose}
        title={'View Appointments'}
        dialogContent={
          <>
          <Typography variant='body2'>
            Recent appointments
          </Typography>
          <br />
          {accordionData.map((item, index) => (
          <Accordion key={index} sx={{minHeight: 50, mb: 1}}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1-content"
              id="panel1-header"
            >
              <Stack>
              <Typography variant='body1'>{item.title}</Typography>
              <Typography variant='caption' color='grey'>{item.Building}</Typography>
              </Stack>
            </AccordionSummary>
            <AccordionDetails sx={{bgcolor: '#3474333d'}}>
              <Typography variant='body1'>{item.starttime}</Typography>
              <Typography variant='body1'>{item.endtime}</Typography>
              <Typography variant='caption'>
                {item.description}
              </Typography>
            </AccordionDetails>
          </Accordion>
          ))}
          </>
        }
        actionButton={
          <>
            <Button color='error' autoFocus onClick={handleClose}>
              Cancel
            </Button>
          </>
        }
      />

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
              <Stack direction={'column'} gap={1}>
                <Button 
                fullWidth 
                variant='outlined' 
                onClick={handleOpenAppointments}
                // onClick={() => alert('View Appointments clicked')}
                >
                  View Appointments
                </Button>
                <Button 
                fullWidth 
                variant='contained' 
                color='error'
                onClick={handleLogout}
                >
                  Logout
                </Button>
              </Stack>
            </Box>
          </>
        }
      />
    </>
  )
}

export default ClientPage