// THEME FOR ENTIRE WEBSITE

// Imports
import { createTheme } from '@mui/material';

// Font imports
import '@fontsource-variable/lora';
import '@fontsource/poppins';
import '@fontsource/parisienne';

// Creating theme
const Theme = createTheme({
  palette: {
    // Background color
    background: {
      default: 'var(--color-background)',
      paper: 'var(--color-background)',
    },
  },
  // Fonts
  typography: {
    // Default
    fontFamily: 'Lora Variable',
    // Buttons
    button: {
      fontFamily: 'Poppins',
      fontSize: '20px',
    },
    // Headers
    h1: {
      fontFamily: 'Parisienne',
    },
    h4: {
      fontFamily: 'Parisienne',
    },
    subtitle1: {
      fontFamily: 'Poppins',
      fontSize: '24px',
    }
  },
  components: {
    // Buttons
    MuiButton: {
      styleOverrides: {
        root: {
          color: 'var(--color-dark-brown)',
          textTransform: 'none',
          '&:hover': {
            color: 'var(--color-dark-brown)',
            backgroundColor: 'var(--color-background)',
          },
          '&.Mui-disabled': {
            backgroundColor: 'var(--color-background)',
            color: 'var(--color-dark-brown)',
            textDecoration: 'underline',
          },
        },
      },
    },
  },
});

export default Theme;