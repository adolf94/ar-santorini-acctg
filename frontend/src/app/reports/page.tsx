"use client";

import { Box, Card, CardContent, Container, Typography, AppBar, Toolbar, Button, IconButton, Avatar, Grid } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BarChartIcon from "@mui/icons-material/BarChart";
import Link from "next/link";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TimelineIcon from "@mui/icons-material/Timeline";

export default function ReportsDashboard() {
  const reports = [
    {
      title: "Balance Sheet",
      description: "View the organization's assets, liabilities, and equity at a specific point in time.",
      icon: <AccountBalanceIcon sx={{ fontSize: 48, color: "primary.main", mb: 2 }} />,
      href: "/reports/balance-sheet"
    },
    {
      title: "Income Statement",
      description: "Also known as Profit & Loss. Shows revenues and expenses over a period.",
      icon: <TrendingUpIcon sx={{ fontSize: 48, color: "success.main", mb: 2 }} />,
      href: "/reports/income-statement"
    },
    {
      title: "Cash Flow Statement",
      description: "Details the cash entering and leaving the organization through various activities.",
      icon: <TimelineIcon sx={{ fontSize: 48, color: "primary.light", mb: 2 }} />,
      href: "/reports/cash-flow"
    }
  ];

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>


      <Container maxWidth="lg" sx={{ mt: 8, mb: 8, flexGrow: 1 }}>
        <Box sx={{ mb: 6 }}>
          <Typography variant="h3" gutterBottom sx={{ fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }, fontWeight: 800, letterSpacing: "-0.5px" }}>
            Financial Reports
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Select a report below to view detailed financial insights.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {reports.map((report, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Link href={report.href} passHref style={{ textDecoration: 'none' }}>
                <Card sx={{ height: '100%', cursor: 'pointer', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 3 } }}>
                  <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                    {report.icon}
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: "text.primary" }}>
                      {report.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {report.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
