import { Link } from "react-router-dom";
import checkIcon from "../assets/3d-icons/check.svg";

function EmptyState({ message, actionLabel = "Tambah kebiasaan", actionTo = "/manage" }) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon" aria-hidden="true">
        <img src={checkIcon} alt="" />
      </span>
      <p>{message}</p>
      {actionTo && <Link className="primary-button" to={actionTo}>{actionLabel}</Link>}
    </div>
  );
}

export default EmptyState;
