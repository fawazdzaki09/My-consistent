import { useEffect, useState } from "react";

function OpeningLoader({ onFinish }) {
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setIsLeaving(true), 1300);
    const finishTimer = window.setTimeout(onFinish, 1800);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`opening-loader${isLeaving ? " opening-loader--leave" : ""}`}
      role="status"
      aria-label="Memuat My Consistent"
    >
      <div className="opening-loader__panel">
        <div className="opening-loader__mark" aria-hidden="true">
          M
        </div>
        <div className="opening-loader__name">
          <span>My</span>
          <strong>Consistent</strong>
        </div>
        <div className="opening-loader__line" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}

export default OpeningLoader;
