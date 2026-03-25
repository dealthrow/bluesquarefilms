import { Box, Typography, Container } from '@mui/material';
import AlbumGrid from '../components/AlbumGrid';
import albums from '../data/albums';

export default function AlbumsPage() {
  return (
    <Box sx={{ pt: { xs: 12, md: 14 }, pb: { xs: 8, md: 12 }, px: { xs: 2, md: 6 } }}>
      <Container maxWidth="lg" disableGutters>
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography
            variant="overline"
            sx={{
              fontSize: '0.65rem',
              letterSpacing: '0.3em',
              color: 'primary.main',
              display: 'block',
              mb: 2,
            }}
          >
            Collections
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.8rem', md: '2.5rem' },
              fontWeight: 200,
              color: 'text.primary',
              mb: 2,
            }}
          >
            All Albums
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              maxWidth: 480,
              mx: 'auto',
              fontSize: '0.9rem',
            }}
          >
            Browse through curated collections of photography work spanning
            landscapes, portraits, architecture, and more.
          </Typography>
        </Box>
        <AlbumGrid albums={albums} />
      </Container>
    </Box>
  );
}
