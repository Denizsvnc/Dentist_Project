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
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";

type Patient = {
  id: string;
  name: string;
  phone: string;
  email: string;
  age: number;
  status: "active" | "inactive";
};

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

type BillingModalProps = {
  open: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  bill?: Bill;
  onSave: (billData: Omit<Bill, "id"> & { id?: string }) => void;
};

type DbResponse = {
  patients: Patient[];
  bills: Bill[];
};

export default function BillingModal({
  open,
  onClose,
  mode,
  bill,
  onSave,
}: BillingModalProps) {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [date, setDate] = useState<string>("");
  const [amount, setAmount] = useState<number | string>("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"paid" | "pending">("pending");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentDate, setPaymentDate] = useState<string>("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [patientDrawerOpen, setPatientDrawerOpen] = useState(false);
  const [allPatients, setAllPatients] = useState<Patient[]>([]);
  const [patientSearchTerm, setPatientSearchTerm] = useState("");
  const [patientsLoading, setPatientsLoading] = useState(true);
  const [patientsError, setPatientsError] = useState<string | null>(null);
  const [invoiceNumber, setInvoiceNumber] = useState("");

  useEffect(() => {
    if (open) {
      if (mode === "edit" && bill) {
        setSelectedPatient({
          id: bill.patientId,
          name: bill.patientName,
          phone: "",
          email: "",
          age: 0,
          status: "active",
        });
        setDate(bill.date);
        setAmount(bill.amount);
        setDescription(bill.description);
        setStatus(bill.status);
        setPaymentMethod(bill.paymentMethod);
        setInvoiceNumber(bill.invoiceNumber);
        setPaymentDate(bill.paymentDate || "");
      } else {
        // Add mode, reset form
        setSelectedPatient(null);
        const today = new Date().toISOString().split("T")[0];
        setDate(today);
        setAmount("");
        setDescription("");
        setStatus("pending");
        setPaymentMethod("");
        setPaymentDate("");
        // Generate invoice number
        const newInvoiceNumber = `FAT-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`;
        setInvoiceNumber(newInvoiceNumber);
      }
      setErrors({});
    }
  }, [open, mode, bill]);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        setPatientsLoading(true);
        // Statik dosya isteği için fetch kullan (axios'un baseURL'inden etkilenmez)
        const response = await fetch("/db.json");
        const data: DbResponse = await response.json();
        setAllPatients(data.patients || []);
        setPatientsError(null);
      } catch (err) {
        console.error("Hastalar yüklenirken hata:", err);
        setPatientsError("Hastalar yüklenirken bir hata oluştu.");
        setAllPatients([]);
      } finally {
        setPatientsLoading(false);
      }
    };
    fetchPatients();
  }, []);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!selectedPatient) newErrors.patient = "Hasta seçimi zorunludur.";
    if (!date) newErrors.date = "Tarih zorunludur.";
    if (!amount || Number(amount) <= 0) newErrors.amount = "Tutar geçerli bir sayı olmalıdır.";
    if (!description) newErrors.description = "Açıklama zorunludur.";
    if (status === "paid" && !paymentMethod) {
      newErrors.paymentMethod = "Ödeme yöntemi zorunludur.";
    }
    if (status === "paid" && !paymentDate) {
      newErrors.paymentDate = "Ödeme tarihi zorunludur.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      if (selectedPatient && date) {
        onSave({
          ...(mode === "edit" && bill ? { id: bill.id } : {}),
          invoiceNumber: invoiceNumber || `FAT-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
          patientId: selectedPatient.id,
          patientName: selectedPatient.name,
          date: date,
          amount: Number(amount),
          status,
          description,
          paymentMethod: status === "paid" ? paymentMethod : "",
          paymentDate: status === "paid" && paymentDate ? paymentDate : "",
        });
        onClose();
      }
    }
  };

  const filteredPatients = patientSearchTerm
    ? allPatients.filter((p) =>
        p.name.toLowerCase().includes(patientSearchTerm.toLowerCase())
      )
    : allPatients;

  return (
    <>
      <Drawer anchor="right" open={open} onClose={onClose}>
        <Box
          sx={{
            width: 400,
            p: 3,
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6">
              {mode === "add" ? "Yeni Fatura Oluştur" : "Fatura Düzenle"}
            </Typography>
            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Divider sx={{ mb: 3 }} />

          <Box sx={{ flexGrow: 1, overflowY: "auto", pr: 1 }}>
            <TextField
              label="Fatura No"
              fullWidth
              margin="normal"
              value={invoiceNumber}
              disabled
              sx={{
                "& .MuiInputBase-input": {
                  bgcolor: "action.disabledBackground",
                },
              }}
            />

            <FormControl fullWidth margin="normal" error={!!errors.patient}>
              <Button
                variant="outlined"
                onClick={() => setPatientDrawerOpen(true)}
                sx={{ height: "56px", justifyContent: "flex-start" }}
              >
                {selectedPatient ? selectedPatient.name : "Hasta Seç"}
              </Button>
              {errors.patient && (
                <Typography color="error" variant="caption" sx={{ mt: 0.5, ml: 1.75 }}>
                  {errors.patient}
                </Typography>
              )}
            </FormControl>

            <TextField
              label="Fatura Tarihi"
              fullWidth
              margin="normal"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              error={!!errors.date}
              helperText={errors.date}
              InputLabelProps={{
                shrink: true,
              }}
            />

            <TextField
              label="Tutar"
              fullWidth
              margin="normal"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              error={!!errors.amount}
              helperText={errors.amount}
              InputProps={{
                endAdornment: <InputAdornment position="end">₺</InputAdornment>,
              }}
            />

            <TextField
              label="Açıklama"
              fullWidth
              margin="normal"
              multiline
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              error={!!errors.description}
              helperText={errors.description}
            />

            <FormControl fullWidth margin="normal">
              <InputLabel>Durum</InputLabel>
              <Select
                value={status}
                label="Durum"
                onChange={(e) => setStatus(e.target.value as "paid" | "pending")}
              >
                <MenuItem value="pending">Beklemede</MenuItem>
                <MenuItem value="paid">Ödendi</MenuItem>
              </Select>
            </FormControl>

            {status === "paid" && (
              <>
                <FormControl fullWidth margin="normal" error={!!errors.paymentMethod}>
                  <InputLabel>Ödeme Yöntemi</InputLabel>
                  <Select
                    value={paymentMethod}
                    label="Ödeme Yöntemi"
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <MenuItem value="Nakit">Nakit</MenuItem>
                    <MenuItem value="Kredi Kartı">Kredi Kartı</MenuItem>
                    <MenuItem value="Banka Transferi">Banka Transferi</MenuItem>
                    <MenuItem value="Çek">Çek</MenuItem>
                  </Select>
                  {errors.paymentMethod && (
                    <Typography color="error" variant="caption" sx={{ mt: 0.5, ml: 1.75 }}>
                      {errors.paymentMethod}
                    </Typography>
                  )}
                </FormControl>

                <TextField
                  label="Ödeme Tarihi"
                  fullWidth
                  margin="normal"
                  type="date"
                  value={paymentDate}
                  onChange={(e) => setPaymentDate(e.target.value)}
                  error={!!errors.paymentDate}
                  helperText={errors.paymentDate}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </>
            )}
          </Box>

          <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end", gap: 2 }}>
            <Button variant="outlined" onClick={onClose}>
              İptal
            </Button>
            <Button variant="contained" onClick={handleSubmit}>
              {mode === "add" ? "Oluştur" : "Kaydet"}
            </Button>
          </Box>
        </Box>
      </Drawer>

      {/* Patient Selection Drawer */}
      <Drawer
        anchor="right"
        open={patientDrawerOpen}
        onClose={() => setPatientDrawerOpen(false)}
      >
        <Box sx={{ width: 300, p: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6">Hasta Seç</Typography>
            <IconButton onClick={() => setPatientDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <TextField
            fullWidth
            placeholder="Hasta ara..."
            variant="outlined"
            value={patientSearchTerm}
            onChange={(e) => setPatientSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
          <Divider sx={{ mb: 2 }} />
          {patientsLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
              <CircularProgress />
            </Box>
          ) : patientsError ? (
            <Typography color="error">{patientsError}</Typography>
          ) : (
            <List>
              {filteredPatients.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", py: 2 }}>
                  Hasta bulunamadı.
                </Typography>
              ) : (
                filteredPatients.map((p) => (
                  <ListItem key={p.id} disablePadding>
                    <ListItemButton
                      onClick={() => {
                        setSelectedPatient(p);
                        setPatientDrawerOpen(false);
                      }}
                    >
                      <ListItemText primary={p.name} secondary={p.phone} />
                    </ListItemButton>
                  </ListItem>
                ))
              )}
            </List>
          )}
        </Box>
      </Drawer>
    </>
  );
}

