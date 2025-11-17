"use client";

import { useState, useEffect } from "react";
import { Box, Typography, Paper, Grid, Card, CardContent } from "@mui/material";
import Sidebar from "../components/Sidebar";
import PeopleIcon from "@mui/icons-material/People";
import EventIcon from "@mui/icons-material/Event";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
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

type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  complaint: string;
  procedure: string;
};

type Doctor = {
  id: string;
  name: string;
  phone: string;
  email: string;
  specialization: string;
  experience: number;
  status: "active" | "inactive";
};

type DbResponse = {
  bills: Bill[];
  patients: Patient[];
  appointments: Appointment[];
  doctors: Doctor[];
};

export default function Home() {
  const [totalPatients, setTotalPatients] = useState(0);
  const [todayAppointments, setTodayAppointments] = useState(0);
  const [monthlyRevenue, setMonthlyRevenue] = useState(0);
  const [totalDoctors, setTotalDoctors] = useState(0);
  const [revenueData, setRevenueData] = useState<{ date: string; revenue: number }[]>([]);
  const [appointmentData, setAppointmentData] = useState<{ date: string; count: number }[]>([]);
  const [recentActivities, setRecentActivities] = useState<Array<{
    type: string;
    description: string;
    date: string;
    time: string;
  }>>([]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
    }).format(amount);
  };

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        // Statik dosya isteği için fetch kullan (axios'un baseURL'inden etkilenmez)
        const response = await fetch("/db.json");
        const data: DbResponse = await response.json();
        
        // Veri yapısını kontrol et
        const dataChecked = data || {};
        
        // Toplam hasta sayısı
        const patients = Array.isArray(dataChecked.patients) ? dataChecked.patients : [];
        setTotalPatients(patients.length);
        
        // Toplam doktor sayısı
        const doctors = Array.isArray(dataChecked.doctors) ? dataChecked.doctors : [];
        setTotalDoctors(doctors.length);
        
        // Bugünkü randevular
        const today = new Date().toISOString().split("T")[0];
        const appointments = Array.isArray(dataChecked.appointments) ? dataChecked.appointments : [];
        const todayApps = appointments.filter((apt) => apt.date === today);
        setTodayAppointments(todayApps.length);
        
        // Bu ayki gelir
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        const bills = Array.isArray(dataChecked.bills) ? dataChecked.bills : [];
        const monthlyBills = bills.filter((bill) => {
          const billDate = new Date(bill.date);
          return (
            billDate.getMonth() === currentMonth &&
            billDate.getFullYear() === currentYear &&
            bill.status === "paid"
          );
        });
        const revenue = monthlyBills.reduce((sum, bill) => sum + bill.amount, 0);
        setMonthlyRevenue(revenue);
        
        // Son 7 günlük gelir verisi (alan grafiği için)
        const last7Days: { date: string; revenue: number }[] = [];
        for (let i = 6; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split("T")[0];
          const dayBills = bills.filter(
            (bill) => bill.date === dateStr && bill.status === "paid"
          );
          const dayRevenue = dayBills.reduce((sum, bill) => sum + bill.amount, 0);
          last7Days.push({
            date: date.toLocaleDateString("tr-TR", { day: "numeric", month: "short" }),
            revenue: dayRevenue,
          });
        }
        setRevenueData(last7Days);
        
        // Son 7 günlük randevu verisi
        const last7DaysAppointments: { date: string; count: number }[] = [];
        for (let i = 6; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split("T")[0];
          const dayApps = appointments.filter((apt) => apt.date === dateStr);
          last7DaysAppointments.push({
            date: date.toLocaleDateString("tr-TR", { day: "numeric", month: "short" }),
            count: dayApps.length,
          });
        }
        setAppointmentData(last7DaysAppointments);
        
        // Son aktiviteler - Son 5 fatura ve randevu
        const activities: Array<{
          type: string;
          description: string;
          date: string;
          time: string;
        }> = [];
        
        // Son faturalaralar
        const sortedBills = [...bills].sort((a, b) => {
          const dateA = new Date(a.date).getTime();
          const dateB = new Date(b.date).getTime();
          return dateB - dateA;
        });
        
        sortedBills.slice(0, 3).forEach((bill) => {
          activities.push({
            type: "Fatura",
            description: `${bill.patientName} - ${bill.description} (${formatCurrency(bill.amount)})`,
            date: bill.date,
            time: bill.paymentDate || bill.date,
          });
        });
        
        // Son randevular
        const sortedAppointments = [...appointments].sort((a, b) => {
          const dateA = new Date(a.date + " " + a.time).getTime();
          const dateB = new Date(b.date + " " + b.time).getTime();
          return dateB - dateA;
        });
        
        sortedAppointments.slice(0, 2).forEach((apt) => {
          activities.push({
            type: "Randevu",
            description: `${apt.patientName} - ${apt.procedure}`,
            date: apt.date,
            time: apt.time,
          });
        });
        
        // Tarihe göre sırala
        activities.sort((a, b) => {
          const dateA = new Date(a.date + " " + a.time).getTime();
          const dateB = new Date(b.date + " " + b.time).getTime();
          return dateB - dateA;
        });
        
        setRecentActivities(activities.slice(0, 5));
      } catch (err) {
        console.error("Dashboard verileri yüklenirken hata:", err);
        // Hata durumunda varsayılan değerler
        setTotalPatients(0);
        setTotalDoctors(0);
        setTodayAppointments(0);
        setMonthlyRevenue(0);
        setRevenueData([]);
        setAppointmentData([]);
        setRecentActivities([]);
      }
    };
    
    loadDashboardData();
  }, []);

  // Alan grafiği için maksimum değeri bul
  const maxRevenue = Math.max(...revenueData.map((d) => d.revenue), 1);
  const maxAppointments = Math.max(...appointmentData.map((d) => d.count), 1);

  // SVG alan grafiği oluştur
  const renderAreaChart = (data: { date: string; value: number }[], maxValue: number, color: string) => {
    if (data.length === 0) return null;
    
    const width = 600;
    const height = 200;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    // Noktaları hesapla
    const points = data.map((item, index) => {
      const x = padding + (index / (data.length - 1)) * chartWidth;
      const y = padding + chartHeight - (item.value / maxValue) * chartHeight;
      return { x, y, value: item.value };
    });
    
    // Alan grafiği path'i oluştur
    let path = `M ${points[0].x} ${height - padding}`;
    points.forEach((point) => {
      path += ` L ${point.x} ${point.y}`;
    });
    path += ` L ${points[points.length - 1].x} ${height - padding} Z`;
    
    // Çizgi path'i oluştur
    let linePath = `M ${points[0].x} ${points[0].y}`;
    points.slice(1).forEach((point) => {
      linePath += ` L ${point.x} ${point.y}`;
    });
    
    return (
      <svg width={width} height={height} style={{ overflow: "visible" }}>
        {/* Grid çizgileri */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = padding + chartHeight * (1 - ratio);
          return (
            <line
              key={ratio}
              x1={padding}
              y1={y}
              x2={width - padding}
              y2={y}
              stroke="#e0e0e0"
              strokeWidth={1}
              strokeDasharray="2,2"
            />
          );
        })}
        
        {/* Alan grafiği */}
        <path d={path} fill={color} fillOpacity={0.3} />
        
        {/* Çizgi */}
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Noktalar */}
        {points.map((point, index) => (
          <g key={index}>
            <circle cx={point.x} cy={point.y} r={5} fill={color} />
            <text
              x={point.x}
              y={point.y - 10}
              textAnchor="middle"
              fontSize="12"
              fill="#666"
              fontWeight={600}
            >
              {point.value}
            </text>
          </g>
        ))}
        
        {/* X ekseni etiketleri */}
        {data.map((item, index) => {
          const x = padding + (index / (data.length - 1)) * chartWidth;
          return (
            <text
              key={index}
              x={x}
              y={height - padding + 20}
              textAnchor="middle"
              fontSize="11"
              fill="#666"
            >
              {item.date}
            </text>
          );
        })}
      </svg>
    );
  };

  return (
    <Sidebar>
      <Box>
        <Typography variant="h4" gutterBottom>
          Gösterge Paneli
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Diş Hekimi Yönetim Sistemi - Genel Bakış
        </Typography>

        {/* İstatistik Kartları */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: "primary.main", color: "white", height: "100%" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <PeopleIcon sx={{ fontSize: 40 }} />
                  <Box>
                    <Typography variant="h4" fontWeight={600}>
                      {totalPatients}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      Toplam Hasta
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: "success.main", color: "white", height: "100%" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <EventIcon sx={{ fontSize: 40 }} />
                  <Box>
                    <Typography variant="h4" fontWeight={600}>
                      {todayAppointments}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      Bugünkü Randevu
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: "warning.main", color: "white", height: "100%" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <AttachMoneyIcon sx={{ fontSize: 40 }} />
                  <Box>
                    <Typography variant="h4" fontWeight={600}>
                      {formatCurrency(monthlyRevenue)}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      Bu Ayki Gelir
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ bgcolor: "info.main", color: "white", height: "100%" }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <LocalHospitalIcon sx={{ fontSize: 40 }} />
                  <Box>
                    <Typography variant="h4" fontWeight={600}>
                      {totalDoctors}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      Toplam Doktor
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Grafikler */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {/* Gelir Grafiği - Alan Grafiği */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={2} sx={{ p: 3 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
                <TrendingUpIcon color="primary" />
                <Typography variant="h6" fontWeight={600}>
                  Son 7 Günlük Gelir Trendi
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "center", overflowX: "auto" }}>
                {renderAreaChart(
                  revenueData.map((d) => ({ date: d.date, value: d.revenue })),
                  maxRevenue,
                  "#1976d2"
                )}
              </Box>
            </Paper>
          </Grid>

          {/* Randevu Grafiği - Alan Grafiği */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={2} sx={{ p: 3 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
                <EventIcon color="success" />
                <Typography variant="h6" fontWeight={600}>
                  Son 7 Günlük Randevu Trendi
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "center", overflowX: "auto" }}>
                {renderAreaChart(
                  appointmentData.map((d) => ({ date: d.date, value: d.count })),
                  maxAppointments,
                  "#2e7d32"
                )}
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* Son Aktiviteler */}
        <Paper elevation={2} sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Son Aktiviteler
          </Typography>
          {recentActivities.length > 0 ? (
            <Box sx={{ mt: 2 }}>
              {recentActivities.map((activity, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    p: 2,
                    mb: 1,
                    borderRadius: 2,
                    bgcolor: index % 2 === 0 ? "action.hover" : "transparent",
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: activity.type === "Fatura" ? "primary.main" : "success.main",
                    }}
                  />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body1" fontWeight={500}>
                      {activity.description}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {activity.type} • {new Date(activity.date).toLocaleDateString("tr-TR")} • {activity.time}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Henüz aktivite bulunmamaktadır.
            </Typography>
          )}
        </Paper>
      </Box>
    </Sidebar>
  );
}
