
import InvoiceUpload from "./components/InvoiceUpload";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <InvoiceUpload />
    </ThemeProvider>
  );
}

export default App;
