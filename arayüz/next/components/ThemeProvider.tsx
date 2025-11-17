"use client";

import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { ReactNode } from "react";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    background: {
      default: "#f5f5f0", // Kemik beyazı
      paper: "#ffffff", // Beyaz
    },
    text: {
      primary: "#1a1a1a", // Koyu gri metin
      secondary: "#666666", // Orta gri metin
    },
  },
});

export default function MUIThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

