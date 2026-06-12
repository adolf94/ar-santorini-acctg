"use client";

import { Box, Card, CardContent, Container, Grid, Typography, Button, AppBar, Toolbar, IconButton, Avatar } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BarChartIcon from "@mui/icons-material/BarChart";
import AddIcon from "@mui/icons-material/Add";
import Link from "next/link";
import { useAuth } from "@adolf94/ar-auth-client";
import { useState, useEffect } from "react";

function WelcomeMessage() {
  const { user } = useAuth();
  const displayName = user ? (user.name === "Prototype User" ? "HybridjR" : user.name) : "Admin";
  return <>Welcome back, {displayName}</>;
}

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Container maxWidth="lg" sx={{ mt: 8, mb: 8, flexGrow: 1 }}>
        <Grid container spacing={4} sx={{ alignItems: "center", mb: 6 }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="h3" gutterBottom sx={{ fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }, fontWeight: 800, letterSpacing: "-0.5px" }}>
              {mounted ? <WelcomeMessage /> : "Welcome back, Admin"}
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, fontSize: { xs: "1rem", sm: "1.25rem" } }}>
              Here's an overview of the HOA financials for this period.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }} sx={{ textAlign: { xs: "left", md: "right" } }}>
            <Link href="/journals?new=true" passHref style={{ textDecoration: 'none' }}>
              <Button variant="contained" color="primary" startIcon={<AddIcon />} size="large">
                New Transaction
              </Button>
            </Link>
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent>
                <Typography color="text.secondary" gutterBottom variant="subtitle2" sx={{ textTransform: "uppercase", fontWeight: 600 }}>
                  Operating Cash
                </Typography>
                <Typography variant="h4" sx={{ color: "primary.main" }}>
                  ₱45,231.00
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent>
                <Typography color="text.secondary" gutterBottom variant="subtitle2" sx={{ textTransform: "uppercase", fontWeight: 600 }}>
                  Accounts Receivable
                </Typography>
                <Typography variant="h4" sx={{ color: "secondary.main" }}>
                  ₱12,450.00
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent>
                <Typography color="text.secondary" gutterBottom variant="subtitle2" sx={{ textTransform: "uppercase", fontWeight: 600 }}>
                  Total Expenses (YTD)
                </Typography>
                <Typography variant="h4">
                  ₱32,100.50
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent>
                <Typography color="text.secondary" gutterBottom variant="subtitle2" sx={{ textTransform: "uppercase", fontWeight: 600 }}>
                  Net Income
                </Typography>
                <Typography variant="h4" sx={{ color: "#22C55E" }}>
                  ₱18,400.00
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={12}>
            <Card sx={{ mt: 4, minHeight: 400, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography variant="h6" color="text.secondary">
                Financial Chart Placeholder (E.g. Income vs Expense over time)
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
