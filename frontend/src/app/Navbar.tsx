"use client";

import { AppBar, Toolbar, Typography, Button, IconButton, Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BarChartIcon from "@mui/icons-material/BarChart";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import { useAuth } from "@adolf94/ar-auth-client";
import { useState } from "react";

export default function Navbar() {
  const { user, login, logout, isLoading } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const menuItems = [
    { text: "Accounts", icon: <DashboardIcon />, href: "/accounts" },
    { text: "Journals", icon: <ReceiptIcon />, href: "/journals" },
    { text: "Reports", icon: <BarChartIcon />, href: "/reports" },
  ];

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: "1px solid #E2E8F0" }}>
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, display: { md: "none" } }}
        >
          <MenuIcon />
        </IconButton>

        <AccountBalanceWalletIcon sx={{ color: "primary.main", mr: 1.5, fontSize: 28 }} />
        
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: "-0.5px" }}>
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
            Santorini <span style={{ color: "#0891B2" }}>Accounting</span>
          </Link>
        </Typography>

        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
          {menuItems.map((item) => (
            <Link key={item.text} href={item.href} passHref style={{ textDecoration: "none", color: "inherit" }}>
              <Button color="inherit" startIcon={item.icon}>{item.text}</Button>
            </Link>
          ))}
        </Box>
        
        <Box sx={{ ml: 2, display: "flex", alignItems: "center" }}>
          {isLoading ? (
            <Button disabled size="small">Loading...</Button>
          ) : user ? (
            <>
              <Typography variant="body2" sx={{ mr: 1.5, fontWeight: 600, display: { xs: "none", sm: "block" } }}>
                {user.name === "Prototype User" ? "HybridjR" : user.name}
              </Typography>
              <Button variant="outlined" color="primary" size="small" onClick={() => logout()}>Logout</Button>
            </>
          ) : (
            <Button variant="contained" color="primary" size="small" onClick={() => login()}>Login</Button>
          )}
        </Box>
      </Toolbar>

      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={drawerOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 240, borderRadius: "0 12px 12px 0" },
        }}
      >
        <Box onClick={handleDrawerToggle} sx={{ p: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <AccountBalanceWalletIcon sx={{ color: "primary.main", mr: 1, fontSize: 24 }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Santorini Menu
            </Typography>
          </Box>
          <List>
            {menuItems.map((item) => (
              <Link key={item.text} href={item.href} style={{ textDecoration: "none", color: "inherit" }}>
                <ListItem disablePadding>
                  <ListItemButton sx={{ borderRadius: 2, mb: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 40, color: "primary.main" }}>{item.icon}</ListItemIcon>
                    <ListItemText>
                      <Typography sx={{ fontWeight: 600 }}>{item.text}</Typography>
                    </ListItemText>
                  </ListItemButton>
                </ListItem>
              </Link>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
