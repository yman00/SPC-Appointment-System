import { useState, useEffect } from 'react';
import '../style/global.scss';
import {
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import Calendar from '../components/ui/FullCalendar';
import AppointmentInfo from '../components/shared/Drawer';
import dayjs from 'dayjs';
import { Appointments } from '../utils/constant';

const AppointmentCalendar = () => {
  const [events, setEvents] = useState([]);
  const [openInfo, setOpenInfo] = useState(false);
  const [selectedInfo, setSelectedInfo] = useState(null);

  // 🟢 Transform appointment data to calendar event format
  useEffect(() => {
    const transformed = Appointments
      .filter(appointment => appointment.status === 'active') // 🟡 Only active appointments
      .map(appointment => ({
        id: appointment.id,
        title: appointment.purpose,
        start: dayjs(appointment.starttime).toISOString(),
        end: dayjs(appointment.endtime).toISOString(),
        extendedProps: {
          description: appointment.description,
          purpose: appointment.purpose,
          office: appointment.office,
          email: appointment.email,
          firstname: appointment.firstname,
          lastname: appointment.lastname,
          address: appointment.address,
        }
      }));

    setEvents(transformed);
  }, []);

  // 🟢 Open drawer with selected event info
  const handleOpenInfo = (info) => {
    const event = info.event;
    setSelectedInfo({
      title: event.title,
      description: event.extendedProps.description,
      purpose: event.extendedProps.purpose,
      office: event.extendedProps.office,
        firstname: event.extendedProps.firstname,
        lastname: event.extendedProps.lastname,
      email: event.extendedProps.email,
      address: event.extendedProps.address,
      start: event.start,
      end: event.end
    });
    setOpenInfo(true);
  };

  // 🟢 Close drawer
  const handleClose = () => {
    setOpenInfo(false);
    setSelectedInfo(null);
  };

  return (
    <>
      <Paper elevation={10} sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        p: 1
      }}>
        <Box sx={{ px: 1 }}>
          <Typography variant='h6'>Appointment Calendar</Typography>
          <Typography variant='caption' color='primary.sub'>
            A tool to schedule and manage meetings, events, and tasks.
          </Typography>
        </Box>

        <br />

        {/* 🟢 Calendar component */}
        <Calendar
          events={events}
          eventClick={handleOpenInfo}
          validRange={{
            start: new Date().toISOString().split('T')[0],
            end: new Date(Date.now() + 31 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          }}
        />

        {/* 🟢 Appointment drawer */}
        <AppointmentInfo
          open={openInfo}
          onClose={handleClose}
          title={'APPOINTMENT OVERVIEW'}
          content={
            <Box display="flex" flexDirection="column" gap={2}>
              <Stack direction={'column'} gap={2} sx={{ py: 3 }}>
                <Stack>
                  <Typography variant='h6'>
                    {selectedInfo ? `${selectedInfo.firstname} ${selectedInfo.lastname}` : 'No Description'}
                  </Typography>
                  <Typography variant='body2'>
                      {selectedInfo?.email || 'No Description'}
                  </Typography>
                  <Typography variant='body2'>
                      {selectedInfo?.address || 'No Description'}
                  </Typography>
                </Stack>

                <Divider />

              <Typography variant='h6'>
                {selectedInfo?.office || 'No Title'}
              </Typography>

                <Typography variant='h4'>
                  {selectedInfo?.purpose || 'No Title'}
                </Typography>

                <Typography>
                  {selectedInfo?.start && selectedInfo?.end
                    ? `${new Date(selectedInfo.start).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })} - ${new Date(selectedInfo.end).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}`
                    : 'No date'}
                </Typography>

                <Typography variant='body2'>
                  {selectedInfo?.description || 'No Description'}
                </Typography>
              </Stack>

              <Divider />

              <Stack direction={'row'} sx={{ flex: 1, justifyContent: 'space-evenly' }}>
                <Stack>
                  <Typography>Start Time:</Typography>
                  <Typography variant='h6'>
                    {selectedInfo?.start
                      ? new Date(selectedInfo.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      : ''}
                  </Typography>
                </Stack>

                <Stack>
                  <Typography>End Time:</Typography>
                  <Typography variant='h6'>
                    {selectedInfo?.end
                      ? new Date(selectedInfo.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      : ''}
                  </Typography>
                </Stack>
              </Stack>
            </Box>
          }
          actionbutton={
            <>
                <Button onClick={handleClose} color='error'>cancel</Button>
            </>
          }
        />
      </Paper>
    </>
  );
};

export default AppointmentCalendar;
