"use client";

import { Box, Card, Container, Typography, AppBar, Toolbar, Button, IconButton, Avatar, Table, TableBody, TableCell, TableContainer, TableRow, Paper, Divider } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BarChartIcon from "@mui/icons-material/BarChart";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Link from "next/link";

export default function BalanceSheet() {
  const assets = [
    { name: "Operating Cash", amount: 45231.00 },
    { name: "Reserve Account", amount: 150000.00 },
    { name: "Accounts Receivable", amount: 12450.00 },
  ];
  const totalAssets = assets.reduce((acc, curr) => acc + curr.amount, 0);

  const liabilities = [
    { name: "Accounts Payable", amount: 4500.00 },
    { name: "Prepaid Dues", amount: 1200.00 },
  ];
  const totalLiabilities = liabilities.reduce((acc, curr) => acc + curr.amount, 0);

  const equity = [
    { name: "Retained Earnings", amount: 183581.00 },
    { name: "Net Income", amount: 18400.00 },
  ];
  const totalEquity = equity.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>


      <Container maxWidth="md" sx={{ mt: 8, mb: 8, flexGrow: 1 }}>
        <Box sx={{ mb: 4, display: "flex", alignItems: "center" }}>
          <Link href="/reports" passHref style={{ textDecoration: 'none' }}>
            <IconButton sx={{ mr: 2 }}><ArrowBackIcon /></IconButton>
          </Link>
          <Box>
            <Typography variant="h3">Balance Sheet</Typography>
            <Typography variant="body1" color="text.secondary">As of {new Date().toLocaleDateString()}</Typography>
          </Box>
        </Box>

        <Card sx={{ p: 4, borderRadius: 4 }}>
          {/* ASSETS */}
          <Typography variant="h5" sx={{ fontWeight: 700, color: "primary.main", mb: 2 }}>Assets</Typography>
          <TableContainer component={Box} sx={{ mb: 4 }}>
            <Table size="small">
              <TableBody>
                {assets.map((item, index) => (
                  <TableRow key={index} sx={{ '& td, & th': { border: 0 } }}>
                    <TableCell sx={{ pl: 4, fontSize: '1rem' }}>{item.name}</TableCell>
                    <TableCell align="right" sx={{ fontSize: '1rem' }}>₱{item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                  </TableRow>
                ))}
                <TableRow sx={{ '& td': { borderTop: '2px solid #E2E8F0', borderBottom: 0 } }}>
                  <TableCell sx={{ fontWeight: 700, fontSize: '1.1rem' }}>Total Assets</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: '1.1rem', color: "primary.main" }}>₱{totalAssets.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Divider sx={{ my: 4 }} />

          {/* LIABILITIES */}
          <Typography variant="h5" sx={{ fontWeight: 700, color: "secondary.main", mb: 2 }}>Liabilities</Typography>
          <TableContainer component={Box} sx={{ mb: 4 }}>
            <Table size="small">
              <TableBody>
                {liabilities.map((item, index) => (
                  <TableRow key={index} sx={{ '& td, & th': { border: 0 } }}>
                    <TableCell sx={{ pl: 4, fontSize: '1rem' }}>{item.name}</TableCell>
                    <TableCell align="right" sx={{ fontSize: '1rem' }}>₱{item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                  </TableRow>
                ))}
                <TableRow sx={{ '& td': { borderTop: '2px solid #E2E8F0', borderBottom: 0 } }}>
                  <TableCell sx={{ fontWeight: 700, fontSize: '1.1rem' }}>Total Liabilities</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>₱{totalLiabilities.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          {/* EQUITY */}
          <Typography variant="h5" sx={{ fontWeight: 700, color: "secondary.main", mb: 2 }}>Equity</Typography>
          <TableContainer component={Box} sx={{ mb: 4 }}>
            <Table size="small">
              <TableBody>
                {equity.map((item, index) => (
                  <TableRow key={index} sx={{ '& td, & th': { border: 0 } }}>
                    <TableCell sx={{ pl: 4, fontSize: '1rem' }}>{item.name}</TableCell>
                    <TableCell align="right" sx={{ fontSize: '1rem' }}>₱{item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                  </TableRow>
                ))}
                <TableRow sx={{ '& td': { borderTop: '2px solid #E2E8F0', borderBottom: 0 } }}>
                  <TableCell sx={{ fontWeight: 700, fontSize: '1.1rem' }}>Total Equity</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: '1.1rem' }}>₱{totalEquity.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Divider sx={{ my: 4, borderBottomWidth: 3 }} />

          {/* LIABILITIES & EQUITY TOTAL */}
          <TableContainer component={Box}>
            <Table size="small">
              <TableBody>
                <TableRow sx={{ '& td': { border: 0 } }}>
                  <TableCell sx={{ fontWeight: 700, fontSize: '1.2rem', color: "primary.main" }}>Total Liabilities & Equity</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: '1.2rem', color: "primary.main" }}>₱{(totalLiabilities + totalEquity).toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

        </Card>
      </Container>
    </Box>
  );
}
