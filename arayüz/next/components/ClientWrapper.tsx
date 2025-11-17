"use client";

import AuthInit from "./AuthInit";
import AuthGuard from "./AuthGuard";
import MUIThemeProvider from "./ThemeProvider";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <MUIThemeProvider>
      <AuthInit />
      <AuthGuard>{children}</AuthGuard>
    </MUIThemeProvider>
  );
}

