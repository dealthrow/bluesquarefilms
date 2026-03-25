import { useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { Box, Typography, Container, Button, Grid } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import albums from '../data/albums';
import Lightbox from '../components/Lightbox';

export default function AlbumDetailPage() {
  const { id } = useParams();
  const album = albums.find((a) => a.id === id);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (!album) {
    return (
      <Box sx={{ pt: 20, textAlign: 'center' }}>
        <Typography variant="h4" color="text.secondary">
          Album not found.
        </Typography>
        <Button component={RouterLink} to="/albums" sx={{ mt: 3 }}>
          Back to Albums
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ pt: { xs: 12, md: 14 }, pb: { xs: 8, md: 12 }, px: { xs: 2, md: 6 } }}>
      <Container maxWidth="lg" disableGutters>
        {/* Header */}
        <Box sx={{ mb: 6 }}>
          <Button
            component={RouterLink}
            to="/albums"
            startIcon={<ArrowBackIcon />}
            sx={{
              color: 'text.secondary',
              mb: 4,
              fontSize: '0.7rem',
              letterSpacing: '0.15em',
              '&:hover': { color: 'primary.main' },
            }}
          >
            All Albums
          </Button>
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
            {album.date} · {album.photos.length} Photos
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
            {album.title}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              maxWidth: 500,
              fontSize: '0.9rem',
            }}
          >
            {album.description}
          </Typography>
        </Box>

        {/* Photo Grid */}
        <Grid container spacing={0.5}>
          {album.photos.map((photo, index) => (
            <Grid key={photo.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Box
                onClick={() => setLightboxIndex(index)}
                sx={{
                  position: 'relative',
                  height: { xs: 260, sm: 300, md: photo.height || 380 },
                  overflow: 'hidden',
                  cursor: 'pointer',
                  '&:hover img': {
                    transform: 'scale(1.05)',
                    filter: 'brightness(0.7)',
                  },
                  '&:hover .photo-title': {
                    opacity: 1,
                    transform: 'translateY(0)',
                  },
                }}
              >
                <Box
                  component="img"
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                />
                <Box
                  className="photo-title"
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    p: 2,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    opacity: 0,
                    transform: 'translateY(8px)',
                    transition: 'all 0.4s ease',
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#fff',
                      fontSize: '0.8rem',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {photo.title}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          photos={album.photos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNext={() => setLightboxIndex((prev) => Math.min(prev + 1, album.photos.length - 1))}
          onPrev={() => setLightboxIndex((prev) => Math.max(prev - 1, 0))}
        />
      )}
    </Box>
  );
}
