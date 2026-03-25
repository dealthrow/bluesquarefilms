import { useState, useContext } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useScrollTrigger,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CameraAltOutlinedIcon from '@mui/icons-material/CameraAltOutlined';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { ColorModeContext } from '../App';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Albums', path: '/albums' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 50 });
  const theme = useTheme();
  const colorMode = useContext(ColorModeContext);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: trigger
            ? theme.palette.mode === 'dark'
              ? 'rgba(10,10,10,0.92)'
              : 'rgba(255,255,255,0.92)'
            : 'transparent',
          backdropFilter: trigger ? 'blur(20px)' : 'none',
          borderBottom: trigger
            ? `1px solid ${theme.palette.mode === 'dark' ? 'rgba(201,169,110,0.1)' : 'rgba(0,0,0,0.05)'}`
            : 'none',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', py: 1, px: { xs: 2, md: 6 } }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              textDecoration: 'none',
              color: 'text.primary',
            }}
          >
            <CameraAltOutlinedIcon sx={{ fontSize: 28, color: 'primary.main' }} />
            <Typography
              variant="h6"
              sx={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 300,
                letterSpacing: '0.15em',
                fontSize: '1.1rem',
              }}
            >
              BLUESQUARE FILMS
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {/* Desktop Nav */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4 }}>
              {navLinks.map((link) => (
                <Typography
                  key={link.label}
                  component={RouterLink}
                  to={link.path}
                  sx={{
                    textDecoration: 'none',
                    color: location.pathname === link.path ? 'primary.main' : 'text.secondary',
                    fontSize: '0.75rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    fontWeight: 500,
                    position: 'relative',
                    py: 1,
                    transition: 'color 0.3s ease',
                    '&:hover': { color: 'primary.main' },
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      width: location.pathname === link.path ? '100%' : '0%',
                      height: '1px',
                      backgroundColor: 'primary.main',
                      transition: 'width 0.3s ease',
                    },
                    '&:hover::after': { width: '100%' },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>

            {/* Theme Toggle */}
            <IconButton
              onClick={colorMode.toggleColorMode}
              color="inherit"
              sx={{
                color: 'text.primary',
                ml: { xs: 0, md: 1 },
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'rotate(15deg)' }
              }}
            >
              {theme.palette.mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            {/* Mobile Menu Button */}
            <IconButton
              sx={{ display: { md: 'none' }, color: 'text.primary' }}
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            backgroundColor: 'background.default',
            width: 260,
            pt: 4,
          },
        }}
      >
        <Box sx={{ px: 3, mb: 4 }}>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 300,
              letterSpacing: '0.15em',
              fontSize: '1rem',
              color: 'primary.main',
            }}
          >
            BLUESQUARE FILMS
          </Typography>
        </Box>
        <List>
          {navLinks.map((link) => (
            <ListItem
              key={link.label}
              component={RouterLink}
              to={link.path}
              onClick={() => setDrawerOpen(false)}
              sx={{
                color: location.pathname === link.path ? 'primary.main' : 'text.secondary',
                '&:hover': { color: 'primary.main' },
              }}
            >
              <ListItemText
                primary={link.label}
                primaryTypographyProps={{
                  fontSize: '0.8rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  fontWeight: 500,
                }}
              />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
}
