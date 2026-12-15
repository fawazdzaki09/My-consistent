import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", icon: "⌂" },
  { to: "/explore", label: "Explore", icon: "⌕" },
  { to: "/manage", label: "Manage", icon: "+" },
  { to: "/about", label: "About", icon: "i" },
];

function Navbar() {
  return (
    <>
      <aside className="sidebar" aria-label="Navigasi utama">
        <NavLink to="/" className="brand" aria-label="Kembali ke Dashboard">
          <span className="brand-mark">M</span>
          <span>
            <strong>My</strong>
            <strong>Consistent</strong>
          </span>
        </NavLink>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `nav-item ${isActive ? "nav-item-active" : ""}`
              }
            >
              <span className="nav-icon" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <nav className="bottom-nav" aria-label="Navigasi utama mobile">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `bottom-nav-item ${isActive ? "bottom-nav-item-active" : ""}`
            }
          >
            <span className="bottom-nav-icon" aria-hidden="true">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Navbar;
