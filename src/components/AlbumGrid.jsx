import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Grid } from '@mui/material';

export default function AlbumGrid({ albums }) {
  return (
    <Grid container spacing={0.5}>
      {albums.map((album, index) => (
        <Grid
          key={album.id}
          size={{ xs: 12, sm: 6, md: index === 0 || index === 3 ? 8 : 4 }}
        >
          <AlbumCard album={album} index={index} />
        </Grid>
      ))}
    </Grid>
  );
}

function AlbumCard({ album, index }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      onClick={() => navigate(`/album/${album.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        position: 'relative',
        height: { xs: 280, sm: 340, md: index === 0 || index === 3 ? 420 : 420 },
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      {/* Image */}
      <Box
        component="img"
        src={album.cover}
        alt={album.title}
        loading="lazy"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), filter 0.8s ease',
          transform: hovered ? 'scale(1.08)' : 'scale(1)',
          filter: hovered ? 'brightness(0.4)' : 'brightness(0.6)',
        }}
      />

      {/* Gradient Overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(0deg, rgba(0,0,0,0.7) 0%, transparent 60%)',
        }}
      />

      {/* Content */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          p: 3,
          transition: 'transform 0.5s ease',
          transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        }}
      >
        <Typography
          variant="overline"
          sx={{
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            color: 'primary.main',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
        >
          {album.date} · {album.photos.length} photos
        </Typography>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 400,
            fontSize: { xs: '1.1rem', md: '1.3rem' },
            color: '#fff',
            mt: 0.5,
          }}
        >
          {album.title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: 'rgba(255,255,255,0.6)',
            mt: 0.5,
            fontSize: '0.8rem',
            maxHeight: hovered ? 50 : 0,
            opacity: hovered ? 1 : 0,
            overflow: 'hidden',
            transition: 'all 0.5s ease',
          }}
        >
          {album.description}
        </Typography>
      </Box>
    </Box>
  );
}
