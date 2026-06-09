import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useUIStore } from "../store/useUIStore";

export default function Navbar() {
  const { isDarkMode, toggleTheme } = useUIStore();

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{ bgcolor: isDarkMode ? "#2f0914" : "#881337" }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, fontWeight: "bold" }}
        >
          Twój zaufany planer zadań
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Button color="inherit" component={Link} to="/">
            Dashboard
          </Button>
          <Button color="inherit" component={Link} to="/stats">
            Statystyki
          </Button>
          <IconButton
            color="inherit"
            onClick={toggleTheme}
            aria-label="Przełącz motyw"
          >
            {isDarkMode ? (
              <LightModeIcon sx={{ color: "#fbbf24" }} />
            ) : (
              <DarkModeIcon />
            )}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
