# 🎯 Task Manager – Zaawansowany Interfejs Użytkownika

**Autor:** Michał Cygan  
**Przedmiot:** Zaawansowany Interfejs Użytkownika  

Nowoczesna, responsywna aplikacja webowa do zarządzania codziennymi zadaniami. Projekt został zrealizowany jako zadanie zaliczeniowe, ze szczególnym naciskiem na najwyższe standardy UX/UI, dostępność (WCAG) oraz bezbłędną płynność działania.

🔗 **[Zobacz działające Demo aplikacji (GitHub Pages)](#)** *(<-- tutaj później podmienisz znak # na swój link)*

---

## 🛠 Wykorzystane technologie

Aplikacja została zbudowana w oparciu o nowoczesny stack technologiczny:

* **Framework:** React 18 (Vite)
* **UI & Stylizacja:** Material-UI (MUI) v5 + Custom Theme (Bordo / Głęboki Rubin)
* **Zarządzanie stanem:** Zustand (z persystencją danych w `localStorage`)
* **Formularze i Walidacja:** React Hook Form + Zod
* **Routing:** React Router DOM (HashRouter dla kompatybilności z GitHub Pages)
* **Animacje:** Framer Motion + Canvas Confetti
* **API:** Przeglądarkowy Mock API symulujący asynchroniczne zapytania i opóźnienia sieciowe.

---

## ✨ Kluczowe funkcjonalności (Zgodność z sylabusem)

* **Responsywność (Mobile First):** Interfejs płynnie dostosowuje się do rozmiaru ekranu. Na urządzeniach mobilnych główny pasek nawigacji przenosi się na dół ekranu (natywny wzorzec `BottomNavigation`).
* **Tryb Ciemny (Dark Mode):** W pełni zintegrowany z systemem designu MUI. Wybór użytkownika jest trwale zapamiętywany pomiędzy sesjami.
* **Walidacja po stronie klienta:** Rygorystyczne i bezpieczne wprowadzanie danych dzięki bibliotece Zod (dynamiczne komunikaty o błędach w czasie rzeczywistym).
* **Dostępność (WCAG):** Semantyczny HTML, pełna nawigacja z klawiatury (widoczny focus), wysoki kontrast motywu oraz atrybuty `aria-label` dla narzędzi asystujących.
* **Globalny stan i obsługa błędów:** Zaawansowana obsługa asynchronicznych stanów `Loading`, `Success` oraz `Error` z wizualnym feedbackiem dla użytkownika (loadery, alerty).
* **Mikrointerakcje:** Płynne animacje wejścia/wyjścia z listy, reaktywne cienie w formularzach (glassmorphism) oraz nagradzające, bordowe konfetti po ukończeniu wszystkich zadań.

---

## ⚙️ Instrukcja uruchomienia lokalnego

Aby przetestować aplikację na własnym komputerze, upewnij się, że masz zainstalowane środowisko Node.js, a następnie wykonaj poniższe kroki:

1. **Sklonuj repozytorium i wejdź do folderu:**
   ```bash
   git clone <link-do-repozytorium>
   cd task-manager
2. **Zainstaluj zależności**
    ```bash
    npm install
3. **Uruchom aplikację**
    ```bash
    npm run dev
4. **Otwórz w przeglądarce wskazany w terminalu adres (najczęściej http://localhost:5173).**
