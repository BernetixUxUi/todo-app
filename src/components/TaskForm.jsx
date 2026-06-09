import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Paper, InputBase, Button, FormHelperText, Box } from "@mui/material";
import AddTaskIcon from "@mui/icons-material/AddTask";
import { useTaskStore } from "../store/useTaskStore";
import { useUIStore } from "../store/useUIStore";

const taskSchema = z.object({
  title: z.string().min(3, { message: "Zadanie musi mieć minimum 3 znaki" }),
});

export default function TaskForm() {
  const addTask = useTaskStore((state) => state.addTask);
  const { isDarkMode } = useUIStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
  });

  const onSubmit = (data) => {
    addTask(data.title);
    reset();
  };

  return (
    <Box sx={{ mb: 5 }}>
      <Paper
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        elevation={0}
        sx={{
          p: "4px 8px",
          display: "flex",
          alignItems: "center",
          width: "100%",
          borderRadius: 8,
          bgcolor: isDarkMode ? "#2f0914" : "#ffffff",
          border: errors.title ? "2px solid #ef4444" : "2px solid transparent",
          // Cień zmieniony na czysto bordowy (RGB: 127, 29, 29)
          boxShadow: isDarkMode
            ? "0 10px 25px -5px rgba(0, 0, 0, 0.5)"
            : "0 10px 25px -5px rgba(127, 29, 29, 0.15), 0 8px 10px -6px rgba(127, 29, 29, 0.1)",
          transition: "all 0.3s ease",
          "&:focus-within": {
            boxShadow: isDarkMode
              ? "0 20px 25px -5px rgba(0, 0, 0, 0.7)"
              : "0 20px 25px -5px rgba(127, 29, 29, 0.25), 0 8px 10px -6px rgba(127, 29, 29, 0.1)",
            transform: "translateY(-2px)",
          },
        }}
      >
        <InputBase
          sx={{ ml: 2, flex: 1, fontSize: "1.1rem", py: 1 }}
          placeholder="Co masz dziś do zrobienia?"
          inputProps={{ "aria-label": "nowe zadanie" }}
          {...register("title")}
        />
        <Button
          type="submit"
          variant="contained"
          sx={{
            borderRadius: 6,
            px: 3,
            py: 1.2,
            // Ciepły bordowy gradient przycisku (kolor głębokiego wina)
            background: "linear-gradient(135deg, #7f1d1d 0%, #b91c1c 100%)",
            boxShadow: "none",
            "&:hover": { boxShadow: "0 4px 12px rgba(127, 29, 29, 0.4)" },
          }}
          startIcon={<AddTaskIcon />}
        >
          Dodaj
        </Button>
      </Paper>
      {errors.title && (
        <FormHelperText error sx={{ ml: 2, mt: 1, fontSize: "0.85rem" }}>
          {errors.title.message}
        </FormHelperText>
      )}
    </Box>
  );
}
