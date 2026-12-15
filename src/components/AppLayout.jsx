import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import ThemeToggle from "./ThemeToggle";

const pageTitles = {
  "/": ["Dashboard", "Lihat perkembangan kebiasaanmu"],
  "/explore": ["Explore", "Temukan dan kelola kebiasaan"],
  "/manage": ["Manage", "Tambah atau ubah kebiasaan"],
  "/about": ["About", "Tentang My Consistent"],
};

function AppLayout({ habits, setHabits }) {
  const location = useLocation();
  const detailMatch = location.pathname.startsWith("/explore/");
  const [title, subtitle] = detailMatch
    ? ["Habit Detail", "Lihat progres dan riwayat kebiasaan"]
    : (pageTitles[location.pathname] ?? ["Page", "My Consistent"]);

  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-content">
        <header className="page-header">
          <div>
            <p className="page-eyebrow">MY CONSISTENT</p>
            <h1>{title}</h1>
            <p className="page-subtitle">{subtitle}</p>
          </div>
          <div className="header-actions">
            <ThemeToggle />
            <div className="header-avatar" aria-label="Profil pengguna">
              MC
            </div>
          </div>
        </header>

        <div className="page-content">
          <Outlet context={{ habits, setHabits }} />
        </div>
      </main>
    </div>
  );
}

export default AppLayout;
