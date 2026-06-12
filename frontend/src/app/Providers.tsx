"use client";

import { AuthProvider, useAuth } from "@adolf94/ar-auth-client";
import { ReactNode, useEffect, useState } from "react";
import { Box, Card, Typography, Button, CircularProgress } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import GoogleIcon from "@mui/icons-material/Google";
import TelegramIcon from "@mui/icons-material/Telegram";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import ThemeRegistry from "./ThemeRegistry";
import Navbar from "./Navbar";

function AuthGuard({ children }: { children: ReactNode }) {
  const { user, login, isLoading } = useAuth();

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", bgcolor: "#F8FAFC" }}>
        <Box sx={{ textAlign: "center" }}>
          <CircularProgress color="primary" sx={{ mb: 2 }} />
          <Typography variant="body1" color="text.secondary">
            Verifying credentials...
          </Typography>
        </Box>
      </Box>
    );
  }

  if (!user) {
    return (
      <Box sx={{ display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", bgcolor: "#F8FAFC", p: 3 }}>
        <Card sx={{ maxWidth: 400, width: "100%", p: 5, textAlign: "center", border: "1px solid #E2E8F0", borderRadius: 3, boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)" }}>
          <AccountBalanceWalletIcon sx={{ color: "primary.main", fontSize: 64, mb: 3 }} />
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1.5, letterSpacing: "-0.75px", color: "text.primary" }}>
            Santorini <span style={{ color: "#0891B2" }}>Accounting</span>
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
            Subdivision HOA Financial Portal. Please sign in to access your administrative dashboard.
          </Typography>
          <Button variant="contained" color="primary" size="large" fullWidth onClick={() => login()} sx={{ py: 1.8, fontSize: "1rem", fontWeight: 700, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}>
            Sign In
            <Box sx={{ display: "inline-flex", ml: 1.5 }}>
              {/* Google Badge */}
              <Box sx={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                bgcolor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
                zIndex: 3,
                position: "relative"
              }}>
                <GoogleIcon sx={{ fontSize: 16, color: "#EA4335" }} />
              </Box>
              {/* Telegram Badge */}
              <Box sx={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                bgcolor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
                marginLeft: "-8px",
                zIndex: 2,
                position: "relative"
              }}>
                <TelegramIcon sx={{ fontSize: 16, color: "#24A1DE" }} />
              </Box>
              {/* Passkey (Fingerprint) Badge */}
              <Box sx={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                bgcolor: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 4px rgba(0,0,0,0.12)",
                marginLeft: "-8px",
                zIndex: 1,
                position: "relative"
              }}>
                <FingerprintIcon sx={{ fontSize: 16, color: "#374151" }} />
              </Box>
            </Box>
          </Button>
        </Card>
      </Box>
    );
  }

  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default function Providers({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <ThemeRegistry>{children}</ThemeRegistry>;
  }

  const authConfig = {
    authority: "https://auth.adolfrey.com/api",
    clientId: "santorini-acctg",
    redirectUri: window.location.origin + "/callback",
    scope: "openid profile email",
    isPrototype: true,
  };

  return (
    <AuthProvider config={authConfig}>
      <ThemeRegistry>
        <AuthGuard>{children}</AuthGuard>
      </ThemeRegistry>
    </AuthProvider>
  );
}
