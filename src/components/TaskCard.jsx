import { Card, Typography, Checkbox, IconButton, Box } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTaskStore } from "../store/useTaskStore";

export default function TaskCard({ task }) {
  const { toggleTask, deleteTask } = useTaskStore();

  return (
    <Card sx={{ mb: 2, display: "flex", alignItems: "center", p: 1.5 }}>
      <Checkbox
        checked={task.completed}
        onChange={() => toggleTask(task.id, task.completed)}
        // WCAG: Etykieta dla czytników ekranu
        inputProps={{
          "aria-label": `Oznacz zadanie ${task.title} jako wykonane`,
        }}
        color="primary"
      />
      <Box sx={{ flexGrow: 1, ml: 1.5 }}>
        <Typography
          variant="body1"
          sx={{
            fontWeight: 500,
            textDecoration: task.completed ? "line-through" : "none",
            color: task.completed ? "text.secondary" : "text.primary",
            transition: "color 0.2s",
          }}
        >
          {task.title}
        </Typography>
      </Box>
      <IconButton
        color="error"
        onClick={() => deleteTask(task.id)}
        // WCAG: Etykieta dla ikony usuwania
        aria-label={`Usuń zadanie ${task.title}`}
        sx={{
          opacity: { xs: 1, sm: 0.6 },
          "&:hover": { opacity: 1, bgcolor: "error.light", color: "#fff" },
          transition: "all 0.2s",
        }}
      >
        <DeleteIcon />
      </IconButton>
    </Card>
  );
}
