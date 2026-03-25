import { useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Grid,
  TextField,
  Button,
  IconButton,
  Snackbar,
  Alert,
} from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setOpenSnackbar(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <Box sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 12 }, px: { xs: 2, md: 6 } }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 8, textAlign: 'center' }}>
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
            Get In Touch
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.2rem', md: '3rem' },
              fontWeight: 200,
              color: 'text.primary',
            }}
          >
            Let's Create Something
            <br />
            Beautiful Together
          </Typography>
        </Box>

        <Grid container spacing={10}>
          {/* Contact Info */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ mb: 6 }}>
              <Typography variant="h5" sx={{ mb: 4, fontWeight: 300, letterSpacing: '0.05em' }}>
                Contact Information
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                  <EmailOutlinedIcon sx={{ color: 'primary.main', mt: 0.5 }} />
                  <Box>
                    <Typography variant="overline" sx={{ display: 'block', color: 'text.secondary', lineHeight: 1 }}>
                      Email
                    </Typography>
                    <Typography variant="body1">hello@bluesquarefilms.com</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                  <LocationOnOutlinedIcon sx={{ color: 'primary.main', mt: 0.5 }} />
                  <Box>
                    <Typography variant="overline" sx={{ display: 'block', color: 'text.secondary', lineHeight: 1 }}>
                      Studio
                    </Typography>
                    <Typography variant="body1">123 Creative Ave, New York, NY</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                  <PhoneOutlinedIcon sx={{ color: 'primary.main', mt: 0.5 }} />
                  <Box>
                    <Typography variant="overline" sx={{ display: 'block', color: 'text.secondary', lineHeight: 1 }}>
                      Phone
                    </Typography>
                    <Typography variant="body1">+1 (555) 000-1122</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box>
              <Typography variant="h5" sx={{ mb: 3, fontWeight: 300, letterSpacing: '0.05em' }}>
                Follow My Journey
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                {[
                  { icon: <InstagramIcon />, label: 'Instagram' },
                  { icon: <TwitterIcon />, label: 'Twitter' },
                  { icon: <LinkedInIcon />, label: 'LinkedIn' },
                ].map((social) => (
                  <IconButton
                    key={social.label}
                    sx={{
                      color: 'text.secondary',
                      '&:hover': { color: 'primary.main', backgroundColor: 'rgba(201,169,110,0.05)' },
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {social.icon}
                  </IconButton>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* Contact Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    variant="standard"
                    sx={{
                      '& .MuiInput-underline:before': { borderBottomColor: 'rgba(255,255,255,0.1)' },
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    variant="standard"
                    sx={{
                      '& .MuiInput-underline:before': { borderBottomColor: 'rgba(255,255,255,0.1)' },
                    }}
                  />
                </Grid>
                <Grid size={12}>
                  <TextField
                    fullWidth
                    label="Subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    variant="standard"
                    sx={{
                      '& .MuiInput-underline:before': { borderBottomColor: 'rgba(255,255,255,0.1)' },
                    }}
                  />
                </Grid>
                <Grid size={12}>
                  <TextField
                    fullWidth
                    label="Message"
                    name="message"
                    multiline
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    variant="standard"
                    sx={{
                      '& .MuiInput-underline:before': { borderBottomColor: 'rgba(255,255,255,0.1)' },
                      mt: 2,
                    }}
                  />
                </Grid>
                <Grid size={12} sx={{ mt: 4 }}>
                  <Button
                    type="submit"
                    variant="outlined"
                    color="primary"
                    sx={{
                      px: 6,
                      py: 1.5,
                      borderWidth: '1px',
                      '&:hover': { borderWidth: '1px', backgroundColor: 'rgba(201,169,110,0.05)' },
                    }}
                  >
                    Send Message
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity="success"
          sx={{ width: '100%', backgroundColor: 'background.paper', color: 'primary.main', border: '1px solid rgba(201,169,110,0.2)' }}
        >
          Message sent successfully! I'll get back to you soon.
        </Alert>
      </Snackbar>
    </Box>
  );
}
