import { useOutletContext } from "react-router-dom";
import StatCard from "../components/StatCard";
import MonthlyChart from "../components/MonthlyChart";
import QuoteCard from "../components/QuoteCard";
import EmptyState from "../components/EmptyState";
import { getMaxCurrentStreak, getTodayKey, getCompletedInWeek } from "../utils/habitStats";
import checkIcon from "../assets/3d-icons/check.svg";
import starIcon from "../assets/3d-icons/star.svg";
import flameIcon from "../assets/3d-icons/flame.svg";

function Dashboard() {
  const { habits, setHabits } = useOutletContext();
  const today = getTodayKey();
  const completedToday = habits.filter((habit) =>
    habit.completedDates.includes(today),
  ).length;
  const currentStreak = getMaxCurrentStreak(habits);

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const labels = Array.from({ length: daysInMonth }, (_, index) =>
    String(index + 1),
  );
  const values = labels.map((day) => {
    const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return habits.filter((habit) => habit.completedDates.includes(dateKey))
      .length;
  });

  const unfulfilledHabits = habits.filter((habit) => {
    if ((habit.targetType ?? "weekly") === "daily") {
      return !habit.completedDates.includes(today);
    }

    return getCompletedInWeek(habit) < Number(habit.target);
  });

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

  return (
    <section className="dashboard-page">
      <div className="state-summary-grid dashboard-stat-grid">
        <StatCard
          title="Total Habits"
          value={habits.length}
          icon={checkIcon}
          accent="blue"
        />
        <StatCard
          title="Completed Today"
          value={completedToday}
          icon={starIcon}
          accent="yellow"
        />
        <StatCard
          title="Daily Streak"
          value={`${currentStreak} hari`}
          icon={flameIcon}
          accent="blue"
        />
      </div>

      <div className="dashboard-grid">
        <div className="foundation-card dashboard-chart-card">
          <span className="status-pill">Perkembangan bulanan</span>
          <h2>
            {new Intl.DateTimeFormat("id-ID", {
              month: "long",
              year: "numeric",
            }).format(now)}
          </h2>
          {habits.length === 0 ? (
            <EmptyState message="Belum ada data untuk ditampilkan dalam grafik." />
          ) : (
            <MonthlyChart data={{ labels, values }} />
          )}
        </div>

        <QuoteCard />
      </div>

      <div className="foundation-card dashboard-habit-card">
        <span className="status-pill">Target yang perlu diselesaikan</span>
        <h2>Belum Tercapai</h2>
        {habits.length === 0 ? (
          <EmptyState message="Belum ada target tersimpan." />
        ) : unfulfilledHabits.length === 0 ? (
          <div className="empty-state dashboard-complete-state">
            <span className="empty-state-icon" aria-hidden="true"><img src={checkIcon} alt="" /></span>
            <p>Semua target hari ini sudah tercapai!</p>
          </div>
        ) : (
          <ul className="dashboard-target-list">
            {unfulfilledHabits.map((habit) => {
              const completedTodayForHabit = habit.completedDates.includes(today);
              const isDaily = (habit.targetType ?? "weekly") === "daily";

              return (
                <li key={habit.id}>
                  <div className="dashboard-target-info">
                    <span>{habit.name}</span>
                    <small>
                      {habit.category} · {isDaily
                        ? completedTodayForHabit
                          ? "Selesai hari ini"
                          : "Belum selesai hari ini"
                        : `${getCompletedInWeek(habit)} / ${habit.target} kali minggu ini`}
                    </small>
                  </div>
                  <button
                    className={completedTodayForHabit
                      ? "dashboard-target-button dashboard-target-button-active"
                      : "dashboard-target-button"}
                    type="button"
                    onClick={() => toggleComplete(habit.id)}
                  >
                    {completedTodayForHabit ? <><img className="text-icon" src={checkIcon} alt="" /> Batalkan</> : <><img className="text-icon" src={checkIcon} alt="" /> Tandai selesai</>}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Dashboard;
