import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import QueryStatsIcon from "@mui/icons-material/QueryStats";

export default function BottomNav() {
  const location = useLocation(); // Hook z React Routera do sprawdzania aktywnej ścieżki

  return (
    <Paper
      sx={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 1000 }}
      elevation={3}
    >
      <BottomNavigation showLabels value={location.pathname}>
        <BottomNavigationAction
          label="Dashboard"
          value="/"
          icon={<FormatListBulletedIcon />}
          component={Link}
          to="/"
        />
        <BottomNavigationAction
          label="Statystyki"
          value="/stats"
          icon={<QueryStatsIcon />}
          component={Link}
          to="/stats"
        />
      </BottomNavigation>
    </Paper>
  );
}
