"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import AppointmentList from "../../components/AppointmentList";
import AppointmentModal from "../../components/AppointmentModal";
import { Box, Typography, Button, TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  complaint: string;
  procedure: string;
};

export default function MeetingPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | undefined>(undefined);
  const [dailyView, setDailyView] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleAddClick = () => {
    setModalMode("add");
    setSelectedAppointment(undefined);
    setModalOpen(true);
  };

  const handleEditClick = (appointment: Appointment) => {
    setModalMode("edit");
    setSelectedAppointment(appointment);
    setModalOpen(true);
  };

  const handleRescheduleClick = (appointment: Appointment) => {
    setModalMode("edit");
    setSelectedAppointment(appointment);
    setModalOpen(true);
  };

  const handleCancelClick = (appointmentId: string) => {
    if (window.confirm("Bu randevuyu iptal etmek istediğinize emin misiniz?")) {
      console.log("Randevu iptal ediliyor:", appointmentId);
      // Burada API çağrısı yapılabilir
      // Gerçek uygulamada burada API'ye DELETE isteği gönderilir
    }
  };

  const toggleDailyView = () => {
    setDailyView(!dailyView);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setSelectedAppointment(undefined);
  };

  const handleSave = (appointmentData: Omit<Appointment, "id"> & { id?: string }) => {
    // Burada API çağrısı yapılabilir
    console.log("Kaydediliyor:", appointmentData);
    // Şimdilik sadece console'a yazdırıyoruz
    // Gerçek uygulamada burada API'ye POST/PUT isteği gönderilir
  };

  return (
    <Sidebar>
      <Box>
        <Typography variant="h4" gutterBottom>
          Randevu Yönetimi
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Burada randevu yönetimi yapabilirsiniz.
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Button
            variant={dailyView ? "contained" : "outlined"}
            color="primary"
            onClick={toggleDailyView}
            sx={{
              backgroundColor: dailyView ? "#1976d2" : "transparent",
              color: dailyView ? "white" : "#1976d2",
              borderColor: "#1976d2",
              borderWidth: "2px",
              "&:hover": {
                backgroundColor: dailyView ? "#1565c0" : "rgba(25, 118, 210, 0.04)",
                borderColor: "#1565c0",
              },
            }}
          >
            Günlük Görünüm
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleAddClick}
            sx={{ backgroundColor: "#1976d2", color: "white", "&:hover": { backgroundColor: "#1565c0" } }}
          >
            Randevu Ekle
          </Button>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px", mb: 4 }}>
          <TextField
            fullWidth
            placeholder="Randevu ara..."
            variant="outlined"
            color="primary"
            value={searchTerm}
            onChange={handleSearchChange}
            sx={{
              flex: 1,
              "& .MuiOutlinedInput-root": {
                height: "56px",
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
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          <Button
            variant="contained"
            color="primary"
            sx={{
              height: "56px",
              backgroundColor: "#1976d2",
              color: "white",
              "&:hover": {
                backgroundColor: "#1565c0",
              },
            }}
          >
            Ara
          </Button>
        </Box>

        {/* Randevu Listesi */}
        <AppointmentList
          searchTerm={searchTerm}
          onEdit={handleEditClick}
          onReschedule={handleRescheduleClick}
          onCancel={handleCancelClick}
          dailyView={dailyView}
        />
      </Box>

      {/* Modal */}
      <AppointmentModal
        open={modalOpen}
        mode={modalMode}
        appointment={selectedAppointment}
        onClose={handleModalClose}
        onSave={handleSave}
      />
    </Sidebar>
  );
}
