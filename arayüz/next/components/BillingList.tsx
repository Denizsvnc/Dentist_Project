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
import ReceiptIcon from "@mui/icons-material/Receipt";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";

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

type BillingListProps = {
  bills?: Bill[];
  searchTerm?: string;
  onEdit?: (bill: Bill) => void;
  onViewInvoice?: (bill: Bill) => void;
};

type DbResponse = {
  bills: Bill[];
};

export default function BillingList({
  bills = [],
  searchTerm = "",
  onEdit,
  onViewInvoice,
}: BillingListProps) {
  const [allBills, setAllBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBills = async () => {
      try {
        setLoading(true);
        const response = await fetch("/db.json");
        const data: DbResponse = await response.json();
        setAllBills(data.bills || []);
        setError(null);
      } catch (err) {
        console.error("Faturalar yüklenirken hata:", err);
        setError("Faturalar yüklenirken bir hata oluştu.");
        setAllBills([]);
      } finally {
        setLoading(false);
      }
    };

    if (bills && bills.length > 0) {
      setAllBills(bills);
      setLoading(false);
    } else {
      fetchBills();
    }
  }, []);

  const filteredBills = searchTerm
    ? allBills.filter(
        (bill) =>
          bill.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
          bill.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          bill.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allBills;

  const handleEdit = (bill: Bill) => {
    if (onEdit) {
      onEdit(bill);
    } else {
      console.log("Düzenle:", bill);
    }
  };

  const handleViewInvoice = (bill: Bill) => {
    if (onViewInvoice) {
      onViewInvoice(bill);
    } else {
      console.log("Faturayı Görüntüle:", bill);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
    }).format(amount);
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
          overflowX: "auto",
        }}
      >
        <Table sx={{ minWidth: 1200, tableLayout: "auto" }}>
          <TableHead>
            <TableRow sx={{ bgcolor: "primary.main" }}>
              <TableCell sx={{ color: "white", fontWeight: 600, minWidth: 120 }}>
                Fatura No
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, minWidth: 150 }}>
                Hasta
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, minWidth: 110 }}>
                Tarih
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, minWidth: 200 }}>
                Açıklama
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, minWidth: 120 }}>
                Tutar
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, minWidth: 80, textAlign: "center" }}>
                Durum
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, minWidth: 150 }}>
                Ödeme Yöntemi
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600, textAlign: "center", minWidth: 150 }}>
                İşlemler
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredBills.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    {searchTerm
                      ? `"${searchTerm}" için fatura bulunamadı.`
                      : "Henüz fatura kaydı bulunmamaktadır."}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredBills.map((bill) => (
                <TableRow
                  key={bill.id}
                  sx={{
                    "&:hover": {
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  <TableCell>
                    {bill.invoiceNumber}
                  </TableCell>
                  <TableCell>
                    {bill.patientName}
                  </TableCell>
                  <TableCell>{bill.date}</TableCell>
                  <TableCell>
                    {bill.description}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{formatCurrency(bill.amount)}</TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    {bill.status === "paid" ? (
                      <CheckCircleIcon sx={{ color: "#2e7d32", fontSize: 24 }} />
                    ) : (
                      <PendingIcon sx={{ color: "#ed6c02", fontSize: 24 }} />
                    )}
                  </TableCell>
                  <TableCell>
                    {bill.paymentMethod || "-"}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1, justifyContent: "center", alignItems: "center" }}>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<ReceiptIcon />}
                        onClick={() => handleViewInvoice(bill)}
                        sx={{
                          borderColor: "#1976d2",
                          color: "#1976d2",
                          borderWidth: "2px",
                          px: 1.5,
                          py: 0.5,
                          whiteSpace: "nowrap",
                          fontSize: "0.7rem",
                          minWidth: "auto",
                          "&:hover": {
                            borderColor: "#1565c0",
                            borderWidth: "2px",
                            backgroundColor: "rgba(25, 118, 210, 0.04)",
                          },
                        }}
                      >
                        Fatura
                      </Button>
                      <IconButton
                        color="primary"
                        onClick={() => handleEdit(bill)}
                        size="small"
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

