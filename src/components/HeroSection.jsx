import { Box, Typography, Button, Container } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function HeroSection() {
  return (
    <Box
      sx={{
        position: 'relative',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Image */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.3)',
          transform: 'scale(1.05)',
          animation: 'heroZoom 20s ease-in-out infinite alternate',
          '@keyframes heroZoom': {
            '0%': { transform: 'scale(1.05)' },
            '100%': { transform: 'scale(1.15)' },
          },
        }}
      />

      {/* Gradient Overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(180deg, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0.1) 40%, rgba(10,10,10,0.6) 80%, rgba(10,10,10,1) 100%)
          `,
        }}
      />

      {/* Content */}
      <Container
        maxWidth="md"
        sx={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          animation: 'fadeUp 1.2s ease-out',
          '@keyframes fadeUp': {
            '0%': { opacity: 0, transform: 'translateY(40px)' },
            '100%': { opacity: 1, transform: 'translateY(0)' },
          },
        }}
      >
        <Typography
          variant="overline"
          sx={{
            fontSize: '0.7rem',
            letterSpacing: '0.3em',
            color: 'primary.main',
            mb: 3,
            display: 'block',
          }}
        >
          Bluesquare Films
        </Typography>
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
            fontWeight: 200,
            lineHeight: 1.1,
            mb: 3,
            color: 'text.primary',
          }}
        >
          Capturing Moments,
          <br />
          <Box
            component="span"
            sx={{ color: 'primary.main', fontStyle: 'italic', fontWeight: 300 }}
          >
            Creating Memories
          </Box>
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            maxWidth: 500,
            mx: 'auto',
            mb: 5,
            fontSize: '0.95rem',
          }}
        >
          A curated collection of moments frozen in time — from sweeping landscapes
          to intimate portraits.
        </Typography>
        <Button
          component={RouterLink}
          to="/albums"
          variant="outlined"
          endIcon={<ArrowForwardIcon />}
          sx={{
            color: 'primary.main',
            borderColor: 'primary.main',
            '&:hover': {
              backgroundColor: 'primary.main',
              color: 'background.default',
              borderColor: 'primary.main',
            },
            transition: 'all 0.4s ease',
          }}
        >
          Explore Albums
        </Button>
      </Container>

      {/* Scroll Indicator */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          animation: 'bounce 2s ease-in-out infinite',
          '@keyframes bounce': {
            '0%, 100%': { transform: 'translateX(-50%) translateY(0)' },
            '50%': { transform: 'translateX(-50%) translateY(8px)' },
          },
        }}
      >
        <Box
          sx={{
            width: 1,
            height: 40,
            backgroundColor: 'rgba(201,169,110,0.4)',
          }}
        />
      </Box>
    </Box>
  );
}
