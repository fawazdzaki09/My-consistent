import { useCallback, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import OpeningLoader from "./components/OpeningLoader";
import initialHabits from "./data/initialHabits";
import useLocalStorage from "./hooks/useLocalStorage";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import Explore from "./pages/Explore";
import HabitDetail from "./pages/HabitDetail";
import Manage from "./pages/Manage";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
  const [habits, setHabits] = useLocalStorage("consistent-habits", initialHabits);
  const [isOpening, setIsOpening] = useState(true);
  const finishOpening = useCallback(() => setIsOpening(false), []);

  return (
    <>
      {isOpening && <OpeningLoader onFinish={finishOpening} />}
      <Routes>
        <Route element={<AppLayout habits={habits} setHabits={setHabits} />}>
          <Route index element={<Dashboard />} />
          <Route path="explore" element={<Explore />} />
          <Route path="explore/:id" element={<HabitDetail />} />
          <Route path="manage" element={<Manage />} />
          <Route path="about" element={<About />} />
          <Route path="dashboard" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
