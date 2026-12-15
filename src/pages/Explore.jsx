import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import HabitCard from "../components/HabitCard";
import EmptyState from "../components/EmptyState";
import { getTodayKey } from "../utils/habitStats";

function Explore() {
  const { habits, setHabits } = useOutletContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("Semua");
  const [status, setStatus] = useState("semua");
  const today = getTodayKey();

  function toggleComplete(habitId) {
    setHabits((current) =>
      current.map((habit) => {
        if (habit.id !== habitId) return habit;

        const completedDates = habit.completedDates.includes(today)
          ? habit.completedDates.filter((date) => date !== today)
          : [...habit.completedDates, today];

        return { ...habit, completedDates };
      }),
    );
  }

  const filteredHabits = habits.filter((habit) => {
    const matchesName = habit.name.toLocaleLowerCase().includes(searchTerm.trim().toLocaleLowerCase());
    const matchesCategory = category === "Semua" || habit.category === category;
    const completedToday = habit.completedDates.includes(today);
    const matchesStatus =
      status === "semua" ||
      (status === "selesai" && completedToday) ||
      (status === "belum" && !completedToday);

    return matchesName && matchesCategory && matchesStatus;
  });

  return (
    <section className="explore-page">
      <div className="foundation-card explore-controls">
        <div>
          <span className="status-pill">{filteredHabits.length} dari {habits.length} kebiasaan</span>
          <h2>Temukan kebiasaanmu</h2>
        </div>

        <div className="explore-filter-grid">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <CategoryFilter value={category} onChange={setCategory} />
          <label className="category-filter">
            <span>Status</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="semua">Semua status</option>
              <option value="selesai">Sudah selesai hari ini</option>
              <option value="belum">Belum selesai hari ini</option>
            </select>
          </label>
        </div>
      </div>

      {filteredHabits.length === 0 ? (
        <div className="foundation-card">
          <EmptyState
            message={habits.length === 0 ? "Belum ada kebiasaan." : "Tidak ada kebiasaan yang cocok dengan pencarian atau filter."}
            actionTo={habits.length === 0 ? "/manage" : undefined}
          />
        </div>
      ) : (
        <div className="habit-card-grid">
          {filteredHabits.map((habit) => (
            <HabitCard key={habit.id} habit={habit} onComplete={toggleComplete} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Explore;
