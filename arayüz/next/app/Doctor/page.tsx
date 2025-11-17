"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import DoctorList from "../../components/DoctorList";
import DoctorModal from "../../components/DoctorModal";
import DoctorProfileModal from "../../components/DoctorProfileModal";
import { Box, Typography, Button, TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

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

export default function DoctorPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | undefined>(undefined);
  const [profileDoctor, setProfileDoctor] = useState<Doctor | null>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleAddClick = () => {
    setModalMode("add");
    setSelectedDoctor(undefined);
    setModalOpen(true);
  };

  const handleEditClick = (doctor: Doctor) => {
    setModalMode("edit");
    setSelectedDoctor(doctor);
    setModalOpen(true);
  };

  const handleViewProfileClick = (doctor: Doctor) => {
    setProfileDoctor(doctor);
    setProfileModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setSelectedDoctor(undefined);
  };

  const handleProfileModalClose = () => {
    setProfileModalOpen(false);
    setProfileDoctor(null);
  };

  const handleSave = (doctorData: Omit<Doctor, "id"> & { id?: string }) => {
    // Burada API çağrısı yapılabilir
    console.log("Kaydediliyor:", doctorData);
    // Şimdilik sadece console'a yazdırıyoruz
    // Gerçek uygulamada burada API'ye POST/PUT isteği gönderilir
  };

  return (
    <Sidebar>
      <Box>
        <Typography variant="h4" gutterBottom>
          Doktor Yönetimi
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Burada doktor yönetimi yapabilirsiniz.
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleAddClick}
            sx={{ backgroundColor: "#1976d2", color: "white", "&:hover": { backgroundColor: "#1565c0" } }}
          >
            Doktor Ekle
          </Button>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px", mb: 4 }}>
          <TextField
            fullWidth
            placeholder="Doktor ara..."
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

        {/* Doktor Listesi */}
        <DoctorList searchTerm={searchTerm} onEdit={handleEditClick} onViewProfile={handleViewProfileClick} />
      </Box>

      {/* Modal - Doktor Ekle/Düzenle */}
      <DoctorModal
        open={modalOpen}
        mode={modalMode}
        doctor={selectedDoctor}
        onClose={handleModalClose}
        onSave={handleSave}
      />

      {/* Modal - Profili Görüntüle */}
      <DoctorProfileModal
        open={profileModalOpen}
        doctor={profileDoctor}
        onClose={handleProfileModalClose}
      />
    </Sidebar>
  );
}
