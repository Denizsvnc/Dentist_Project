"use client";

import Sidebar from "../../components/Sidebar";
import { Box, Typography } from "@mui/material";

export default function SettingPage() {
  return (
    <Sidebar>
      <Box>
        <Typography variant="h4" gutterBottom>
          Ayarlar
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Burada Ayar yönetimi yapabilirsiniz.
        </Typography>
      </Box>
    </Sidebar>
  );
}