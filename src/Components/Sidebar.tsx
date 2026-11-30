
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Info,
  Compass,
  Cpu,
  Activity,
  BarChart3,
  Mail,
  X,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  closeSidebar: () => void;
}

export default function Sidebar({
  isOpen,
  closeSidebar,
}: SidebarProps) {
  const links = [
    { name: "Home", path: "/", icon: LayoutDashboard },
    { name: "About", path: "/about", icon: Info },
    { name: "Explore", path: "/explore", icon: Compass },
    { name: "Technology", path: "/technology", icon: Cpu },
    { name: "Operations", path: "/operations", icon: Activity },
    { name: "Analytics", path: "/analytics", icon: BarChart3 },
    { name: "Contact", path: "/contact", icon: Mail },
  ];

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-heading">
        <h2>SYNTHCITY</h2>

        <button onClick={closeSidebar} className="sidebar-close">
          <X size={20} />
        </button>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Icon size={19} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-status">
        <span>●</span> SYSTEM ONLINE
      </div>
    </aside>
  );
}
