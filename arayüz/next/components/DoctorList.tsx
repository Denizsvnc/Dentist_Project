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
  Chip,
  CircularProgress,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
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

type DoctorListProps = {
  doctors?: Doctor[];
  searchTerm?: string;
  onEdit?: (doctor: Doctor) => void;
  onViewProfile?: (doctor: Doctor) => void;
};

type DbResponse = {
  doctors: Doctor[];
};

export default function DoctorList({
  doctors = [],
  searchTerm = "",
  onEdit,
  onViewProfile,
}: DoctorListProps) {
  const [allDoctors, setAllDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // db.json dosyasından doktorları çek
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        // Statik dosya isteği için fetch kullan (axios'un baseURL'inden etkilenmez)
        const response = await fetch("/db.json");
        const data: DbResponse = await response.json();
        setAllDoctors(data.doctors || []);
        setError(null);
      } catch (err) {
        console.error("Doktorlar yüklenirken hata:", err);
        setError("Doktorlar yüklenirken bir hata oluştu.");
        setAllDoctors([]);
      } finally {
        setLoading(false);
      }
    };

    if (doctors && doctors.length > 0) {
      setAllDoctors(doctors);
      setLoading(false);
    } else {
      fetchDoctors();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Arama terimine göre filtreleme
  const filteredDoctors = searchTerm
    ? allDoctors.filter(
        (doctor) =>
          doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doctor.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allDoctors;

  const handleEdit = (doctor: Doctor) => {
    if (onEdit) {
      onEdit(doctor);
    } else {
      console.log("Düzenle:", doctor);
    }
  };

  const handleViewProfile = (doctor: Doctor) => {
    if (onViewProfile) {
      onViewProfile(doctor);
    } else {
      console.log("Profili Görüntüle:", doctor);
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
      <TableContainer 
        component={Paper} 
        elevation={2}
        sx={{
          width: "100%",
          overflowX: "hidden",
        }}
      >
        <Table sx={{ width: "100%", tableLayout: "fixed" }}>
          <TableHead>
            <TableRow sx={{ bgcolor: "primary.main" }}>
              <TableCell sx={{ color: "white", fontWeight: 600, width: "5%" }}></TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, width: "15%" }}>Ad Soyad</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, width: "11%" }}>Telefon</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, width: "18%" }}>E-posta</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, width: "11%" }}>Uzmanlık</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, width: "8%" }}>Deneyim (Yıl)</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, width: "8%" }}>Durum</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, textAlign: "center", width: "22%" }}>
                İşlemler
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredDoctors.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    {searchTerm
                      ? `"${searchTerm}" için doktor bulunamadı.`
                      : "Henüz doktor kaydı bulunmamaktadır."}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredDoctors.map((doctor) => (
                <TableRow
                  key={doctor.id}
                  sx={{
                    "&:hover": {
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  <TableCell>
                    <Avatar
                      src={doctor.photoUrl || undefined}
                      sx={{
                        width: 40,
                        height: 40,
                        bgcolor: "primary.main",
                      }}
                    >
                      {!doctor.photoUrl && doctor.name ? doctor.name.charAt(0).toUpperCase() : ""}
                    </Avatar>
                  </TableCell>
                  <TableCell sx={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {doctor.name}
                  </TableCell>
                  <TableCell sx={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {doctor.phone}
                  </TableCell>
                  <TableCell sx={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {doctor.email}
                  </TableCell>
                  <TableCell sx={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {doctor.specialization}
                  </TableCell>
                  <TableCell>{doctor.experience}</TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    {doctor.status === "active" ? (
                      <CheckCircleIcon sx={{ color: "#2e7d32", fontSize: 24 }} />
                    ) : (
                      <CancelIcon sx={{ color: "#d32f2f", fontSize: 24 }} />
                    )}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<VisibilityIcon />}
                        onClick={() => handleViewProfile(doctor)}
                        sx={{
                          borderColor: "#1976d2",
                          color: "#1976d2",
                          borderWidth: "2px",
                          px: 2,
                          py: 0.75,
                          whiteSpace: "nowrap",
                          fontSize: "0.75rem",
                          "&:hover": {
                            borderColor: "#1565c0",
                            borderWidth: "2px",
                            backgroundColor: "rgba(25, 118, 210, 0.04)",
                          },
                        }}
                      >
                        Profili Görüntüle
                      </Button>
                      <IconButton
                        color="primary"
                        onClick={() => handleEdit(doctor)}
                        size="medium"
                        sx={{
                          border: "2px solid #1976d2",
                          "&:hover": {
                            bgcolor: "primary.light",
                            color: "white",
                            borderColor: "#1565c0",
                          },
                        }}
                      >
                        <EditIcon fontSize="small" />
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

