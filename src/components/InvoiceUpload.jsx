
import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Stack
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";

const existingInvoices = ["INV001", "INV002", "INV003"];

export default function InvoiceUpload() {
  const [invoiceNo, setInvoiceNo] = useState("");
  const [error, setError] = useState("");
  const [showUploads, setShowUploads] = useState(false);

  const handleAddFiles = () => {
    if (!invoiceNo.trim()) {
      setError("Invoice number is required");
      return;
    }

    if (existingInvoices.includes(invoiceNo)) {
      setError("Invoice number already exists");
      setShowUploads(false);
      return;
    }

    setError("");
    setShowUploads(true);
  };

  return (
    <Paper elevation={4} sx={{ p: 4, maxWidth: 600, mx: "auto", mt: 6 }}>
      <Typography variant="h5" gutterBottom>
        Invoice Document Upload
      </Typography>

      <Stack direction="row" spacing={2} mt={2}>
        <TextField
          label="Invoice Number"
          value={invoiceNo}
          onChange={(e) => setInvoiceNo(e.target.value)}
          fullWidth
          error={!!error}
          helperText={error}
        />

        <Button variant="contained" onClick={handleAddFiles}>
          Add Files
        </Button>
      </Stack>

      {showUploads && (
        <Box mt={4}>
          <UploadField label="Tax Invoice" />
          <UploadField label="LR" />
          <UploadField label="Tool" />
          <UploadField label="Party Slip" />
          <UploadField label="Origin" />
        </Box>
      )}
    </Paper>
  );
}

function UploadField({ label }) {
  return (
    <Stack direction="row" alignItems="center" spacing={2} mb={2}>
      <Typography sx={{ width: 120 }}>{label}</Typography>
      <Button variant="outlined" component="label" startIcon={<UploadFileIcon />}>
        Upload
        <input type="file" hidden />
      </Button>
    </Stack>
  );
}
