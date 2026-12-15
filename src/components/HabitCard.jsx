import { Link } from "react-router-dom";
import StreakBadge from "./StreakBadge";
import { getCurrentStreak, getTodayKey } from "../utils/habitStats";
import checkIcon from "../assets/3d-icons/check.svg";

function HabitCard({ habit, onComplete }) {
  const today = getTodayKey();
  const completedToday = habit.completedDates.includes(today);
  const streak = getCurrentStreak(habit);

  return (
    <article className="habit-card">
      <div className="habit-card-top">
        <span className="category-pill">{habit.category}</span>
        <StreakBadge streak={streak} label="Streak harian" unit="hari" />
      </div>

      <Link className="habit-card-title" to={`/explore/${habit.id}`}>
        <h3>{habit.name}</h3>
      </Link>
      <p className="habit-card-target">
        {completedToday ? <><img className="text-icon" src={checkIcon} alt="" /> Selesai hari ini</> : "Belum selesai hari ini"} ·
        {(habit.targetType ?? "weekly") === "daily"
          ? " Target harian"
          : ` Target ${habit.target} kali/minggu`}
      </p>

      <div className="habit-card-actions">
        <button
          className={completedToday ? "complete-button complete-button-active" : "complete-button"}
          type="button"
          onClick={() => onComplete(habit.id)}
        >
          {completedToday ? <><img className="text-icon" src={checkIcon} alt="" /> Batalkan selesai</> : "Tandai selesai"}
        </button>
        <Link className="detail-link" to={`/explore/${habit.id}`}>
          Jejak Konsistensi
        </Link>
      </div>
    </article>
  );
}

export default HabitCard;
