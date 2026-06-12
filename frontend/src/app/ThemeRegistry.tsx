"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import React from "react";

const premiumTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0891B2", // Cyan 600
      light: "#22D3EE", // Cyan 400
      dark: "#164E63", // Cyan 900
    },
    secondary: {
      main: "#164E63", // Deep Cyan
    },
    success: {
      main: "#22C55E", // Green 500
    },
    background: {
      default: "#F8FAFC", // Clean white/slate-50
      paper: "#FFFFFF",
    },
    text: {
      primary: "#164E63", // Cyan 900
      secondary: "#475569", // slate-600
    },
  },
  typography: {
    fontFamily: '"Source Sans 3", "Helvetica", "Arial", sans-serif',
    h1: { fontFamily: '"Lexend", sans-serif', fontWeight: 700, letterSpacing: "-0.025em" },
    h2: { fontFamily: '"Lexend", sans-serif', fontWeight: 600, letterSpacing: "-0.025em" },
    h3: { fontFamily: '"Lexend", sans-serif', fontWeight: 600, letterSpacing: "-0.025em" },
    h4: { fontFamily: '"Lexend", sans-serif', fontWeight: 500, letterSpacing: "-0.015em" },
    h5: { fontFamily: '"Lexend", sans-serif', fontWeight: 500 },
    h6: { fontFamily: '"Lexend", sans-serif', fontWeight: 500 },
    button: { fontFamily: '"Lexend", sans-serif', fontWeight: 500 },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            backgroundColor: "#0891B2",
            color: "#FFFFFF",
            "&:hover": {
              backgroundColor: "#164E63",
            },
          },
        },
      ],
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          padding: "8px 24px",
          transition: "all 0.2s ease-in-out",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
            transform: "translateY(-1px)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
          border: "1px solid #E2E8F0",
          backgroundImage: "none",
          backgroundColor: "#FFFFFF",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#FFFFFF",
          color: "#164E63",
          borderBottom: "1px solid #E2E8F0",
          boxShadow: "none",
        },
      },
    },
  },
});

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={premiumTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
