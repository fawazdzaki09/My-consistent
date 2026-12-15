import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="foundation-card not-found-card">
      <span className="not-found-number">404</span>
      <h2>Halaman tidak ditemukan</h2>
      <p>Alamat yang Anda buka tidak tersedia di aplikasi My Consistent.</p>
      <Link className="primary-button" to="/">
        Kembali ke Dashboard
      </Link>
    </section>
  );
}

export default NotFound;
