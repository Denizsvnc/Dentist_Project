"use client";
import Link from "next/link";
import React, { useState } from "react";
import {
  Drawer,
  IconButton,
  Box,
  Toolbar,
  AppBar,
  Typography,
  useTheme,
  useMediaQuery,
  Divider,
  Avatar,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import PersonIcon from "@mui/icons-material/Person";
import { usePathname, useRouter } from "next/navigation";
import useAuth from "../store/auth";

const drawerWidth = 260;

export default function Sidebar({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const drawer = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", bgcolor: "background.paper" }}>
      {/* Header - Compact */}
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "white",
          p: 2,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          background: "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)",
        }}
      >
        <Avatar
          sx={{
            bgcolor: "rgba(255,255,255,0.25)",
            width: 40,
            height: 40,
          }}
        >
          <PersonIcon sx={{ fontSize: 24 }} />
        </Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography 
            variant="subtitle2" 
            sx={{ 
              fontWeight: 600, 
              fontSize: "0.875rem",
              lineHeight: 1.2,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {user.name || "Kullanıcı"}
          </Typography>
          <Typography 
            variant="caption" 
            sx={{ 
              opacity: 0.9, 
              fontSize: "0.75rem",
              display: "block",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {user.email || "kullanici@example.com"}
          </Typography>
        </Box>
      </Box>

      <Divider />

    
      <Box sx={{ flex: 1, pt: 2, px: 1.5 }}>
        <Button 
    variant="contained"
    color="primary"
    fullWidth
    className="menuButton"
    component={Link}
    href="/"
  >
  Gösterge Paneli

  </Button> <Divider sx={{ my: 1, opacity: 0.3 }} />
        <Button 
    variant="contained"
    color="primary"
    fullWidth
    component={Link}
    href="/Patient"
  >
    Hasta Yönetimi
  </Button> <Divider sx={{ my: 1, opacity: 0.3 }} />
  <Button 
    variant="contained"
    color="primary"
    fullWidth
    className="menuButton"
    component={Link}
    href="/Meeting"
  >
    Randevu Yönetimi

  </Button> <Divider sx={{ my: 1, opacity: 0.3 }} />
  <Button 
    variant="contained"
    color="primary"
    fullWidth
    className="menuButton"
    component={Link}
    href="/Doctor"
  >
  Doktor Yönetimi

  </Button> <Divider sx={{ my: 1, opacity: 0.3 }} />

  <Button 
    variant="contained"
    color="primary"
    fullWidth
    className="menuButton"
    component={Link}
    href="/Billing"
  >
    Faturalama & Ödemeler

  </Button> <Divider sx={{ my: 1, opacity: 0.3 }} />
  <Button 
    variant="contained"
    color="primary"
    fullWidth
    className="menuButton"
    component={Link}
    href="/Raporlar"
  >
    Raporlar

  </Button> <Divider sx={{ my: 1, opacity: 0.3 }} />
  <Button 
    variant="contained"
    color="primary"
    fullWidth
    className="menuButton"
    component={Link}
    href="/Ayarlar"
  >
    Ayarlar

  </Button> <Divider sx={{ my: 1, opacity: 0.3 }} />
  <Button 
    variant="contained"
    color="primary"
    fullWidth
    className="menuButton"
    onClick={handleLogout}
    sx={{
    backgroundColor: "rgb(135, 6, 6) !important",
    color: "white !important",
    "&:hover": {
      backgroundColor: "#0f1115 !important",
    },
  
  }}
  >
    Çıkış Yap

  </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          bgcolor: "background.paper",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar sx={{ minHeight: "64px !important" }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: "none" }, color: "text.primary" }}
          >
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ color: "text.primary", fontWeight: 600 }}
          >
            Diş Hekimi Yönetim Sistemi
          </Typography>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              borderRight: "1px solid",
              borderColor: "divider",
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}

