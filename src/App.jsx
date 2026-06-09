import { useMemo } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import {
  CssBaseline,
  ThemeProvider,
  createTheme,
  Box,
  useMediaQuery,
} from "@mui/material";
import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";
import Dashboard from "./pages/Dashboard";
import Stats from "./pages/Stats";
import { useUIStore } from "./store/useUIStore";

const TaskDetails = () => (
  <h1 style={{ padding: "20px", textAlign: "center" }}>Szczegóły Zadania</h1>
);

function Layout() {
  const isDarkMode = useUIStore((state) => state.isDarkMode);

  const theme = useMemo(
    () =>
      createTheme({
        typography: {
          fontFamily:
            '"Plus Jakarta Sans", "Roboto", "Helvetica", "Arial", sans-serif',
          h4: { fontWeight: 700, letterSpacing: "-0.02em" },
          h6: { fontWeight: 600, letterSpacing: "-0.01em" },
          button: { textTransform: "none", fontWeight: 600 },
        },
        palette: {
          mode: isDarkMode ? "dark" : "light",
          primary: {
            main: "#881337", // Głębokie bordo
          },
          background: {
            default: isDarkMode ? "#1a0509" : "#fff0f2", // Ekstremalnie ciemne bordo w nocy, cieplutka biel w dzień
            paper: isDarkMode ? "#2f0914" : "#ffffff",
          },
          error: {
            main: "#ef4444", // Jaśniejsza czerwień dla błędów, by odcinała się od bordowego motywu
          },
        },
        shape: { borderRadius: 16 },
        components: {
          MuiCard: {
            styleOverrides: {
              root: {
                backgroundImage: "none",
                boxShadow: isDarkMode
                  ? "0 4px 6px -1px rgb(0 0 0 / 0.3)"
                  : "0 4px 6px -1px rgb(0 0 0 / 0.05)",
                border: `1px solid ${isDarkMode ? "#4c0519" : "#ffe4e6"}`,
                transition:
                  "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                "&:hover": {
                  boxShadow: isDarkMode
                    ? "0 10px 15px -3px rgb(0 0 0 / 0.5)"
                    : "0 10px 15px -3px rgb(136 19 55 / 0.1)",
                  transform: "translateY(-2px)",
                },
              },
            },
          },
        },
      }),
    [isDarkMode],
  );

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          pb: isMobile ? 7 : 0,
        }}
      >
        {!isMobile && <Navbar />}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/task/:id" element={<TaskDetails />} />
          <Route path="/stats" element={<Stats />} />
        </Routes>
        {isMobile && <BottomNav />}
      </Box>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
