"use client";

import { useState, useEffect, Suspense } from "react";
import { 
  Box, Card, Container, Typography, AppBar, Toolbar, Button, IconButton, Avatar,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Grid,
  Select, MenuItem, InputLabel, FormControl, Chip, Switch, FormControlLabel,
  InputAdornment
} from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import BarChartIcon from "@mui/icons-material/BarChart";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import ErrorOutlinedIcon from "@mui/icons-material/ErrorOutlined";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface JournalLine {
  id: string;
  accountId: string;
  accountName: string;
  amount: number;
  isDebit: boolean;
  description?: string;
}

interface JournalEntry {
  id: string;
  date: string;
  description: string;
  reference: string;
  lines: JournalLine[];
}

const MOCK_ACCOUNTS = [
  { id: "1", name: "Operating Cash", code: "1000", normalBalance: "Debit" },
  { id: "2", name: "Accounts Receivable", code: "1200", normalBalance: "Debit" },
  { id: "3", name: "Maintenance Expense", code: "5000", normalBalance: "Debit" },
  { id: "4", name: "HOA Dues Revenue", code: "4000", normalBalance: "Credit" },
];

const MOCK_JOURNALS: JournalEntry[] = [
  {
    id: "J1",
    date: "2026-06-12",
    description: "Monthly Dues Payment - Lot 14",
    reference: "CHK-0012",
    lines: [
      { id: "L1", accountId: "1", accountName: "Operating Cash", amount: 150.00, isDebit: true },
      { id: "L2", accountId: "2", accountName: "Accounts Receivable", amount: 150.00, isDebit: false }
    ]
  },
  {
    id: "J2",
    date: "2026-06-10",
    description: "Landscaping Services",
    reference: "INV-883",
    lines: [
      { id: "L3", accountId: "3", accountName: "Maintenance Expense", amount: 450.00, isDebit: true },
      { id: "L4", accountId: "1", accountName: "Operating Cash", amount: 450.00, isDebit: false }
    ]
  }
];

function JournalsContent() {
  const searchParams = useSearchParams();
  const [journals, setJournals] = useState<JournalEntry[]>(MOCK_JOURNALS);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editEntryId, setEditEntryId] = useState<string | null>(null);
  
  const [newDesc, setNewDesc] = useState("");
  const [newRef, setNewRef] = useState("");
  const [newLines, setNewLines] = useState<Partial<JournalLine>[]>([
    { accountId: "", amount: 0, isDebit: true },
    { accountId: "", amount: 0, isDebit: false }
  ]);

  useEffect(() => {
    if (searchParams.get("new") === "true") {
      handleCreateNew();
    }
  }, [searchParams]);

  const totalDebits = newLines.filter(l => l.isDebit).reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
  const totalCredits = newLines.filter(l => !l.isDebit).reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
  const isBalanced = totalDebits === totalCredits && totalDebits > 0;

  const handleAddLine = () => {
    setNewLines([...newLines, { accountId: "", amount: 0, isDebit: true }]);
  };

  const handleRemoveLine = (index: number) => {
    setNewLines(newLines.filter((_, i) => i !== index));
  };

  const updateLine = (index: number, field: keyof JournalLine, value: any) => {
    const updated = [...newLines];
    updated[index] = { ...updated[index], [field]: value };
    setNewLines(updated);
  };

  const handleCreateNew = () => {
    setEditEntryId(null);
    setNewDesc("");
    setNewRef("");
    setNewLines([{ accountId: "", amount: 0, isDebit: true }, { accountId: "", amount: 0, isDebit: false }]);
    setIsDialogOpen(true);
  };

  const handleEdit = (row: JournalEntry) => {
    setEditEntryId(row.id);
    setNewDesc(row.description);
    setNewRef(row.reference);
    setNewLines(row.lines.map(l => ({ ...l }))); // shallow copy lines
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (editEntryId) {
      // Edit existing
      setJournals(journals.map(j => {
        if (j.id === editEntryId) {
          return {
            ...j,
            description: newDesc,
            reference: newRef,
            lines: newLines.map((l, i) => ({
              id: l.id || `L${Date.now()}-${i}`,
              accountId: l.accountId!,
              accountName: MOCK_ACCOUNTS.find(a => a.id === l.accountId)?.name || "Unknown",
              amount: Number(l.amount) || 0,
              isDebit: l.isDebit!
            }))
          };
        }
        return j;
      }));
    } else {
      // Create new
      const entry: JournalEntry = {
        id: `J${Date.now()}`,
        date: new Date().toISOString().split("T")[0],
        description: newDesc,
        reference: newRef,
        lines: newLines.map((l, i) => ({
          id: `L${Date.now()}-${i}`,
          accountId: l.accountId!,
          accountName: MOCK_ACCOUNTS.find(a => a.id === l.accountId)?.name || "Unknown",
          amount: Number(l.amount) || 0,
          isDebit: l.isDebit!
        }))
      };
      setJournals([entry, ...journals]);
    }
    setIsDialogOpen(false);
    // Reset form
    setEditEntryId(null);
    setNewDesc("");
    setNewRef("");
    setNewLines([{ accountId: "", amount: 0, isDebit: true }, { accountId: "", amount: 0, isDebit: false }]);
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", display: "flex", flexDirection: "column" }}>


      <Container maxWidth="lg" sx={{ mt: 8, mb: 8, flexGrow: 1 }}>
        <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: { xs: 2.5, sm: 0 }, justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" }, mb: 4 }}>
          <Box>
            <Typography variant="h3" gutterBottom sx={{ fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }, fontWeight: 800, letterSpacing: "-0.5px" }}>
              Journal Entries
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Double-entry general ledger records and manual payments.
            </Typography>
          </Box>
          <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={handleCreateNew}>
            New Journal Entry
          </Button>
        </Box>

        <Card sx={{ borderRadius: 4, border: "1px solid #E2E8F0" }}>
          <TableContainer component={Paper} elevation={0} sx={{ backgroundColor: "transparent", overflowX: "auto" }}>
            <Table sx={{ minWidth: 650 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Description</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Reference</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>Debits</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>Credits</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {journals.map((row) => {
                  const entryDebits = row.lines.filter(l => l.isDebit).reduce((a, c) => a + c.amount, 0);
                  const entryCredits = row.lines.filter(l => !l.isDebit).reduce((a, c) => a + c.amount, 0);
                  
                  return (
                    <TableRow key={row.id} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                      <TableCell component="th" scope="row">{row.date}</TableCell>
                      <TableCell sx={{ fontWeight: 500 }}>{row.description}</TableCell>
                      <TableCell>{row.reference}</TableCell>
                      <TableCell align="right" sx={{ color: "#22C55E", fontWeight: 600 }}>₱{entryDebits.toFixed(2)}</TableCell>
                      <TableCell align="right" sx={{ color: "primary.light", fontWeight: 600 }}>₱{entryCredits.toFixed(2)}</TableCell>
                      <TableCell align="right">
                        <Button size="small" variant="outlined" onClick={() => handleEdit(row)}>Edit</Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>

        {/* Create Journal Dialog */}
        <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)} maxWidth="md" fullWidth slotProps={{ paper: { sx: { borderRadius: 3 } } }}>
          <DialogTitle sx={{ fontWeight: 700 }}>{editEntryId ? "Edit Journal Entry" : "Record Journal Entry"}</DialogTitle>
          <DialogContent dividers sx={{ p: { xs: 2, sm: 3 } }}>
            <Grid container spacing={2} sx={{ mb: 4, mt: 1 }}>
              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField fullWidth label="Description" value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="e.g. Monthly Dues" />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Reference" value={newRef} onChange={(e) => setNewRef(e.target.value)} placeholder="e.g. CHK-123" />
              </Grid>
            </Grid>
            
            <Box sx={{ mb: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="h6" sx={{ fontSize: "1rem", fontWeight: 600 }}>Line Items</Typography>
              <Button size="small" startIcon={<AddIcon />} onClick={handleAddLine}>Add Line</Button>
            </Box>

            {newLines.map((line, idx) => (
              <Grid container spacing={2} key={idx} sx={{ alignItems: "center", mb: { xs: 3, md: 2 } }}>
                {/* Account Selector */}
                <Grid size={{ xs: 10, md: 5 }} sx={{ order: { xs: 1, md: 1 } }}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Account</InputLabel>
                    <Select
                      value={line.accountId || ""}
                      label="Account"
                      onChange={(e) => {
                        const accId = e.target.value as string;
                        const acc = MOCK_ACCOUNTS.find(a => a.id === accId);
                        const updated = [...newLines];
                        updated[idx].accountId = accId;
                        if (acc) {
                          updated[idx].isDebit = acc.normalBalance === "Debit";
                        }
                        setNewLines(updated);
                      }}
                    >
                      {MOCK_ACCOUNTS.map(a => (
                        <MenuItem key={a.id} value={a.id}>{a.code} - {a.name}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                {/* Delete Button */}
                <Grid size={{ xs: 2, md: 1 }} sx={{ display: "flex", justifyContent: "flex-end", order: { xs: 2, md: 4 } }}>
                  <IconButton onClick={() => handleRemoveLine(idx)} color="error" disabled={newLines.length <= 2}>
                    <DeleteIcon />
                  </IconButton>
                </Grid>

                {/* Debit Input */}
                <Grid size={{ xs: 6, md: 3 }} sx={{ order: { xs: 3, md: 2 } }}>
                  <TextField 
                    fullWidth 
                    size="small" 
                    label="Debit" 
                    type="number" 
                    value={line.isDebit ? (line.amount || "") : ""}
                    onChange={(e) => {
                      const updated = [...newLines];
                      updated[idx].isDebit = true;
                      updated[idx].amount = parseFloat(e.target.value) || 0;
                      setNewLines(updated);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        updateLine(idx, "isDebit", true);
                      }
                    }}
                    onClick={() => updateLine(idx, "isDebit", true)}
                    slotProps={{ 
                      htmlInput: { readOnly: !line.isDebit, style: { cursor: !line.isDebit ? 'pointer' : 'text' } },
                      input: { startAdornment: <InputAdornment position="start">₱</InputAdornment> } 
                    }}
                    sx={{ opacity: line.isDebit ? 1 : 0.6 }}
                  />
                </Grid>

                {/* Credit Input */}
                <Grid size={{ xs: 6, md: 3 }} sx={{ order: { xs: 4, md: 3 } }}>
                  <TextField 
                    fullWidth 
                    size="small" 
                    label="Credit" 
                    type="number" 
                    value={!line.isDebit ? (line.amount || "") : ""}
                    onChange={(e) => {
                      const updated = [...newLines];
                      updated[idx].isDebit = false;
                      updated[idx].amount = parseFloat(e.target.value) || 0;
                      setNewLines(updated);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        updateLine(idx, "isDebit", false);
                      }
                    }}
                    onClick={() => updateLine(idx, "isDebit", false)}
                    slotProps={{ 
                      htmlInput: { readOnly: line.isDebit, style: { cursor: line.isDebit ? 'pointer' : 'text' } },
                      input: { startAdornment: <InputAdornment position="start">₱</InputAdornment> } 
                    }}
                    sx={{ opacity: !line.isDebit ? 1 : 0.6 }}
                  />
                </Grid>
              </Grid>
            ))}

            <Box sx={{ mt: 4, p: 2, bgcolor: "background.default", borderRadius: 2, display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
              {isBalanced ? (
                <Box sx={{ display: 'flex', alignItems: 'center', color: '#22C55E' }}>
                  <CheckCircleOutlinedIcon sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>Ready to Post</Typography>
                </Box>
              ) : (
                <Box sx={{ display: 'flex', alignItems: 'center', color: 'error.main' }}>
                  <ErrorOutlinedIcon sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    ₱{Math.abs(totalDebits - totalCredits).toLocaleString(undefined, { minimumFractionDigits: 2 })} Difference
                  </Typography>
                </Box>
              )}
            </Box>

          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={() => setIsDialogOpen(false)} color="inherit">Cancel</Button>
            <Button onClick={handleSave} variant="contained" disabled={!isBalanced || !newDesc}>
              Save Entry
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}

export default function Journals() {
  return (
    <Suspense fallback={
      <Box sx={{ display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", bgcolor: "#F8FAFC" }}>
        <Typography variant="h6" color="text.secondary">Loading Journals...</Typography>
      </Box>
    }>
      <JournalsContent />
    </Suspense>
  );
}
