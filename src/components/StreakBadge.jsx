import flameIcon from "../assets/3d-icons/flame.svg";

function StreakBadge({ streak, label = "Streak harian", unit = "hari" }) {
  return (
    <span className="streak-badge">
      <img className="text-icon" src={flameIcon} alt="" aria-hidden="true" />
      {label}: {streak} {unit}
    </span>
  );
}

export default StreakBadge;
