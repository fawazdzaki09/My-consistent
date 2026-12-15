import { Link, useOutletContext, useParams } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import StreakGame from "../components/StreakGame";
import checkIcon from "../assets/3d-icons/check.svg";
import starIcon from "../assets/3d-icons/star.svg";
import {
  getCompletionProgress,
  getCompletedInWeek,
  getCurrentStreak,
  getCurrentWeeklyStreak,
  getLastSevenDays,
  getTodayKey,
  parseDateKey,
} from "../utils/habitStats";

function HabitDetail() {
  const { habits, setHabits } = useOutletContext();
  const { id } = useParams();
  const habit = habits.find((item) => item.id === Number(id));

  if (!habit) {
    return (
      <section className="foundation-card detail-not-found">
        <span className="status-pill">Habit tidak ditemukan</span>
        <h2>ID “{id}” tidak tersedia</h2>
        <p>Habit dengan ID tersebut tidak ada dalam data lokal.</p>
        <Link className="primary-button" to="/explore">
          Kembali ke Explore
        </Link>
      </section>
    );
  }

  const today = getTodayKey();
  const completedToday = habit.completedDates.includes(today);
  const progress = getCompletionProgress(habit);
  const completedThisWeek = getCompletedInWeek(habit);
  const streak = getCurrentStreak(habit);
  const weeklyStreak = getCurrentWeeklyStreak(habit);
  const lastSevenDays = getLastSevenDays();

  function toggleComplete() {
    setHabits((current) =>
      current.map((item) => {
        if (item.id !== habit.id) return item;
        const completedDates = item.completedDates.includes(today)
          ? item.completedDates.filter((date) => date !== today)
          : [...item.completedDates, today];
        return { ...item, completedDates };
      }),
    );
  }

  return (
    <section className="detail-layout">
      <div className="foundation-card detail-main-card">
        <div className="detail-card-heading">
          <span className="status-pill">{habit.category}</span>
        </div>

        <h2>{habit.name}</h2>
        {(habit.targetType ?? "weekly") === "weekly" ? (
          <>
            <p className="detail-description">
              Sudah selesai <strong>{completedThisWeek}</strong> dari target <strong>{habit.target}</strong> kali minggu ini.
            </p>
            <ProgressBar progress={progress} />
          </>
        ) : (
          <p className="detail-description">
            Target harian: selesai <strong>1 kali setiap hari</strong>. Hari ini <strong>{completedToday ? "Sudah selesai" : "Belum selesai"}</strong>.
          </p>
        )}

        <button
          className={completedToday ? "complete-button complete-button-active detail-complete" : "complete-button detail-complete"}
          type="button"
          onClick={toggleComplete}
        >
          {completedToday ? <><img className="text-icon" src={checkIcon} alt="" /> Batalkan selesai hari ini</> : "Tandai selesai hari ini"}
        </button>
      </div>

      <div className="foundation-card detail-history-card">
        <span className="status-pill">Jejak Konsistensi</span>
        <StreakGame streak={streak} weeklyStreak={weeklyStreak} />
        <h2>7 hari terakhir</h2>
        <div className="activity-calendar">
          {lastSevenDays.map((dateKey) => {
            const date = parseDateKey(dateKey);
            const isCompleted = habit.completedDates.includes(dateKey);
            return (
              <div className={isCompleted ? "activity-day activity-day-active" : "activity-day"} key={dateKey}>
                {isCompleted && <img className="activity-day-star" src={starIcon} alt="" />}
                <span>{new Intl.DateTimeFormat("id-ID", { weekday: "narrow" }).format(date)}</span>
                <strong>{date.getDate()}</strong>
                <small>{isCompleted ? <img className="calendar-icon" src={checkIcon} alt="Selesai" /> : "—"}</small>
              </div>
            );
          })}
        </div>

        <div className="detail-history-list">
          <strong>Riwayat penyelesaian</strong>
          {habit.completedDates.length === 0 ? (
            <p>Belum ada tanggal penyelesaian.</p>
          ) : (
            <p>{[...habit.completedDates].sort().reverse().join(", ")}</p>
          )}
        </div>

        <Link className="secondary-button detail-back" to="/explore">
          Kembali ke Explore
        </Link>
      </div>
    </section>
  );
}

export default HabitDetail;
