import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  LinearProgress,
} from "@mui/material";
import { useTaskStore } from "../store/useTaskStore";

export default function Stats() {
  const tasks = useTaskStore((state) => state.tasks);

  // Prosta matematyka do statystyk
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const progress = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography
        variant="h4"
        gutterBottom
        color="text.primary"
        fontWeight="bold"
      >
        Statystyki
      </Typography>

      <Card sx={{ mt: 2, p: 2 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom color="text.secondary">
            Postęp realizacji zadań
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", mb: 2, mt: 3 }}>
            <Box sx={{ width: "100%", mr: 2 }}>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{ height: 12, borderRadius: 6 }}
              />
            </Box>
            <Box sx={{ minWidth: 45 }}>
              <Typography variant="body1" fontWeight="bold">
                {`${Math.round(progress)}%`}
              </Typography>
            </Box>
          </Box>

          <Typography variant="body1" mt={3}>
            Ukończone zadania: <strong>{completedTasks}</strong> z{" "}
            <strong>{totalTasks}</strong>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
