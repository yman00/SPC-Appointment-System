import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Table from '../components/shared/Table';
import AppointmentInfo from '../components/shared/Drawer';
import { Button, Divider, Stack } from '@mui/material';
import { Appointments } from '../utils/constant';
import Pie from '../components/ui/PieGraph';

const Tablepage = () => {
    const [selectedInfo, setSelectedInfo] = useState(null);
    const [openInfo, setOpenInfo] = useState(false);

    const handleOpenInfo = (rowData) => {
      const parsedData = {
        ...rowData,
        start: new Date(rowData.starttime),
        end: new Date(rowData.endtime),
      };

        setSelectedInfo(parsedData);
        setOpenInfo(true);
      };

    const handleClose = () => {
    setOpenInfo(false);
    };
    

  return (
    <>
      <Paper elevation={10} sx={{display: {xs: 'none', md:'flex'}, flexDirection: 'column', width: '50%', height: '100%', gap: 1, p: 1, mr: 1}}>
        <Box sx={{ px: 1 }}>
          <Typography variant='h6'>Dashboard</Typography>
          <Typography variant='caption' color='primary.sub'>
            Visualize key metrics and track performance in real time.
          </Typography>
        </Box>
        <Stack direction={'row'} gap={1} sx={{flex: 1}}>
          <Paper 
            sx={{
              display: 'flex',
              justifyContent: 'center',
              textAlign: 'center',
              flex: 1, 
              p: 1
            }}>
            <Stack direction={'column'} gap={1}>
            <Typography>count</Typography>
            <Typography variant='h3'>42</Typography>
            </Stack>
          </Paper>
          <Paper 
            sx={{
              display: 'flex',
              justifyContent: 'center',
              textAlign: 'center',
              flex: 1, 
              p: 1
            }}>
            <Stack direction={'column'} gap={1}>
            <Typography>count</Typography>
            <Typography variant='h3'>152</Typography>
            </Stack>
          </Paper>
        </Stack>
        <Paper sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          justifyContent: 'center',
          alignItems: 'center',
          p: 2,
          flex: 3
        }}>
          <Typography>Most visit building</Typography>
          <Pie/>
        </Paper>
      </Paper>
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
            <Typography variant='h6'>Table</Typography>
            <Typography variant='caption' color='primary.sub'>Records of list appointed schedules</Typography>
          </Box>
          <Table
              columns={columns}
              rows={Appointments}
              doubleClicked={(params) => handleOpenInfo(params.row)}
          />
      </Paper>

      <AppointmentInfo
        open={openInfo}
        onClose={handleClose}
        title={'SPC APPOINTMENT SYSTEM'}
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
            <Box sx={{display: 'flex', flex: 1, justifyContent: 'space-between'}}>
                <Button onClick={handleClose} color='error'>cancel</Button>
                <Stack direction={'row'} gap={1}>
                    <Button variant="contained" onClick={handleClose} color='error'>Reject</Button>
                    <Button variant="contained" color='success' onClick={handleClose}>
                        ACCEPT
                    </Button>
                </Stack>
            </Box>
            </>
          }
      />
    </>
  )
}

const dateToday = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});

export default Tablepage

const columns = [
  {
    field: 'fullName',
    headerName: 'Full name',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    flex: 1,
    valueGetter: (value, row) => `${row.firstname || ''} ${row.lastname || ''}`,
  }, 
  // {
  //   field: 'email',
  //   headerName: 'Email',
  //   flex: 1,
  //   editable: false,
  // },
  // {
  //   field: 'address',
  //   headerName: 'Address',
  //   flex: 1,
  //   editable: false,
  // },
  {
    field: 'purpose',
    headerName: 'Purpose',
    flex: 1,
    editable: false,
  },
  {
    field: 'starttime',
    headerName: 'Start Date & Time',
    flex: 1,
    editable: false,
  },
  {
    field: 'endtime',
    headerName: 'End Date & Time',
    flex: 1,
    editable: false,
  }, 
  {
    field: 'status',
    headerName: 'status',
    flex: .5,
    editable: false,
  }
];