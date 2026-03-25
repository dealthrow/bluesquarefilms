import { createTheme } from '@mui/material/styles';

const getTheme = (mode) => createTheme({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          // Light mode palette
          primary: {
            main: '#a88a4e',
            light: '#c9a96e',
            dark: '#8a6d35',
          },
          secondary: {
            main: '#5f7a9d',
            light: '#8b9dc3',
            dark: '#455a73',
          },
          background: {
            default: '#f8f9fa',
            paper: '#ffffff',
          },
          text: {
            primary: '#1a1a1a',
            secondary: '#4a4a4a',
          },
        }
      : {
          // Dark mode palette
          primary: {
            main: '#c9a96e',
            light: '#e0c98f',
            dark: '#a88a4e',
          },
          secondary: {
            main: '#8b9dc3',
            light: '#b3c2d9',
            dark: '#5f7a9d',
          },
          background: {
            default: '#0a0a0a',
            paper: '#141414',
          },
          text: {
            primary: '#f0ece4',
            secondary: '#a8a29e',
          },
        }),
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', sans-serif",
    h1: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 300,
      letterSpacing: '0.08em',
    },
    h2: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 300,
      letterSpacing: '0.06em',
    },
    h3: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 400,
      letterSpacing: '0.04em',
    },
    h4: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 400,
      letterSpacing: '0.03em',
    },
    h5: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 500,
    },
    h6: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 500,
    },
    body1: {
      fontWeight: 300,
      lineHeight: 1.8,
    },
    body2: {
      fontWeight: 300,
      lineHeight: 1.6,
    },
    button: {
      letterSpacing: '0.12em',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 2,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          padding: '12px 32px',
          textTransform: 'uppercase',
          fontSize: '0.75rem',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          backgroundImage: 'none',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: mode === 'light' ? '#ffffff' : '#0a0a0a',
          color: mode === 'light' ? '#1a1a1a' : '#f0ece4',
          boxShadow: mode === 'light' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
        },
      },
    },
  },
});

export default getTheme;
