import { Box, Stack, Typography, Drawer, Divider, useTheme, useMediaQuery } from '@mui/material';

export default function AppointmentInfo({ open, onClose, actionbutton, title, content }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // detect mobile

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box
        sx={{
          width: isMobile ? '80vw' : 500,  // 100% width on mobile, 500px on desktop
          maxWidth: isMobile ? '100vw' : 'none',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          p: 2,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <Typography variant="h6">{title}</Typography>
        </Box>
        <Divider />
        <Box sx={{ flexGrow: 1 }}>
          <Stack spacing={2}>{content}</Stack>
        </Box>
        <Divider />
        <Box sx={{ mt: 2 }}>
          <Stack direction="row" spacing={2} justifyContent="flex-end">
            {actionbutton}
          </Stack>
        </Box>
      </Box>
    </Drawer>
  );
}
