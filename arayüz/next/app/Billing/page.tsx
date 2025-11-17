"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import BillingList from "../../components/BillingList";
import BillingModal from "../../components/BillingModal";
import { Box, Typography, Button, TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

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

export default function BillingPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit">("add");
  const [selectedBill, setSelectedBill] = useState<Bill | undefined>(undefined);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleAddClick = () => {
    setModalMode("add");
    setSelectedBill(undefined);
    setModalOpen(true);
  };

  const handleEditClick = (bill: Bill) => {
    setModalMode("edit");
    setSelectedBill(bill);
    setModalOpen(true);
  };

  const handleViewInvoiceClick = (bill: Bill) => {
    // Fatura görüntüleme işlemi (ileride PDF oluşturma vs. eklenebilir)
    console.log("Fatura görüntüleniyor:", bill);
    alert(`Fatura No: ${bill.invoiceNumber}\nHasta: ${bill.patientName}\nTutar: ${bill.amount}₺`);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setSelectedBill(undefined);
  };

  const handleSave = (billData: Omit<Bill, "id"> & { id?: string }) => {
    // Burada API çağrısı yapılabilir
    console.log("Kaydediliyor:", billData);
    // Şimdilik sadece console'a yazdırıyoruz
    // Gerçek uygulamada burada API'ye POST/PUT isteği gönderilir
  };

  return (
    <Sidebar>
      <Box>
        <Typography variant="h4" gutterBottom>
          Faturalama & Ödemeler
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Burada fatura oluşturabilir ve ödeme kayıtlarını yönetebilirsiniz.
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleAddClick}
            sx={{ backgroundColor: "#1976d2", color: "white", "&:hover": { backgroundColor: "#1565c0" } }}
          >
            Fatura Oluştur
          </Button>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: "8px", mb: 4 }}>
          <TextField
            fullWidth
            placeholder="Fatura ara..."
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

        {/* Ödeme Kayıtları Listesi */}
        <BillingList
          searchTerm={searchTerm}
          onEdit={handleEditClick}
          onViewInvoice={handleViewInvoiceClick}
        />
      </Box>

      {/* Modal */}
      <BillingModal
        open={modalOpen}
        mode={modalMode}
        bill={selectedBill}
        onClose={handleModalClose}
        onSave={handleSave}
      />
    </Sidebar>
  );
}