"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Drawer,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  InputAdornment,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

type Patient = {
  id: string;
  name: string;
  phone: string;
  email: string;
  age: number;
  status: "active" | "inactive";
};

type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  complaint: string;
  procedure: string;
};

type AppointmentModalProps = {
  open: boolean;
  mode: "add" | "edit";
  appointment?: Appointment;
  onClose: () => void;
  onSave: (appointment: Omit<Appointment, "id"> & { id?: string }) => void;
};

const drawerWidth = 500;

type DbResponse = {
  patients: Patient[];
};

export default function AppointmentModal({
  open,
  mode,
  appointment,
  onClose,
  onSave,
}: AppointmentModalProps) {
  const [formData, setFormData] = useState({
    patientId: "",
    patientName: "",
    date: "",
    time: "",
    complaint: "",
    procedure: "",
  });

  const [patients, setPatients] = useState<Patient[]>([]);
  const [patientSearchTerm, setPatientSearchTerm] = useState("");
  const [showPatientDrawer, setShowPatientDrawer] = useState(false);

  // Hastaları yükle
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        // Statik dosya isteği için fetch kullan (axios'un baseURL'inden etkilenmez)
        const response = await fetch("/db.json");
        const data: DbResponse = await response.json();
        setPatients(data.patients || []);
      } catch (err) {
        console.error("Hastalar yüklenirken hata:", err);
      }
    };
    fetchPatients();
  }, []);

  // Edit modunda appointment verilerini form'a yükle
  useEffect(() => {
    if (mode === "edit" && appointment) {
      setFormData({
        patientId: appointment.patientId || "",
        patientName: appointment.patientName || "",
        date: appointment.date || "",
        time: appointment.time || "",
        complaint: appointment.complaint || "",
        procedure: appointment.procedure || "",
      });
    } else {
      setFormData({
        patientId: "",
        patientName: "",
        date: "",
        time: "",
        complaint: "",
        procedure: "",
      });
    }
  }, [mode, appointment, open]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePatientSelect = (patient: Patient) => {
    setFormData((prev) => ({
      ...prev,
      patientId: patient.id,
      patientName: patient.name,
    }));
    setShowPatientDrawer(false);
    setPatientSearchTerm("");
  };

  const filteredPatients = patientSearchTerm
    ? patients.filter((patient) =>
        patient.name.toLowerCase().includes(patientSearchTerm.toLowerCase())
      )
    : patients;

  const handleSubmit = () => {
    if (!formData.patientId || !formData.patientName) {
      alert("Hasta seçimi zorunludur.");
      return;
    }
    if (!formData.date) {
      alert("Tarih alanı zorunludur.");
      return;
    }
    if (!formData.time) {
      alert("Saat alanı zorunludur.");
      return;
    }
    if (!formData.complaint.trim()) {
      alert("Şikayet alanı zorunludur.");
      return;
    }
    if (!formData.procedure.trim()) {
      alert("İşlem alanı zorunludur.");
      return;
    }

    const appointmentData = {
      ...(mode === "edit" && appointment ? { id: appointment.id } : {}),
      patientId: formData.patientId,
      patientName: formData.patientName,
      date: formData.date,
      time: formData.time,
      complaint: formData.complaint.trim(),
      procedure: formData.procedure.trim(),
    };

    onSave(appointmentData);
    onClose();
  };

  return (
    <>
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
              {mode === "add" ? "Yeni Randevu Ekle" : "Randevu Düzenle"}
            </Typography>
            <IconButton onClick={onClose} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* Form */}
          <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Hasta Seçimi */}
            <Box>
              <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                Hasta *
              </Typography>
              <TextField
                label="Hasta Seç"
                variant="outlined"
                fullWidth
                required
                value={formData.patientName}
                onClick={() => setShowPatientDrawer(true)}
                InputProps={{
                  readOnly: true,
                  endAdornment: (
                    <InputAdornment position="end">
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => setShowPatientDrawer(true)}
                        sx={{ minWidth: "auto", px: 2 }}
                      >
                        Seç
                      </Button>
                    </InputAdornment>
                  ),
                }}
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
            </Box>

            {/* Tarih */}
            <TextField
              label="Tarih"
              variant="outlined"
              fullWidth
              required
              type="date"
              value={formData.date}
              onChange={(e) => handleChange("date", e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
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

            {/* Saat */}
            <TextField
              label="Saat"
              variant="outlined"
              fullWidth
              required
              type="time"
              value={formData.time}
              onChange={(e) => handleChange("time", e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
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

            {/* Şikayet */}
            <TextField
              label="Şikayet"
              variant="outlined"
              fullWidth
              required
              multiline
              rows={3}
              value={formData.complaint}
              onChange={(e) => handleChange("complaint", e.target.value)}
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

            {/* İşlem */}
            <TextField
              label="İşlem"
              variant="outlined"
              fullWidth
              required
              multiline
              rows={3}
              value={formData.procedure}
              onChange={(e) => handleChange("procedure", e.target.value)}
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

      {/* Hasta Seçim Drawer */}
      <Drawer
        anchor="right"
        open={showPatientDrawer}
        onClose={() => setShowPatientDrawer(false)}
        sx={{
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Box sx={{ p: 3, height: "100%", display: "flex", flexDirection: "column" }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
            <Typography variant="h5" fontWeight={600}>
              Hasta Seç
            </Typography>
            <IconButton onClick={() => setShowPatientDrawer(false)} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* Arama */}
          <TextField
            fullWidth
            placeholder="Hasta ara..."
            variant="outlined"
            value={patientSearchTerm}
            onChange={(e) => setPatientSearchTerm(e.target.value)}
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />

          {/* Hasta Listesi */}
          <Box sx={{ flex: 1, overflow: "auto" }}>
            <List>
              {filteredPatients.length === 0 ? (
                <ListItem>
                  <ListItemText
                    primary="Hasta bulunamadı"
                    secondary={patientSearchTerm ? "Arama sonucu bulunamadı" : "Henüz hasta kaydı yok"}
                  />
                </ListItem>
              ) : (
                filteredPatients.map((patient) => (
                  <ListItem key={patient.id} disablePadding>
                    <ListItemButton onClick={() => handlePatientSelect(patient)}>
                      <ListItemText
                        primary={patient.name}
                        secondary={`${patient.phone} • ${patient.email}`}
                      />
                    </ListItemButton>
                  </ListItem>
                ))
              )}
            </List>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}

