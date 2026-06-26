import { useEffect, useRef } from "react";
import {
  Container,
  Typography,
  CircularProgress,
  Box,
  Alert,
} from "@mui/material";
// framer-motion do płynnych animacji wejścia i wyjścia elementów
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useTaskStore } from "../store/useTaskStore";
import { useUIStore } from "../store/useUIStore";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

// Główny widok aplikacji - Dashboard
export default function Dashboard() {
  // Pobranie danych i funkcji z globalnego stanu aplikacji
  const { tasks, isLoading, error, fetchTasks } = useTaskStore();
  const { isDarkMode } = useUIStore();

  // Pobieranie listy zadań przy pierwszym załadowaniu komponentu
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Zapisujemy poprzednią liczbę zadań. Przy pierwszym renderze będzie to obecna długość listy.
  const prevTaskCount = useRef(tasks.length);

  // Wystrzał konfetti, ale gdy usunięto/zakończono ostatnie zadanie
  useEffect(() => {
    // Sprawdzamy, czy lista właśnie zmieniła się z pełnej na pustą
    const isJustEmptied = prevTaskCount.current > 0 && tasks.length === 0;

    if (!isLoading && isJustEmptied) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#881337", "#be123c", "#e11d48", "#f43f5e"],
      });
    }

    // Na koniec zawsze aktualizujemy referencję do aktualnej liczby zadań
    prevTaskCount.current = tasks.length;
  }, [tasks.length, isLoading]);

  // Formatowanie dzisiejszej daty na język polski
  const today = new Intl.DateTimeFormat("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  return (
    // Główny kontener zachowujący marginesy i wyśrodkowanie
    <Container maxWidth="md" sx={{ mt: { xs: 4, md: 8 }, mb: 8 }}>
      {/* Sekcja nagłówka z powitaniem i bieżącą datą */}
      <Box
        sx={{
          mb: 6,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Typography variant="h3" fontWeight="800" gutterBottom>
          {/* Tekst z dynamicznym gradientem uzależnionym od trybu ciemny/jasny */}
          <span
            style={{
              background: isDarkMode
                ? "linear-gradient(135deg, #fb7185 0%, #be123c 100%)"
                : "linear-gradient(135deg, #881337 0%, #e11d48 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.03em",
            }}
          >
            Cześć, Michał
          </span>
          <span style={{ WebkitTextFillColor: "initial", marginLeft: "8px" }}>
            👋
          </span>
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ textTransform: "capitalize", fontWeight: 500 }}
        >
          {today} — zaplanuj swój dzień
        </Typography>
      </Box>

      {/* Formularz dodawania nowego zadania */}
      <TaskForm />

      {/* Wyświetlanie wskaźnika ładowania podczas pobierania danych */}
      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
          <CircularProgress size={48} thickness={4} sx={{ color: "#881337" }} />
        </Box>
      )}

      {/* Komunikat błędu, jeśli pobieranie zadań się nie powiodło */}
      {error && (
        <Alert
          severity="error"
          variant="filled"
          sx={{ mt: 2, borderRadius: 3 }}
        >
          {error}
        </Alert>
      )}

      {/* Właściwa zawartość po załadowaniu (pusta lista lub lista zadań) */}
      {!isLoading && !error && (
        <Box sx={{ mt: 2 }}>
          {tasks.length === 0 ? (
            // Widok braku zadań (z animacją pojawiania się)
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Stylizowany panel z efektem "Glassmorphism" (rozmyte tło) */}
              <Box
                sx={{
                  textAlign: "center",
                  py: 10,
                  px: 2,
                  background: isDarkMode
                    ? "rgba(30, 41, 59, 0.3)"
                    : "rgba(255, 255, 255, 0.7)",
                  backdropFilter: "blur(10px)",
                  borderRadius: 6,
                  border: `1px solid ${isDarkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.3)"}`,
                  boxShadow: "0 8px 32px 0 rgba(136, 19, 55, 0.05)",
                }}
              >
                <Typography
                  variant="h5"
                  color="text.primary"
                  fontWeight="700"
                  gutterBottom
                >
                  Wszystko zrobione! 🎉
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Nie masz aktualnie żadnych zadań na liście. Dodaj nowe, aby
                  zacząć.
                </Typography>
              </Box>
            </motion.div>
          ) : (
            // Lista zadań z animacjami dodawania i usuwania (AnimatePresence)
            <Box>
              <AnimatePresence>
                {tasks.map((task) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    // Animacja zanikania i delikatnego rozmycia przy usuwaniu zadania
                    exit={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
                    transition={{ duration: 0.25 }}
                  >
                    <TaskCard task={task} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </Box>
          )}
        </Box>
      )}
    </Container>
  );
}
