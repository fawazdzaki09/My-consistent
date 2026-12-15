import flameIcon from "../assets/3d-icons/flame.svg";
import boltIcon from "../assets/3d-icons/bolt.svg";
import trophyIcon from "../assets/3d-icons/trophy.svg";

function StreakGame({ streak = 0, weeklyStreak = 0 }) {
  const level = Math.floor(streak / 7) + 1;
  const xpInLevel = streak % 7;
  const xpPercent = streak === 0 ? 0 : (xpInLevel === 0 ? 100 : Math.round((xpInLevel / 7) * 100));
  const nextMilestone = streak === 0 ? 7 : (Math.ceil((streak + 1) / 7) * 7);

  return (
    <section className="streak-game" aria-label="Permainan streak">
      <div className="streak-game-sky">
        <span className="streak-game-level">LEVEL {level}</span>
        <div className="streak-game-score">
          <span className="streak-game-flame" aria-hidden="true"><img src={flameIcon} alt="" /></span>
          <div>
            <strong>{streak}</strong>
            <span>{streak === 1 ? "hari streak" : "hari streak"}</span>
          </div>
        </div>
      </div>

      <div className="streak-xp">
        <div className="streak-xp-heading">
          <span>XP konsistensi</span>
          <strong>{xpInLevel}/7</strong>
        </div>
        <div className="streak-xp-track" role="progressbar" aria-label="XP streak" aria-valuemin="0" aria-valuemax="7" aria-valuenow={xpInLevel}>
          <span style={{ width: `${xpPercent}%` }} />
        </div>
        <p>Target berikutnya: <strong>{nextMilestone} hari</strong></p>
      </div>

      <div className="streak-missions">
        <div className="streak-mission">
          <span className="streak-mission-icon"><img src={boltIcon} alt="" /></span>
          <div>
            <small>STREAK HARIAN</small>
            <strong>{streak} hari</strong>
          </div>
        </div>
        <div className="streak-mission">
          <span className="streak-mission-icon"><img src={trophyIcon} alt="" /></span>
          <div>
            <small>STREAK MINGGUAN</small>
            <strong>{weeklyStreak} minggu</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StreakGame;
