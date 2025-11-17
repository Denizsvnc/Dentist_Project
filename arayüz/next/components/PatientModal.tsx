"use client";

import React, { useState, useEffect } from "react";
import {
  Drawer,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

type Patient = {
  id: string;
  name: string;
  phone: string;
  email: string;
  age: number;
  status: "active" | "inactive";
};

type PatientModalProps = {
  open: boolean;
  mode: "add" | "edit";
  patient?: Patient;
  onClose: () => void;
  onSave: (patient: Omit<Patient, "id"> & { id?: string }) => void;
};

const drawerWidth = 500;

export default function PatientModal({
  open,
  mode,
  patient,
  onClose,
  onSave,
}: PatientModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    status: "active" as "active" | "inactive",
  });

  // Edit modunda patient verilerini form'a yükle
  useEffect(() => {
    if (mode === "edit" && patient) {
      setFormData({
        name: patient.name || "",
        phone: patient.phone || "",
        email: patient.email || "",
        age: patient.age?.toString() || "",
        status: patient.status || "active",
      });
    } else {
      // Add modunda form'u temizle
      setFormData({
        name: "",
        phone: "",
        email: "",
        age: "",
        status: "active",
      });
    }
  }, [mode, patient, open]);

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    // Form validasyonu
    if (!formData.name.trim()) {
      alert("Ad Soyad alanı zorunludur.");
      return;
    }
    if (!formData.phone.trim()) {
      alert("Telefon alanı zorunludur.");
      return;
    }
    if (!formData.email.trim()) {
      alert("E-posta alanı zorunludur.");
      return;
    }
    if (!formData.age || parseInt(formData.age.toString()) <= 0) {
      alert("Geçerli bir yaş giriniz.");
      return;
    }

    const patientData = {
      ...(mode === "edit" && patient ? { id: patient.id } : {}),
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      age: parseInt(formData.age.toString()),
      status: formData.status,
    };

    onSave(patientData);
    onClose();
  };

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
            {mode === "add" ? "Yeni Hasta Ekle" : "Hasta Düzenle"}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Form */}
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
          <TextField
            label="Ad Soyad"
            variant="outlined"
            fullWidth
            required
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#1976d2",
                  borderWidth: "2px",
                },
                "&:hover fieldset": {
                  borderColor: "#1565c0",
                  borderWidth: "2px",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1976d2",
                  borderWidth: "2px",
                },
              },
            }}
          />

          <TextField
            label="Telefon"
            variant="outlined"
            fullWidth
            required
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="0532 123 45 67"
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#1976d2",
                  borderWidth: "2px",
                },
                "&:hover fieldset": {
                  borderColor: "#1565c0",
                  borderWidth: "2px",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1976d2",
                  borderWidth: "2px",
                },
              },
            }}
          />

          <TextField
            label="E-posta"
            variant="outlined"
            fullWidth
            required
            type="email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="ornek@example.com"
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#1976d2",
                  borderWidth: "2px",
                },
                "&:hover fieldset": {
                  borderColor: "#1565c0",
                  borderWidth: "2px",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1976d2",
                  borderWidth: "2px",
                },
              },
            }}
          />

          <TextField
            label="Yaş"
            variant="outlined"
            fullWidth
            required
            type="number"
            value={formData.age}
            onChange={(e) => handleChange("age", e.target.value)}
            inputProps={{ min: 1, max: 120 }}
            sx={{
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#1976d2",
                  borderWidth: "2px",
                },
                "&:hover fieldset": {
                  borderColor: "#1565c0",
                  borderWidth: "2px",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1976d2",
                  borderWidth: "2px",
                },
              },
            }}
          />

          <FormControl fullWidth>
            <InputLabel>Durum</InputLabel>
            <Select
              value={formData.status}
              label="Durum"
              onChange={(e) => handleChange("status", e.target.value as "active" | "inactive")}
              sx={{
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1976d2",
                  borderWidth: "2px",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1565c0",
                  borderWidth: "2px",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1976d2",
                  borderWidth: "2px",
                },
              }}
            >
              <MenuItem value="active">Aktif</MenuItem>
              <MenuItem value="inactive">Pasif</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* Footer Buttons */}
        <Box sx={{ display: "flex", gap: 2, mt: 4, pt: 3, borderTop: "1px solid #e0e0e0" }}>
          <Button
            variant="outlined"
            onClick={onClose}
            fullWidth
            sx={{
              borderColor: "#1976d2",
              color: "#1976d2",
              borderWidth: "2px",
              "&:hover": {
                borderColor: "#1565c0",
                borderWidth: "2px",
                backgroundColor: "rgba(25, 118, 210, 0.04)",
              },
            }}
          >
            İptal
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            fullWidth
            sx={{
              backgroundColor: "#1976d2",
              color: "white",
              "&:hover": {
                backgroundColor: "#1565c0",
              },
            }}
          >
            {mode === "add" ? "Ekle" : "Kaydet"}
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}

