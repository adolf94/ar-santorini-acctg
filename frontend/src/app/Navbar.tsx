"use client";

import { AppBar, Toolbar, Typography, Button, IconButton, Avatar, Box } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BarChartIcon from "@mui/icons-material/BarChart";
import Link from "next/link";
import { useAuth } from "@adolf94/ar-auth-client";

export default function Navbar() {
  const { user, login, logout, isLoading } = useAuth();

  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar>
        <AccountBalanceWalletIcon sx={{ color: "primary.main", mr: 2, fontSize: 32 }} />
        <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: "-0.5px" }}>
          Santorini <span style={{ color: "#0891B2" }}>Accounting</span>
        </Typography>
        <Link href="/accounts" passHref style={{ textDecoration: 'none', color: 'inherit' }}>
          <Button color="inherit" startIcon={<DashboardIcon />}>Accounts</Button>
        </Link>
        <Link href="/journals" passHref style={{ textDecoration: 'none', color: 'inherit' }}>
          <Button color="inherit" startIcon={<ReceiptIcon />}>Journals</Button>
        </Link>
        <Link href="/reports" passHref style={{ textDecoration: 'none', color: 'inherit' }}>
          <Button color="inherit" startIcon={<BarChartIcon />}>Reports</Button>
        </Link>
        
        <Box sx={{ ml: 2, display: 'flex', alignItems: 'center' }}>
          {isLoading ? (
            <Button disabled>Loading...</Button>
          ) : user ? (
            <>
              <Typography variant="body2" sx={{ mr: 2, fontWeight: 600 }}>
                {user.name === "Prototype User" ? "HybridjR" : user.name}
              </Typography>
              <Button variant="outlined" color="primary" onClick={() => logout()}>Logout</Button>
            </>
          ) : (
            <Button variant="contained" color="primary" onClick={() => login()}>Login</Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
