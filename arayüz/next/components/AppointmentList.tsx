"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import CancelIcon from "@mui/icons-material/Cancel";
import EventRepeatIcon from "@mui/icons-material/EventRepeat";

type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  complaint: string;
  procedure: string;
};

type AppointmentListProps = {
  appointments?: Appointment[];
  searchTerm?: string;
  onEdit?: (appointment: Appointment) => void;
  onDelete?: (appointmentId: string) => void;
  onReschedule?: (appointment: Appointment) => void;
  onCancel?: (appointmentId: string) => void;
  dailyView?: boolean;
};

type DbResponse = {
  appointments: Appointment[];
};

export default function AppointmentList({
  appointments = [],
  searchTerm = "",
  onEdit,
  onDelete,
  onReschedule,
  onCancel,
  dailyView = false,
}: AppointmentListProps) {
  const [allAppointments, setAllAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // db.json  randevuları çek
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        // Statik dosya isteği için fetch kullanıyoruz
        const response = await fetch("/db.json");
        const data: DbResponse = await response.json();
        setAllAppointments(data.appointments || []);
        setError(null);
      } catch (err) {
        console.error("Randevular yüklenirken hata:", err);
        setError("Randevular yüklenirken bir hata oluştu.");
        setAllAppointments([]);
      } finally {
        setLoading(false);
      }
    };

    if (appointments && appointments.length > 0) {
      setAllAppointments(appointments);
      setLoading(false);
    } else {
      fetchAppointments();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // tarih al
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  // günlük görünüm için filtreleme
  let filteredAppointments = allAppointments;

  // günlük görünüm için filtreleme
  if (dailyView) {
    const today = getTodayDate();
    filteredAppointments = filteredAppointments.filter(
      (appointment) => appointment.date === today
    );
  }

  // arama filtresi
  if (searchTerm) {
    filteredAppointments = filteredAppointments.filter(
      (appointment) =>
        appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        appointment.complaint.toLowerCase().includes(searchTerm.toLowerCase()) ||
        appointment.procedure.toLowerCase().includes(searchTerm.toLowerCase())



    );
  }

  const handleEdit = (appointment: Appointment) => {
    if (onEdit) {
      onEdit(appointment);
    } else {
      console.log("Düzenle:", appointment);
    }
  };

  const handleDelete = (appointmentId: string) => {
    if (onDelete) {
      onDelete(appointmentId);
    } else {
      console.log("Sil:",      appointmentId);
    }
  };

  const handleReschedule = (appointment: Appointment) => {
    if (onReschedule) {
      onReschedule(appointment);
    } else {
      console.log("Yeniden Planla:", appointment);
    }
  };

  const handleCancel = (appointmentId: string) => {
    if (onCancel) {
      onCancel(appointmentId);
    } else {
      console.log("İptal:", appointmentId);
    }
  };

  if (loading) {
    return (
      <Box sx={{ mt: 3, display: "flex", justifyContent: "center", py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ mt: 3 }}>
        <Paper elevation={2} sx={{ p: 3 }}>
          <Typography variant="body1" color="error">
            {error}
          </Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 3 }}>
      <TableContainer component={Paper} elevation={2}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "primary.main" }}>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>Hasta</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>Tarih</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>Saat</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>Şikayet</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>İşlem</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, textAlign: "center" }}>
                İşlemler
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAppointments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    {searchTerm
                      ? `"${searchTerm}" için randevu bulunamadı.`
                      : "Henüz randevu kaydı bulunmamaktadır."}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredAppointments.map((appointment) => (
                <TableRow
                  key={appointment.id}
                  sx={{
                    "&:hover": {
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  <TableCell>{appointment.patientName}</TableCell>
                  <TableCell>{appointment.date}</TableCell>
                  <TableCell>{appointment.time}</TableCell>
                  <TableCell>{appointment.complaint}</TableCell>
                  <TableCell>{appointment.procedure}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<EventRepeatIcon />}
                        onClick={() => handleReschedule(appointment)}
                        sx={{
                          borderColor: "#1976d2",
                          color: "#1976d2",
                          minWidth: "auto",
                          whiteSpace: "nowrap",
                          "&:hover": {
                            borderColor: "#1565c0",
                            backgroundColor: "rgba(25, 118, 210, 0.04)",
                          },
                        }}
                      >
                        Yeniden Planla
                      </Button>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<CancelIcon />}
                        onClick={() => handleCancel(appointment.id)}
                        sx={{
                          borderColor: "#d32f2f",
                          color: "#d32f2f",
                          minWidth: "auto",
                          whiteSpace: "nowrap",
                          "&:hover": {
                            borderColor: "#c62828",
                            backgroundColor: "rgba(211, 47, 47, 0.04)",
                          },
                        }}
                      >
                        Randevu İptal
                      </Button>
                      <IconButton
                        color="primary"
                        onClick={() => handleEdit(appointment)}
                        size="small"
                        sx={{
                          "&:hover": {
                            bgcolor: "primary.light",
                            color: "white",
                          },
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

