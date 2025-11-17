"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import {
  Box,
  Typography,
  Paper,
  Tabs,
  Tab,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

type User = {
  id: string;
  username: string;
  email: string;
  role: "admin" | "user" | "doctor";
  status: "active" | "inactive";
};

type TabPanelProps = {
  children?: React.ReactNode;
  index: number;
  value: number;
};

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`settings-tabpanel-${index}`}
      aria-labelledby={`settings-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

export default function SettingsPage() {
  const [tabValue, setTabValue] = useState(0);
  const [users, setUsers] = useState<User[]>([
    { id: "1", username: "admin", email: "admin@example.com", role: "admin", status: "active" },
    { id: "2", username: "deniz", email: "deniz@example.com", role: "user", status: "active" },
    { id: "3", username: "doktor1", email: "doktor1@example.com", role: "doctor", status: "active" },
  ]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleEditUser = (user: User) => {
    console.log("Kullanıcı düzenleniyor:", user);
    // Modal açılabilir
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm("Bu kullanıcıyı silmek istediğinize emin misiniz?")) {
      setUsers(users.filter((u) => u.id !== userId));
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "admin":
        return "Yönetici";
      case "doctor":
        return "Doktor";
      case "user":
        return "Kullanıcı";
      default:
        return role;
    }
  };

  return (
    <Sidebar>
      <Box>
        <Typography variant="h4" gutterBottom>
          Ayarlar
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Sistem ayarlarını ve kullanıcı yönetimini buradan yapabilirsiniz.
        </Typography>

        <Paper elevation={2}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs value={tabValue} onChange={handleTabChange} aria-label="settings tabs">
              <Tab label="Kullanıcı Yönetimi" />
              <Tab label="Kullanıcı Giriş" />
              <Tab label="Yetki Seviyeleri" />
            </Tabs>
          </Box>

          {/* Kullanıcı Yönetimi */}
          <TabPanel value={tabValue} index={0}>
            <Box sx={{ p: 3 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Typography variant="h6">Kullanıcı Yönetimi</Typography>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<AddIcon />}
                  sx={{ backgroundColor: "#1976d2", color: "white", "&:hover": { backgroundColor: "#1565c0" } }}
                >
                  Yeni Kullanıcı
                </Button>
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: "primary.main" }}>
                      <TableCell sx={{ color: "white", fontWeight: 600 }}>Kullanıcı Adı</TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 600 }}>E-posta</TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 600 }}>Rol</TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 600 }}>Durum</TableCell>
                      <TableCell sx={{ color: "white", fontWeight: 600, textAlign: "center" }}>
                        İşlemler
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow
                        key={user.id}
                        sx={{
                          "&:hover": {
                            bgcolor: "action.hover",
                          },
                        }}
                      >
                        <TableCell>{user.username}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{getRoleLabel(user.role)}</TableCell>
                        <TableCell>
                          <Chip
                            label={user.status === "active" ? "Aktif" : "Pasif"}
                            color={user.status === "active" ? "success" : "default"}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                            <IconButton
                              color="primary"
                              onClick={() => handleEditUser(user)}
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
                            <IconButton
                              color="error"
                              onClick={() => handleDeleteUser(user.id)}
                              size="small"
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
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </TabPanel>

          {/* Kullanıcı Giriş */}
          <TabPanel value={tabValue} index={1}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>
                Kullanıcı Giriş Ayarları
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3, maxWidth: 600 }}>
                <TextField
                  label="Oturum Süresi (dakika)"
                  type="number"
                  defaultValue={30}
                  fullWidth
                  helperText="Kullanıcı oturumunun otomatik kapanma süresi"
                />
                <TextField
                  label="Maksimum Deneme Hakkı"
                  type="number"
                  defaultValue={5}
                  fullWidth
                  helperText="Yanlış şifre denemesi sonrası hesap kilitlenme sayısı"
                />
                <FormControl fullWidth>
                  <InputLabel>İki Faktörlü Doğrulama</InputLabel>
                  <Select defaultValue="disabled" label="İki Faktörlü Doğrulama">
                    <MenuItem value="enabled">Aktif</MenuItem>
                    <MenuItem value="disabled">Pasif</MenuItem>
                  </Select>
                </FormControl>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ alignSelf: "flex-start", backgroundColor: "#1976d2", color: "white", "&:hover": { backgroundColor: "#1565c0" } }}
                >
                  Ayarları Kaydet
                </Button>
              </Box>
            </Box>
          </TabPanel>

          {/* Yetki Seviyeleri */}
          <TabPanel value={tabValue} index={2}>
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 3 }}>
                Yetki Seviyeleri
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <Paper elevation={1} sx={{ p: 2 }}>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Yönetici (Admin)
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    • Tüm sistem ayarlarına erişim
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    • Kullanıcı yönetimi
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    • Rapor görüntüleme ve düzenleme
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • Tüm verilere tam erişim
                  </Typography>
                </Paper>
                <Paper elevation={1} sx={{ p: 2 }}>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Doktor
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    • Hasta yönetimi
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    • Randevu yönetimi
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    • Fatura oluşturma
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • Kendi randevularını görüntüleme
                  </Typography>
                </Paper>
                <Paper elevation={1} sx={{ p: 2 }}>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Kullanıcı
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    • Sınırlı veri görüntüleme
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    • Rapor görüntüleme (sadece okuma)
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    • Sistem ayarlarına erişim yok
                  </Typography>
                </Paper>
              </Box>
            </Box>
          </TabPanel>
        </Paper>
      </Box>
    </Sidebar>
  );
}

