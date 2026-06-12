"use client";

import { Box, Card, Container, Typography, AppBar, Toolbar, Button, IconButton, Avatar, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Select, MenuItem, InputLabel, FormControl, Grid } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BarChartIcon from "@mui/icons-material/BarChart";
import AddIcon from "@mui/icons-material/Add";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Account {
  id: string;
  name: string;
  code: string;
  type: string;
  normalBalance: string;
}

export default function ChartOfAccounts() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newAccount, setNewAccount] = useState<Partial<Account>>({
    name: "",
    code: "",
    type: "Asset",
    normalBalance: "Debit"
  });

  useEffect(() => {
    // Mocked data for UI demonstration until API connection is established
    setAccounts([
      { id: "1", name: "Operating Cash", code: "1000", type: "Asset", normalBalance: "Debit" },
      { id: "2", name: "Accounts Receivable", code: "1200", type: "Asset", normalBalance: "Debit" },
      { id: "3", name: "Accounts Payable", code: "2000", type: "Liability", normalBalance: "Credit" },
      { id: "4", name: "HOA Dues Revenue", code: "4000", type: "Revenue", normalBalance: "Credit" },
      { id: "5", name: "Maintenance Expense", code: "5000", type: "Expense", normalBalance: "Debit" },
    ]);
  }, []);

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>


      <Container maxWidth="lg" sx={{ mt: 8, mb: 8, flexGrow: 1 }}>
        <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: { xs: 2.5, sm: 0 }, justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" }, mb: 4 }}>
          <Box>
            <Typography variant="h3" gutterBottom sx={{ fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }, fontWeight: 800, letterSpacing: "-0.5px" }}>
              Chart of Accounts
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Manage the standardized ledger accounts for the HOA.
            </Typography>
          </Box>
          <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={() => setIsAddDialogOpen(true)}>
            New Account
          </Button>
        </Box>

        <Card sx={{ borderRadius: 4, border: "1px solid #E2E8F0" }}>
          <TableContainer component={Paper} elevation={0} sx={{ backgroundColor: "transparent", overflowX: "auto" }}>
            <Table sx={{ minWidth: 650 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Code</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Normal Balance</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {accounts.map((row) => (
                  <TableRow key={row.id} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                    <TableCell component="th" scope="row" sx={{ fontWeight: 500, color: "primary.light" }}>
                      {row.code}
                    </TableCell>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.type}</TableCell>
                    <TableCell>{row.normalBalance}</TableCell>
                    <TableCell align="right">
                      <Button size="small" variant="outlined">Edit</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>

        {/* Add Account Dialog */}
        <Dialog open={isAddDialogOpen} onClose={() => setIsAddDialogOpen(false)} maxWidth="sm" fullWidth slotProps={{ paper: { sx: { borderRadius: 3 } } }}>
          <DialogTitle sx={{ fontWeight: 700 }}>Add New Account</DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField 
                  fullWidth 
                  label="Code" 
                  value={newAccount.code} 
                  onChange={(e) => setNewAccount({ ...newAccount, code: e.target.value })} 
                  placeholder="e.g. 1000" 
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField 
                  fullWidth 
                  label="Account Name" 
                  value={newAccount.name} 
                  onChange={(e) => setNewAccount({ ...newAccount, name: e.target.value })} 
                  placeholder="e.g. Operating Cash" 
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Account Type</InputLabel>
                  <Select
                    value={newAccount.type}
                    label="Account Type"
                    onChange={(e) => setNewAccount({ ...newAccount, type: e.target.value })}
                  >
                    <MenuItem value="Asset">Asset</MenuItem>
                    <MenuItem value="Liability">Liability</MenuItem>
                    <MenuItem value="Equity">Equity</MenuItem>
                    <MenuItem value="Revenue">Revenue</MenuItem>
                    <MenuItem value="Expense">Expense</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Normal Balance</InputLabel>
                  <Select
                    value={newAccount.normalBalance}
                    label="Normal Balance"
                    onChange={(e) => setNewAccount({ ...newAccount, normalBalance: e.target.value })}
                  >
                    <MenuItem value="Debit">Debit</MenuItem>
                    <MenuItem value="Credit">Credit</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setIsAddDialogOpen(false)} color="inherit">Cancel</Button>
            <Button 
              onClick={() => {
                setIsAddDialogOpen(false);
                setNewAccount({ name: "", code: "", type: "Asset", normalBalance: "Debit" });
              }} 
              variant="contained"
              disabled={!newAccount.name || !newAccount.code}
            >
              Save Account
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}
