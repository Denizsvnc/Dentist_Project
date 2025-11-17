"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import PatientList from "../../components/PatientList";
import PatientModal from "../../components/PatientModal";
import { Box, Typography , Button , TextField, InputAdornment} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

type Patient = {
  id: string;
  name: string;
  phone: string;
  email: string;
  age: number;
  status: "active" | "inactive";
};

export default function PatientPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedPatient, setSelectedPatient] = useState<Patient | undefined>(undefined);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleAddClick = () => {
    setModalMode("add");
    setSelectedPatient(undefined);
    setModalOpen(true);
  };

  const handleEditClick = (patient: Patient) => {
    setModalMode("edit");
    setSelectedPatient(patient);
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setSelectedPatient(undefined);
  };

  const handleSave = (patientData: Omit<Patient, "id"> & { id?: string }) => {
    // Burada API çağrısı yapılabilir
    console.log("Kaydediliyor:", patientData);
    // Şimdilik sadece console'a yazdırıyoruz
    // Gerçek uygulamada burada API'ye POST/PUT isteği gönderilir
  };
  return (
    <Sidebar>
      <Box>
        <Typography variant="h4" gutterBottom>
          Hasta Yönetimi
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Burada hasta yönetimi yapabilirsiniz.
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
          <Button 
            variant="contained" 
            color="primary" 
            onClick={handleAddClick}
            sx={{ backgroundColor: "#1976d2", color: "white", "&:hover": { backgroundColor: "#1565c0" } }}
          >
            Hasta Ekle
          </Button>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px", mb: 4 }}>
          <TextField
            fullWidth
            placeholder="Hasta ara..."
            variant="outlined"
            color="primary"
            value={searchTerm}
            onChange={handleSearchChange}
            sx={{ 
              flex: 1,
              "& .MuiOutlinedInput-root": {
                height: "56px", // TextField yüksekliği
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
                backgroundColor: "#1565c0" 
              } 
            }}
          >
            Ara
          </Button>
        </Box>
        
        {/* Hasta Listesi */}
        <PatientList searchTerm={searchTerm} onEdit={handleEditClick} />
      </Box>

      {/* Modal */}
      <PatientModal
        open={modalOpen}
        mode={modalMode}
        patient={selectedPatient}
        onClose={handleModalClose}
        onSave={handleSave}
      />
    </Sidebar>
  );
}