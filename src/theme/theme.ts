"use client";

import { createTheme } from "@mui/material/styles";

// deepsea.ai brand palette: deep ocean blues + teal accent.
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0a2540", // deep navy
      light: "#1b3a5b",
      dark: "#05182b",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#06b6d4", // teal / cyan accent
      light: "#3ec7df",
      dark: "#0492aa",
      contrastText: "#ffffff",
    },
    background: {
      default: "#f5f8fb",
      paper: "#ffffff",
    },
    text: {
      primary: "#0a2540",
      secondary: "#4a6072",
    },
  },
  typography: {
    fontFamily:
      'var(--font-inter), system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 800, letterSpacing: "-0.02em" },
    h2: { fontWeight: 800, letterSpacing: "-0.02em" },
    h3: { fontWeight: 700, letterSpacing: "-0.01em" },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { fontWeight: 600, textTransform: "none" },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 22,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});

export default theme;
