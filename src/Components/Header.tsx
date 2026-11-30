
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  Sun,
  Moon,
  Search,
  Bell,
  Activity,
  X,
} from "lucide-react";

interface HeaderProps {
  theme: "dark" | "light";
  toggleTheme: () => void;
  onMenuClick: () => void;
}

function Header({
  theme,
  toggleTheme,
  onMenuClick,
}: HeaderProps) {
  const [time, setTime] = useState(new Date());
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const searchPages = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Explore", path: "/explore" },
    { name: "Technology", path: "/technology" },
    { name: "Operations", path: "/operations" },
    { name: "Analytics", path: "/analytics" },
    { name: "Contact", path: "/contact" },
  ];

  const filteredPages = searchPages.filter((page) =>
    page.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          className="icon-button mobile-menu"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu />
        </button>

        <Link to="/" className="logo">
          <span className="logo-mark"><Activity /></span>
          <span>SYNTH<span className="logo-highlight">CITY</span></span>
        </Link>

        <span className="header-divider" />

        <span className="system-label">FUTURE LIVING SYSTEM</span>
      </div>

      <div className="header-right">
        <div className="header-clock">
          <span className="live-dot" />
          {time.toLocaleTimeString()}
        </div>

        <button
          className="icon-button"
          onClick={() => {
            setSearchOpen(!searchOpen);
            setNotificationsOpen(false);
          }}
          aria-label="Search"
        >
          <Search size={19} />
        </button>

        <button
          className="icon-button notification-button"
          onClick={() => {
            setNotificationsOpen(!notificationsOpen);
            setSearchOpen(false);
          }}
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <button
          className="icon-button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </div>

      {searchOpen && (
        <div className="header-popover search-popover">
          <div className="popover-heading">
            <strong>QUICK SEARCH</strong>
            <button onClick={() => setSearchOpen(false)}>
              <X size={17} />
            </button>
          </div>

          <input
            autoFocus
            placeholder="Search pages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {filteredPages.map((page) => (
            <Link
              key={page.path}
              to={page.path}
              onClick={() => setSearchOpen(false)}
            >
              {page.name}
            </Link>
          ))}

          {filteredPages.length === 0 && (
            <p className="muted-text">No matching pages.</p>
          )}
        </div>
      )}

      {notificationsOpen && (
        <div className="header-popover notification-popover">
          <div className="popover-heading">
            <strong>NOTIFICATIONS</strong>
            <button onClick={() => setNotificationsOpen(false)}>
              <X size={17} />
            </button>
          </div>
          <p><span className="live-dot" /> SYNTHCITY interface initialized.</p>
          <p><span className="live-dot" /> Demo monitoring is active.</p>
          <p className="muted-text">These are local demo notifications.</p>
        </div>
      )}

      {location.pathname !== "/" && (
        <span className="current-page-indicator">
          {location.pathname.replace("/", "").toUpperCase()}
        </span>
      )}
    </header>
  );
}

export default Header;
