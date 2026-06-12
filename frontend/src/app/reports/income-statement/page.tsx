"use client";

import { Box, Card, Container, Typography, AppBar, Toolbar, Button, IconButton, Avatar, Table, TableBody, TableCell, TableContainer, TableRow, Divider } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BarChartIcon from "@mui/icons-material/BarChart";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Link from "next/link";

export default function IncomeStatement() {
  const revenues = [
    { name: "HOA Dues Revenue", amount: 45000.00 },
    { name: "Late Fee Income", amount: 1500.00 },
    { name: "Clubhouse Rental", amount: 4000.00 },
  ];
  const totalRevenues = revenues.reduce((acc, curr) => acc + curr.amount, 0);

  const expenses = [
    { name: "Landscaping & Grounds", amount: 12000.00 },
    { name: "Pool Maintenance", amount: 4500.00 },
    { name: "Security Services", amount: 8000.00 },
    { name: "Utilities (Water & Electric)", amount: 5600.50 },
    { name: "Insurance", amount: 2000.00 },
  ];
  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const netIncome = totalRevenues - totalExpenses;

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>


      <Container maxWidth="md" sx={{ mt: 8, mb: 8, flexGrow: 1 }}>
        <Box sx={{ mb: 4, display: "flex", alignItems: "center" }}>
          <Link href="/reports" passHref style={{ textDecoration: 'none' }}>
            <IconButton sx={{ mr: 2 }}><ArrowBackIcon /></IconButton>
          </Link>
          <Box>
            <Typography variant="h3" sx={{ fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }, fontWeight: 800, letterSpacing: "-0.5px" }}>Income Statement</Typography>
            <Typography variant="body1" color="text.secondary">For the Year Ended Dec 31, {new Date().getFullYear()}</Typography>
          </Box>
        </Box>

        <Card sx={{ p: { xs: 2, sm: 4 }, borderRadius: 4, border: "1px solid #E2E8F0" }}>
          {/* REVENUE */}
          <Typography variant="h5" sx={{ fontWeight: 700, color: "success.main", mb: 2, fontSize: { xs: "1.25rem", sm: "1.5rem" } }}>Revenues</Typography>
          <TableContainer component={Box} sx={{ mb: 4 }}>
            <Table size="small">
              <TableBody>
                {revenues.map((item, index) => (
                  <TableRow key={index} sx={{ '& td, & th': { border: 0 } }}>
                    <TableCell sx={{ pl: { xs: 2, sm: 4 }, fontSize: '1rem' }}>{item.name}</TableCell>
                    <TableCell align="right" sx={{ fontSize: '1rem' }}>₱{item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                  </TableRow>
                ))}
                <TableRow sx={{ '& td': { borderTop: '2px solid #E2E8F0', borderBottom: 0 } }}>
                  <TableCell sx={{ fontWeight: 700, fontSize: '1.1rem' }}>Total Revenues</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: '1.1rem', color: "success.main" }}>₱{totalRevenues.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Divider sx={{ my: 4 }} />

          {/* EXPENSES */}
          <Typography variant="h5" sx={{ fontWeight: 700, color: "secondary.main", mb: 2 }}>Expenses</Typography>
          <TableContainer component={Box} sx={{ mb: 4 }}>
            <Table size="small">
              <TableBody>
                {expenses.map((item, index) => (
                  <TableRow key={index} sx={{ '& td, & th': { border: 0 } }}>
                    <TableCell sx={{ pl: { xs: 2, sm: 4 }, fontSize: '1rem' }}>{item.name}</TableCell>
                    <TableCell align="right" sx={{ fontSize: '1rem' }}>₱{item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                  </TableRow>
                ))}
                <TableRow sx={{ '& td': { borderTop: '2px solid #E2E8F0', borderBottom: 0 } }}>
                  <TableCell sx={{ fontWeight: 700, fontSize: '1.1rem' }}>Total Expenses</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>₱{totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Divider sx={{ my: 4, borderBottomWidth: 3 }} />

          {/* NET INCOME */}
          <TableContainer component={Box}>
            <Table size="small">
              <TableBody>
                <TableRow sx={{ '& td': { border: 0 } }}>
                  <TableCell sx={{ fontWeight: 700, fontSize: '1.2rem', color: "primary.main" }}>Net Income</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: '1.2rem', color: netIncome >= 0 ? "success.main" : "error.main" }}>
                    ₱{netIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

        </Card>
      </Container>
    </Box>
  );
}
