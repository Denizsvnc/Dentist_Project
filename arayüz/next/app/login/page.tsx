"use client";

import React, { useRef, useState } from "react";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { login as loginService } from "../services/user";
import useAuth from "../../store/auth";
import { useRouter, useSearchParams } from "next/navigation";
import Alert from "@mui/material/Alert";

export default function LoginPage() {
  const usernameRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const params = useSearchParams();
  const next = params?.get("next") || "/";

  const auth = useAuth();

  const handleLogin = async () => {
    const username = usernameRef.current?.value || "";
    const password = passwordRef.current?.value || "";

    // bypass
    if (username === "deniz" && password === "123") {
      const mockUser = {
        name: "Deniz",
        email: "deniz@test.com",
        role: "user",
      };

      auth.login(mockUser);
      router.push(next);
      return;
    }

    try {
      const data = await loginService(username, password);
      console.log("login response:", data);

      const userPayload = data?.user ?? data;
      const normalized = {
        name:
          userPayload?.name ||
          userPayload?.username ||
          userPayload?.email ||
          "Kullanıcı",
        email: userPayload?.email || "",
        role: userPayload?.role || "user",
      };

      auth.login(normalized);

      router.push(next);
    } catch (err: any) {
      console.log("Login service failed:", err?.response ?? err);
      const msg =
        err?.response?.data?.message || err?.message || "Login failed";
      setError(msg);
    }
  };
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: { xs: "95%", sm: 800 },
          maxWidth: 1000,
          display: "flex",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            width: "100%",
          }}
        >
          <Box
            sx={{
              flex: 1,
              backgroundImage:
                "url('https://salisburydentist.co.uk/wp-content/uploads/2025/04/10711.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: 300,
            }}
          />

          <Box sx={{ flex: 1, p: 4, display: "flex", alignItems: "center" }}>
            <Box sx={{ width: "100%" }}>
              <Typography variant="h4" component="h1" gutterBottom>
                Hoş geldiniz
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Lütfen hesap bilgilerinizle giriş yapın.
              </Typography>

              <Box
                component="form"
                noValidate
                sx={{ display: "flex", flexDirection: "column", gap: 2 }}
              >
                {error && (
                  <Alert severity="error" onClose={() => setError(null)}>
                    {error}
                  </Alert>
                )}
                <TextField
                  inputRef={usernameRef}
                  label="Kullanıcı Adı"
                  variant="outlined"
                  fullWidth
                  defaultValue={"deniz"}
                />

                <TextField
                  inputRef={passwordRef}
                  label="Şifre"
                  type="password"
                  variant="outlined"
                  fullWidth
                  defaultValue={"123"}
                />
                <Button
                  variant="contained"
                  size="large"
                  sx={{ mt: 1 }}
                  onClick={handleLogin}
                >
                  Giriş Yap
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
