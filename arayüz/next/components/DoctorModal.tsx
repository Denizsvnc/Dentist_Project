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
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import PersonIcon from "@mui/icons-material/Person";
import Avatar from "@mui/material/Avatar";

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

type DoctorModalProps = {
  open: boolean;
  mode: "add" | "edit";
  doctor?: Doctor;
  onClose: () => void;
  onSave: (doctor: Omit<Doctor, "id"> & { id?: string }) => void;
};

const drawerWidth = 500;

export default function DoctorModal({
  open,
  mode,
  doctor,
  onClose,
  onSave,
}: DoctorModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    specialization: "",
    experience: "",
    status: "active" as "active" | "inactive",
    photoUrl: "",
  });
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  // Edit modunda doctor verilerini form'a yükle
  useEffect(() => {
    if (mode === "edit" && doctor) {
      setFormData({
        name: doctor.name || "",
        phone: doctor.phone || "",
        email: doctor.email || "",
        specialization: doctor.specialization || "",
        experience: doctor.experience?.toString() || "",
        status: doctor.status || "active",
        photoUrl: doctor.photoUrl || "",
      });
      setPhotoPreview(doctor.photoUrl || null);
    } else {
      setFormData({
        name: "",
        phone: "",
        email: "",
        specialization: "",
        experience: "",
        status: "active",
        photoUrl: "",
      });
      setPhotoPreview(null);
    }
  }, [mode, doctor, open]);

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Dosya seçildiğinde preview oluştur
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPhotoPreview(result);
        setFormData((prev) => ({
          ...prev,
          photoUrl: result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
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
    if (!formData.specialization.trim()) {
      alert("Uzmanlık alanı zorunludur.");
      return;
    }
    if (!formData.experience || parseInt(formData.experience.toString()) < 0) {
      alert("Geçerli bir deneyim yılı giriniz.");
      return;
    }

    const doctorData = {
      ...(mode === "edit" && doctor ? { id: doctor.id } : {}),
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      specialization: formData.specialization.trim(),
      experience: parseInt(formData.experience.toString()),
      status: formData.status,
      photoUrl: formData.photoUrl || "",
    };

    onSave(doctorData);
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
            {mode === "add" ? "Yeni Doktor Ekle" : "Doktor Düzenle"}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Form */}
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
          {/* Profil Fotoğrafı */}
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <Avatar
              src={photoPreview || undefined}
              sx={{
                width: 120,
                height: 120,
                bgcolor: "primary.main",
                fontSize: "3rem",
              }}
            >
              {!photoPreview && formData.name ? formData.name.charAt(0).toUpperCase() : <PersonIcon sx={{ fontSize: 60 }} />}
            </Avatar>
            <Button
              variant="outlined"
              component="label"
              startIcon={<PhotoCameraIcon />}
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
              Fotoğraf Seç
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handlePhotoChange}
              />
            </Button>
            {photoPreview && (
              <Button
                variant="text"
                size="small"
                onClick={() => {
                  setPhotoPreview(null);
                  setFormData((prev) => ({ ...prev, photoUrl: "" }));
                }}
                sx={{ color: "#d32f2f" }}
              >
                Fotoğrafı Kaldır
              </Button>
            )}
          </Box>

          <Divider />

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
            label="Uzmanlık Alanı"
            variant="outlined"
            fullWidth
            required
            value={formData.specialization}
            onChange={(e) => handleChange("specialization", e.target.value)}
            placeholder="Örn: Ortodonti, Protez, Endodonti"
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
            label="Deneyim (Yıl)"
            variant="outlined"
            fullWidth
            required
            type="number"
            value={formData.experience}
            onChange={(e) => handleChange("experience", e.target.value)}
            inputProps={{ min: 0, max: 50 }}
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

