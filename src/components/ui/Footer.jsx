import { Box, Stack, Typography } from "@mui/material"
import logo from '../../assets/seal.png';
import { Facebook, LinkedIn, Twitter } from '@mui/icons-material';

const Footer = () => {
  return (
<Box
      component="footer"
      sx={{
        display: 'flex',
        borderTop: '1px solid #347433',
        gap: 1,
        bgcolor: '#fff',
        color: 'white',
        flexDirection: {
          xs: 'column',
          md: 'row',
        },
        textAlign: {
          xs: 'center',
          md: 'left',
        },
      }}
    >
      <Box sx={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        height: {
          xs: 200,
          md: 300
        },
        boxSizing: 'border-box',
        px: 5
      }}>
        <Box sx={{textAlign: 'center', color: 'black'}}>
          <Box sx={{display: 'flex', justifyContent: 'center' }}>
            <img src={logo} alt="Your Company Logo" style={{ height: 90, marginBottom: 8 }} />
          </Box>
          <Typography variant="h6" fontWeight={600}>
            Republic of the Philippines
          </Typography>
          <Typography variant="body2">
            All content is in the public domain unless otherwise stated
          </Typography>
        </Box>
      </Box>

      <Box sx={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        height: {
          xs: 150,
          md: 300
        },
        boxSizing: 'border-box',
        px: 5
      }}>
        <Box sx={{textAlign: 'center', color: 'black'}}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            About GOV.PH
          </Typography>
          <Typography variant="body2">
            Learn about the Philippine government, its structure, how government works and people behind it.
          </Typography>
        </Box>
      </Box>

      <Box sx={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        height: {
          xs: 150,
          md: 300
        },
        boxSizing: 'border-box',
        px: 5
      }}>
        <Box sx={{textAlign: 'center', color: 'black'}}>
            <Typography variant="h6" gutterBottom>
              Contact Us
            </Typography>
            <Typography variant="body2">Email: SanPabloCityLGU@example.com</Typography>
            <Typography variant="body2">Phone: +63 9522 567 890</Typography>
            <Box sx={{ mt: 1, display: 'flex', gap: 2, justifyContent: 'center'}}>
              <Facebook />
              <Twitter />
              <LinkedIn />
            </Box>
          </Box>
      </Box>

      <Box sx={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        height: {
          xs: 250,
          md: 300
        },
        boxSizing: 'border-box',
        px: 5
      }}>
        <Box sx={{textAlign: 'center', color: 'black'}}>
          <Typography variant="h6" fontWeight={600}>
            Government Links
          </Typography>
          <Stack direction={'column'} gap={1} sx={{fontStyle:'unset'}}>
            <a href="https://op-proper.gov.ph/" style={{ color: '#0d5b0cff', textDecoration: 'none', fontSize: 15 }}>• Office of the President</a>
            <a href="https://www.ovp.gov.ph/" style={{ color: '#0d5b0cff', textDecoration: 'none', fontSize: 15 }}>• Office of the Vice President</a>
            <a href="https://web.senate.gov.ph/" style={{ color: '#0d5b0cff', textDecoration: 'none', fontSize: 15 }}>• Senate of the Philippines</a>
            <a href="https://sc.judiciary.gov.ph/" style={{ color: '#0d5b0cff', textDecoration: 'none', fontSize: 15 }}>• Supreme Court</a>
            <a href="https://ca.judiciary.gov.ph/" style={{ color: '#0d5b0cff', textDecoration: 'none', fontSize: 15 }}>• Court of Appeals</a>
            <a href="https://sb.judiciary.gov.ph/" style={{ color: '#0d5b0cff', textDecoration: 'none', fontSize: 15 }}>• Sandiganbayan</a>
          </Stack>
        </Box>
      </Box>
    </Box>
  )
}

export default Footer