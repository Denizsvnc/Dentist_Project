"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

type Patient = {
  id: string;
  name: string;
  phone: string;
  email: string;
  age: number;
  status: "active" | "inactive";
};

type PatientListProps = {
  patients?: Patient[];
  searchTerm?: string;
  onEdit?: (patient: Patient) => void;
  onDelete?: (patientId: string) => void;
};

type DbResponse = {
  patients: Patient[];
};

export default function PatientList({ 
  patients = [], 
  searchTerm = "",
  onEdit, 
  onDelete 
}: PatientListProps) {
  const [allPatients, setAllPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // db.json dosyasından hastaları çek
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        setLoading(true);
        // Statik dosya isteği için fetch kullan (axios'un baseURL'inden etkilenmez)
        const response = await fetch("/db.json");
        const data: DbResponse = await response.json();
        setAllPatients(data.patients);
        setError(null);
      } catch (err) {
        console.error("Hastalar yüklenirken hata:", err);
        setError("Hastalar yüklenirken bir hata oluştu.");
        // Hata durumunda boş array kullan
        setAllPatients([]);
      } finally {
        setLoading(false);
      }
    };

    // Eger propstan patients gelmisse onları kullan, yoksa db.jsondan cek
    if (patients && patients.length > 0) {
      setAllPatients(patients);
      setLoading(false);
    } else {
      fetchPatients();
    }
    
  }, []); 

  // Arama terimine göre filtreleme
  const filteredPatients = searchTerm
    ? allPatients.filter((patient) =>
        patient.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allPatients;

  const handleEdit = (patient: Patient) => {
    if (onEdit) {
      onEdit(patient);
    } else {
      console.log("Düzenle:", patient);
    }
  };

  const handleDelete = (patientId: string) => {
    if (onDelete) {
      onDelete(patientId);
    } else {
      console.log("Sil:", patientId);
    }
  };

  // yukleniyor muı
  if (loading) {
    return (
      <Box sx={{ mt: 3, display: "flex", justifyContent: "center", py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Hata durumu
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
              <TableCell sx={{ color: "white", fontWeight: 600 }}>Ad Soyad</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>Telefon</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>E-posta</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>Yaş</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>Durum</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, textAlign: "center" }}>
                İşlemler
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredPatients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    {searchTerm
                      ? `"${searchTerm}" için hasta bulunamadı.`
                      : "Henüz hasta kaydı bulunmamaktadır."}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredPatients.map((patient) => (
                <TableRow
                  key={patient.id}
                  sx={{
                    "&:hover": {
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  <TableCell>{patient.name}</TableCell>
                  <TableCell>{patient.phone}</TableCell>
                  <TableCell>{patient.email}</TableCell>
                  <TableCell>{patient.age}</TableCell>
                  <TableCell>
                    <Chip
                      label={patient.status === "active" ? "Aktif" : "Pasif"}
                      color={patient.status === "active" ? "success" : "default"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                      <IconButton
                        color="primary"
                        onClick={() => handleEdit(patient)}
                        sx={{
                          "&:hover": {
                            bgcolor: "primary.light",
                            color: "white",
                          },
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(patient.id)}
                        sx={{
                          "&:hover": {
                            bgcolor: "error.light",
                            color: "white",
                          },
                        }}
                      >
                        <DeleteIcon />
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

