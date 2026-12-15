function ProgressBar({ progress, label = "Progress mingguan" }) {
  return (
    <div className="progress-block">
      <div className="progress-heading">
        <span>{label}</span>
        <strong>{progress}%</strong>
      </div>
      <div className="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress}>
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
