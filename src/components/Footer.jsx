import { Box, Typography, IconButton, Stack } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        px: { xs: 3, md: 6 },
        borderTop: '1px solid rgba(201,169,110,0.1)',
        textAlign: 'center',
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 300,
          letterSpacing: '0.15em',
          fontSize: '0.9rem',
          mb: 2,
          color: 'primary.main',
        }}
      >
        LENS & LIGHT
      </Typography>
      <Stack direction="row" justifyContent="center" spacing={1} sx={{ mb: 3 }}>
        <IconButton size="small" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
          <InstagramIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
          <TwitterIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
          <EmailOutlinedIcon fontSize="small" />
        </IconButton>
      </Stack>
      <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
        © {new Date().getFullYear()} BLUESQUARE FILMS. ALL RIGHTS RESERVED.
      </Typography>
    </Box>
  );
}
