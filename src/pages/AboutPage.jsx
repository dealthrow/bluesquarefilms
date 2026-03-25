import { Box, Typography, Container, Grid } from '@mui/material';
import CameraAltOutlinedIcon from '@mui/icons-material/CameraAltOutlined';

export default function AboutPage() {
  return (
    <Box sx={{ pt: { xs: 12, md: 14 }, pb: { xs: 8, md: 12 }, px: { xs: 2, md: 6 } }}>
      <Container maxWidth="md">
        <Grid container spacing={8} alignItems="center">
          {/* Image */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                position: 'relative',
                height: { xs: 350, md: 450 },
                overflow: 'hidden',
              }}
            >
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=600"
                alt="Photographer"
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'brightness(0.85)',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  border: '1px solid rgba(201,169,110,0.2)',
                  m: 2,
                }}
              />
            </Box>
          </Grid>

          {/* Bio */}
          <Grid size={{ xs: 12, md: 7 }}>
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
              About the Photographer
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '1.8rem', md: '2.2rem' },
                fontWeight: 200,
                color: 'text.primary',
                mb: 3,
              }}
            >
              Telling Stories
              <br />
              Through Light
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: 'text.secondary', mb: 2, fontSize: '0.9rem' }}
            >
              With over a decade of experience behind the lens, I specialize in
              capturing the quiet beauty of everyday moments. From the grand
              sweep of urban skylines to the intimate details of a portrait 
              session, my work is driven by a passion for authentic storytelling.
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: 'text.secondary', mb: 4, fontSize: '0.9rem' }}
            >
              Each album in this portfolio represents a chapter — a journey
              through different landscapes, cultures, and emotions. I believe
              the best photographs are the ones that make you feel something.
            </Typography>

            {/* Stats */}
            <Box sx={{ display: 'flex', gap: 6 }}>
              {[
                { value: '10+', label: 'Years' },
                { value: '200+', label: 'Sessions' },
                { value: '6', label: 'Albums' },
              ].map((stat) => (
                <Box key={stat.label}>
                  <Typography
                    variant="h4"
                    sx={{
                      color: 'primary.main',
                      fontWeight: 300,
                      fontSize: '1.8rem',
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography
                    variant="overline"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.6rem',
                      letterSpacing: '0.15em',
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>

        {/* Equipment Section */}
        <Box sx={{ mt: 12, textAlign: 'center' }}>
          <CameraAltOutlinedIcon
            sx={{ fontSize: 36, color: 'primary.main', mb: 3, opacity: 0.6 }}
          />
          <Typography
            variant="h4"
            sx={{ fontWeight: 200, color: 'text.primary', mb: 2, fontSize: '1.3rem' }}
          >
            Tools of the Trade
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', maxWidth: 400, mx: 'auto', fontSize: '0.85rem' }}
          >
            Sony A7IV · Canon EF 35mm f/1.4 · DJI Mavic 3 ·
            Adobe Lightroom · Capture One
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
