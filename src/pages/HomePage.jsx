import { Box, Typography, Container } from '@mui/material';
import HeroSection from '../components/HeroSection';
import AlbumGrid from '../components/AlbumGrid';
import albums from '../data/albums';

export default function HomePage() {
  const featured = albums.slice(0, 4);

  return (
    <Box>
      <HeroSection />

      {/* Featured Albums Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: 6 } }}>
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
              Selected Work
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '1.8rem', md: '2.5rem' },
                fontWeight: 200,
                color: 'text.primary',
              }}
            >
              Featured Albums
            </Typography>
          </Box>
          <AlbumGrid albums={featured} />
        </Container>
      </Box>

      {/* Quote Section */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          px: 3,
          textAlign: 'center',
          borderTop: '1px solid rgba(201,169,110,0.08)',
          borderBottom: '1px solid rgba(201,169,110,0.08)',
        }}
      >
        <Container maxWidth="sm">
          <Typography
            variant="h4"
            sx={{
              fontWeight: 200,
              fontStyle: 'italic',
              lineHeight: 1.6,
              color: 'text.secondary',
              fontSize: { xs: '1.1rem', md: '1.4rem' },
            }}
          >
            "Photography is the story I fail to put into words."
          </Typography>
          <Typography
            variant="overline"
            sx={{
              display: 'block',
              mt: 3,
              color: 'primary.main',
              fontSize: '0.6rem',
              letterSpacing: '0.25em',
            }}
          >
            — Destin Sparks
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
