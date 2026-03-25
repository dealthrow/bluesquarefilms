import { Box, IconButton, Typography, Fade } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useEffect, useCallback } from 'react';

export default function Lightbox({ photos, currentIndex, onClose, onNext, onPrev }) {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    },
    [onClose, onNext, onPrev]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  if (currentIndex === null || currentIndex === undefined) return null;

  const photo = photos[currentIndex];

  return (
    <Fade in>
      <Box
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: 2000,
          backgroundColor: 'rgba(0,0,0,0.95)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Close Button */}
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: 20,
            right: 20,
            color: '#fff',
            zIndex: 10,
            '&:hover': { color: 'primary.main' },
          }}
        >
          <CloseIcon />
        </IconButton>

        {/* Prev Button */}
        <IconButton
          onClick={onPrev}
          disabled={currentIndex === 0}
          sx={{
            position: 'absolute',
            left: { xs: 8, md: 24 },
            color: '#fff',
            '&:hover': { color: 'primary.main' },
            '&.Mui-disabled': { color: 'rgba(255,255,255,0.2)' },
          }}
        >
          <ArrowBackIosNewIcon />
        </IconButton>

        {/* Image Container */}
        <Box
          sx={{
            maxWidth: '85vw',
            maxHeight: '85vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          <Fade in={true} key={currentIndex} timeout={600}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Box
                component="img"
                src={photo.src}
                alt={photo.title}
                sx={{
                  maxWidth: '100%',
                  maxHeight: '78vh',
                  objectFit: 'contain',
                  borderRadius: 0,
                  boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                  transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'scale(1.01)',
                  },
                }}
              />
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  mt: 3,
                  fontSize: '0.85rem',
                  letterSpacing: '0.12em',
                  textAlign: 'center',
                  fontWeight: 300,
                  textTransform: 'uppercase',
                }}
              >
                {photo.title}
                <Box component="span" sx={{ mx: 2, color: 'primary.main', fontWeight: 500 }}>
                  /
                </Box>
                <Box component="span" sx={{ color: 'text.primary', fontWeight: 500 }}>
                  {String(currentIndex + 1).padStart(2, '0')}
                </Box>
                <Box component="span" sx={{ mx: 0.5, opacity: 0.5 }}>
                  —
                </Box>
                <Box component="span" sx={{ opacity: 0.5 }}>
                  {String(photos.length).padStart(2, '0')}
                </Box>
              </Typography>
            </Box>
          </Fade>
        </Box>

        {/* Next Button */}
        <IconButton
          onClick={onNext}
          disabled={currentIndex === photos.length - 1}
          sx={{
            position: 'absolute',
            right: { xs: 8, md: 24 },
            color: '#fff',
            '&:hover': { color: 'primary.main' },
            '&.Mui-disabled': { color: 'rgba(255,255,255,0.2)' },
          }}
        >
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>
    </Fade>
  );
}
