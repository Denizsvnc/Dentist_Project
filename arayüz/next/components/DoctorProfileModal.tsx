"use client";

import React from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Paper,
  Chip,
  Avatar,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";

type Doctor = {
  id: string;
  name: string;
  phone: string;
  email: string;
  specialization: string;
  experience: number;
  status: "active" | "inactive";
  photoUrl?: string;
};

type DoctorProfileModalProps = {
  open: boolean;
  doctor: Doctor | null;
  onClose: () => void;
};

const drawerWidth = 500;

export default function DoctorProfileModal({
  open,
  doctor,
  onClose,
}: DoctorProfileModalProps) {
  if (!doctor) return null;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <Box sx={{ p: 3, height: "100%", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Typography variant="h5" fontWeight={600}>
            Doktor Profili
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Profile Content */}
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
          {/* Profile Card */}
          <Paper elevation={2} sx={{ p: 3, textAlign: "center" }}>
            <Avatar
              src={doctor.photoUrl || undefined}
              sx={{
                width: 120,
                height: 120,
                bgcolor: "primary.main",
                fontSize: "3rem",
                margin: "0 auto 16px",
              }}
            >
              {!doctor.photoUrl && doctor.name ? doctor.name.charAt(0).toUpperCase() : <PersonIcon sx={{ fontSize: 60 }} />}
            </Avatar>
            <Typography variant="h5" fontWeight={600} gutterBottom>
              {doctor.name}
            </Typography>
            <Chip
              label={doctor.status === "active" ? "Aktif" : "Pasif"}
              color={doctor.status === "active" ? "success" : "default"}
              sx={{ mb: 2 }}
            />
          </Paper>

          {/* Details */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Paper elevation={1} sx={{ p: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                <PhoneIcon color="primary" />
                <Typography variant="body2" color="text.secondary">
                  Telefon
                </Typography>
              </Box>
              <Typography variant="body1" fontWeight={500}>
                {doctor.phone}
              </Typography>
            </Paper>

            <Paper elevation={1} sx={{ p: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                <EmailIcon color="primary" />
                <Typography variant="body2" color="text.secondary">
                  E-posta
                </Typography>
              </Box>
              <Typography variant="body1" fontWeight={500}>
                {doctor.email}
              </Typography>
            </Paper>

            <Paper elevation={1} sx={{ p: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                <WorkIcon color="primary" />
                <Typography variant="body2" color="text.secondary">
                  Uzmanlık Alanı
                </Typography>
              </Box>
              <Typography variant="body1" fontWeight={500}>
                {doctor.specialization}
              </Typography>
            </Paper>

            <Paper elevation={1} sx={{ p: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                <SchoolIcon color="primary" />
                <Typography variant="body2" color="text.secondary">
                  Deneyim
                </Typography>
              </Box>
              <Typography variant="body1" fontWeight={500}>
                {doctor.experience} Yıl
              </Typography>
            </Paper>
          </Box>
        </Box>

        {/* Footer */}
        <Box sx={{ mt: 4, pt: 3, borderTop: "1px solid #e0e0e0" }}>
          <Box
            sx={{
              display: "flex",
              gap: 2,
            }}
          >
            <Box sx={{ flex: 1, textAlign: "center", p: 2, bgcolor: "rgba(25, 118, 210, 0.04)", borderRadius: 2 }}>
              <Typography variant="h6" color="primary" fontWeight={600}>
                0
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Toplam Randevu
              </Typography>
            </Box>
            <Box sx={{ flex: 1, textAlign: "center", p: 2, bgcolor: "rgba(25, 118, 210, 0.04)", borderRadius: 2 }}>
              <Typography variant="h6" color="primary" fontWeight={600}>
                0
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Bu Ay
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
}

