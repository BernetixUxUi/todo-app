import { create } from "zustand";

// Funkcja symulująca opóźnienie sieciowe (Mock API)
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const useTaskStore = create((set, get) => ({
  tasks: [],
  isLoading: false,
  error: null,

  fetchTasks: async () => {
    set({ isLoading: true, error: null });
    try {
      await delay(800); // Sztuczne opóźnienie (GET)
      const stored = localStorage.getItem("mock-tasks-db");
      const data = stored ? JSON.parse(stored) : [];
      set({ tasks: data, isLoading: false });
    } catch (error) {
      set({
        error: "Błąd sieci: Nie udało się pobrać zadań.",
        isLoading: false,
      });
    }
  },

  addTask: async (title) => {
    try {
      await delay(500); // Sztuczne opóźnienie (POST)
      const newTask = { id: crypto.randomUUID(), title, completed: false };
      const currentTasks = get().tasks;
      const updatedTasks = [...currentTasks, newTask];

      localStorage.setItem("mock-tasks-db", JSON.stringify(updatedTasks));
      set({ tasks: updatedTasks });
    } catch (error) {
      set({ error: "Błąd serwera przy dodawaniu zadania." });
    }
  },

  toggleTask: async (id, currentStatus) => {
    try {
      const updatedTasks = get().tasks.map((task) =>
        task.id === id ? { ...task, completed: !currentStatus } : task,
      );
      localStorage.setItem("mock-tasks-db", JSON.stringify(updatedTasks));
      set({ tasks: updatedTasks });
    } catch (error) {
      set({ error: "Błąd przy aktualizacji statusu." });
    }
  },

  deleteTask: async (id) => {
    try {
      const updatedTasks = get().tasks.filter((task) => task.id !== id);
      localStorage.setItem("mock-tasks-db", JSON.stringify(updatedTasks));
      set({ tasks: updatedTasks });
    } catch (error) {
      set({ error: "Błąd przy usuwaniu zadania." });
    }
  },
}));
