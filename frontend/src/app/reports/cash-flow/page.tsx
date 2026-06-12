"use client";

import { Box, Card, Container, Typography, AppBar, Toolbar, Button, IconButton, Avatar, Table, TableBody, TableCell, TableContainer, TableRow, Divider } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BarChartIcon from "@mui/icons-material/BarChart";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Link from "next/link";

export default function CashFlowStatement() {
  const operatingActivities = [
    { name: "Net Income", amount: 18400.00 },
    { name: "Increase in Accounts Receivable", amount: -12450.00 },
    { name: "Increase in Accounts Payable", amount: 4500.00 },
    { name: "Increase in Prepaid Dues", amount: 1200.00 },
  ];
  const netOperatingCash = operatingActivities.reduce((acc, curr) => acc + curr.amount, 0);

  const investingActivities = [
    { name: "Purchase of Equipment", amount: -2500.00 },
  ];
  const netInvestingCash = investingActivities.reduce((acc, curr) => acc + curr.amount, 0);

  const financingActivities = [
    { name: "Bank Loan Proceeds", amount: 0.00 },
  ];
  const netFinancingCash = financingActivities.reduce((acc, curr) => acc + curr.amount, 0);

  const netIncreaseInCash = netOperatingCash + netInvestingCash + netFinancingCash;
  const beginningCash = 36081.00;
  const endingCash = beginningCash + netIncreaseInCash;

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>


      <Container maxWidth="md" sx={{ mt: 8, mb: 8, flexGrow: 1 }}>
        <Box sx={{ mb: 4, display: "flex", alignItems: "center" }}>
          <Link href="/reports" passHref style={{ textDecoration: 'none' }}>
            <IconButton sx={{ mr: 2 }}><ArrowBackIcon /></IconButton>
          </Link>
          <Box>
            <Typography variant="h3" sx={{ fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }, fontWeight: 800, letterSpacing: "-0.5px" }}>Statement of Cash Flows</Typography>
            <Typography variant="body1" color="text.secondary">For the Year Ended Dec 31, {new Date().getFullYear()}</Typography>
          </Box>
        </Box>

        <Card sx={{ p: { xs: 2, sm: 4 }, borderRadius: 4, border: "1px solid #E2E8F0" }}>
          {/* OPERATING ACTIVITIES */}
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: "1.1rem", sm: "1.25rem" } }}>Cash Flows from Operating Activities</Typography>
          <TableContainer component={Box} sx={{ mb: 4 }}>
            <Table size="small">
              <TableBody>
                {operatingActivities.map((item, index) => (
                  <TableRow key={index} sx={{ '& td, & th': { border: 0 } }}>
                    <TableCell sx={{ pl: { xs: 2, sm: 4 }, fontSize: '1rem' }}>{item.name}</TableCell>
                    <TableCell align="right" sx={{ fontSize: '1rem', color: item.amount < 0 ? 'error.main' : 'inherit' }}>
                      {item.amount < 0 ? `(₱${Math.abs(item.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })})` : `₱${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow sx={{ '& td': { borderTop: '1px solid #E2E8F0', borderBottom: 0 } }}>
                  <TableCell sx={{ fontWeight: 600, fontSize: '1rem' }}>Net Cash from Operating Activities</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600, fontSize: '1rem', color: netOperatingCash < 0 ? 'error.main' : 'inherit' }}>
                    {netOperatingCash < 0 ? `(₱${Math.abs(netOperatingCash).toLocaleString(undefined, { minimumFractionDigits: 2 })})` : `₱${netOperatingCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          {/* INVESTING ACTIVITIES */}
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Cash Flows from Investing Activities</Typography>
          <TableContainer component={Box} sx={{ mb: 4 }}>
            <Table size="small">
              <TableBody>
                {investingActivities.map((item, index) => (
                  <TableRow key={index} sx={{ '& td, & th': { border: 0 } }}>
                    <TableCell sx={{ pl: { xs: 2, sm: 4 }, fontSize: '1rem' }}>{item.name}</TableCell>
                    <TableCell align="right" sx={{ fontSize: '1rem', color: item.amount < 0 ? 'error.main' : 'inherit' }}>
                      {item.amount < 0 ? `(₱${Math.abs(item.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })})` : `₱${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow sx={{ '& td': { borderTop: '1px solid #E2E8F0', borderBottom: 0 } }}>
                  <TableCell sx={{ fontWeight: 600, fontSize: '1rem' }}>Net Cash from Investing Activities</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600, fontSize: '1rem', color: netInvestingCash < 0 ? 'error.main' : 'inherit' }}>
                    {netInvestingCash < 0 ? `(₱${Math.abs(netInvestingCash).toLocaleString(undefined, { minimumFractionDigits: 2 })})` : `₱${netInvestingCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          {/* FINANCING ACTIVITIES */}
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Cash Flows from Financing Activities</Typography>
          <TableContainer component={Box} sx={{ mb: 4 }}>
            <Table size="small">
              <TableBody>
                {financingActivities.map((item, index) => (
                  <TableRow key={index} sx={{ '& td, & th': { border: 0 } }}>
                    <TableCell sx={{ pl: { xs: 2, sm: 4 }, fontSize: '1rem' }}>{item.name}</TableCell>
                    <TableCell align="right" sx={{ fontSize: '1rem', color: item.amount < 0 ? 'error.main' : 'inherit' }}>
                      {item.amount === 0 ? "₱0.00" : (item.amount < 0 ? `(₱${Math.abs(item.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })})` : `₱${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}`)}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow sx={{ '& td': { borderTop: '1px solid #E2E8F0', borderBottom: 0 } }}>
                  <TableCell sx={{ fontWeight: 600, fontSize: '1rem' }}>Net Cash from Financing Activities</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600, fontSize: '1rem', color: netFinancingCash < 0 ? 'error.main' : 'inherit' }}>
                    {netFinancingCash === 0 ? "₱0.00" : (netFinancingCash < 0 ? `(₱${Math.abs(netFinancingCash).toLocaleString(undefined, { minimumFractionDigits: 2 })})` : `₱${netFinancingCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}`)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Divider sx={{ my: 4, borderBottomWidth: 3 }} />

          {/* TOTALS */}
          <TableContainer component={Box}>
            <Table size="small">
              <TableBody>
                <TableRow sx={{ '& td': { border: 0 } }}>
                  <TableCell sx={{ fontWeight: 700, fontSize: '1.1rem' }}>Net Increase (Decrease) in Cash</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: '1.1rem', color: netIncreaseInCash < 0 ? "error.main" : "inherit" }}>
                    {netIncreaseInCash < 0 ? `(₱${Math.abs(netIncreaseInCash).toLocaleString(undefined, { minimumFractionDigits: 2 })})` : `₱${netIncreaseInCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                  </TableCell>
                </TableRow>
                <TableRow sx={{ '& td': { border: 0 } }}>
                  <TableCell sx={{ fontSize: '1.1rem', color: "text.secondary" }}>Cash at Beginning of Period</TableCell>
                  <TableCell align="right" sx={{ fontSize: '1.1rem', color: "text.secondary" }}>₱{beginningCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                </TableRow>
                <TableRow sx={{ '& td': { borderTop: '2px solid #E2E8F0', borderBottom: 0 } }}>
                  <TableCell sx={{ fontWeight: 700, fontSize: '1.2rem', color: "primary.main" }}>Cash at End of Period</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, fontSize: '1.2rem', color: "primary.main" }}>₱{endingCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

        </Card>
      </Container>
    </Box>
  );
}
