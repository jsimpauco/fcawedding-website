// THEME FOR ENTIRE WEBSITE

import { createTheme } from '@mui/material';

// Creating theme
const Theme = createTheme({
  palette: {
    // Background color
    background: {
      default: 'var(--color-background)',
      paper: 'var(--color-background)',
    },
  },
  components: {
    // Buttons
    MuiButton: {
      styleOverrides: {
        root: {
          color: 'var(--color-dark-brown)',
          '&:hover': {
            color: 'var(--color-dark-brown)',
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