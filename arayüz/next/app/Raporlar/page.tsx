"use client";

import { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import { Box, Typography, Paper, Grid, Card, CardContent, Button, TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PeopleIcon from "@mui/icons-material/People";
import ReceiptIcon from "@mui/icons-material/Receipt";
import axios from "axios";

type Bill = {
  id: string;
  invoiceNumber: string;
  patientId: string;
  patientName: string;
  date: string;
  amount: number;
  status: "paid" | "pending";
  description: string;
  paymentMethod: string;
  paymentDate: string;
};

type Patient = {
  id: string;
  name: string;
  phone: string;
  email: string;
  age: number;
  status: "active" | "inactive";
};

type DbResponse = {
  bills: Bill[];
  patients: Patient[];
};

export default function ReportsPage() {
  const [dailyRevenue, setDailyRevenue] = useState<number>(0);
  const [totalPatients, setTotalPatients] = useState<number>(0);
  const [totalBills, setTotalBills] = useState<number>(0);
  const [patientSearchTerm, setPatientSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [patientHistory, setPatientHistory] = useState<Bill[]>([]);

  // Günlük gelir hesaplama
  const calculateDailyRevenue = async () => {
    try {
      // Statik dosya isteği için fetch kullan (axios'un baseURL'inden etkilenmez)
      const response = await fetch("/db.json");
      const data: DbResponse = await response.json();
      const today = new Date().toISOString().split("T")[0];
      const todayBills = data.bills.filter(
        (bill) => bill.date === today && bill.status === "paid"
      );
      const revenue = todayBills.reduce((sum, bill) => sum + bill.amount, 0);
      setDailyRevenue(revenue);
    } catch (err) {
      console.error("Gelir hesaplanırken hata:", err);
    }
  };

  // Hasta geçmişi getirme
  const fetchPatientHistory = async (patientId: string) => {
    try {
      // Statik dosya isteği için fetch kullan (axios'un baseURL'inden etkilenmez)
      const response = await fetch("/db.json");
      const data: DbResponse = await response.json();
      const history = data.bills.filter((bill) => bill.patientId === patientId);
      setPatientHistory(history);
    } catch (err) {
      console.error("Hasta geçmişi yüklenirken hata:", err);
    }
  };

  // Toplam istatistikleri yükle
  const loadStatistics = async () => {
    try {
      // Statik dosya isteği için fetch kullan (axios'un baseURL'inden etkilenmez)
      const response = await fetch("/db.json");
      const data: DbResponse = await response.json();
      setTotalPatients(data.patients.length);
      setTotalBills(data.bills.length);
      calculateDailyRevenue();
    } catch (err) {
      console.error("İstatistikler yüklenirken hata:", err);
    }
  };

  useEffect(() => {
    loadStatistics();
  }, []);

  const handlePatientSearch = async () => {
    try {
      // Statik dosya isteği için fetch kullan (axios'un baseURL'inden etkilenmez)
      const response = await fetch("/db.json");
      const data: DbResponse = await response.json();
      const patient = data.patients.find(
        (p) => p.name.toLowerCase().includes(patientSearchTerm.toLowerCase())
      );
      if (patient) {
        setSelectedPatient(patient);
        await fetchPatientHistory(patient.id);
      } else {
        setSelectedPatient(null);
        setPatientHistory([]);
      }
    } catch (err) {
      console.error("Hasta aranırken hata:", err);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
    }).format(amount);
  };

  return (
    <Sidebar>
      <Box>
        <Typography variant="h4" gutterBottom>
          Raporlar
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Günlük gelir özeti ve hasta geçmişi raporlarını görüntüleyebilirsiniz.
        </Typography>

        {/* Günlük Gelir Özeti */}
        <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h5" fontWeight={600}>
              Günlük Gelir Özeti
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={calculateDailyRevenue}
              sx={{ backgroundColor: "#1976d2", color: "white", "&:hover": { backgroundColor: "#1565c0" } }}
            >
              Yenile
            </Button>
          </Box>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Card sx={{ bgcolor: "primary.main", color: "white" }}>
                <CardContent>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <TrendingUpIcon sx={{ fontSize: 40 }} />
                    <Box>
                      <Typography variant="h4" fontWeight={600}>
                        {formatCurrency(dailyRevenue)}
                      </Typography>
                      <Typography variant="body2">Günlük Gelir</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ bgcolor: "success.main", color: "white" }}>
                <CardContent>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <PeopleIcon sx={{ fontSize: 40 }} />
                    <Box>
                      <Typography variant="h4" fontWeight={600}>
                        {totalPatients}
                      </Typography>
                      <Typography variant="body2">Toplam Hasta</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ bgcolor: "info.main", color: "white" }}>
                <CardContent>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <ReceiptIcon sx={{ fontSize: 40 }} />
                    <Box>
                      <Typography variant="h4" fontWeight={600}>
                        {totalBills}
                      </Typography>
                      <Typography variant="body2">Toplam Fatura</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Paper>

        {/* Hasta Geçmişi Raporu */}
        <Paper elevation={2} sx={{ p: 3 }}>
          <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
            Hasta Geçmişi Raporu
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
            <TextField
              fullWidth
              placeholder="Hasta adı ile ara..."
              variant="outlined"
              value={patientSearchTerm}
              onChange={(e) => setPatientSearchTerm(e.target.value)}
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
              onClick={handlePatientSearch}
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

          {selectedPatient ? (
            <Box>
              <Typography variant="h6" sx={{ mb: 2 }}>
                {selectedPatient.name} - Geçmiş İşlemler
              </Typography>
              {patientHistory.length > 0 ? (
                <Box sx={{ mt: 2 }}>
                  {patientHistory.map((bill) => (
                    <Card key={bill.id} sx={{ mb: 2 }}>
                      <CardContent>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <Box>
                            <Typography variant="body1" fontWeight={600}>
                              {bill.invoiceNumber}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {bill.description}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              Tarih: {bill.date}
                            </Typography>
                          </Box>
                          <Box sx={{ textAlign: "right" }}>
                            <Typography variant="h6" color="primary" fontWeight={600}>
                              {formatCurrency(bill.amount)}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {bill.status === "paid" ? "Ödendi" : "Beklemede"}
                            </Typography>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                  Bu hastaya ait işlem kaydı bulunmamaktadır.
                </Typography>
              )}
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", py: 4 }}>
              Hasta geçmişi görüntülemek için hasta adı ile arama yapın.
            </Typography>
          )}
        </Paper>
      </Box>
    </Sidebar>
  );
}
