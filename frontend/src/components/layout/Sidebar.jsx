import { Link, NavLink } from "react-router-dom";
import {
  IconDashboard,
  IconLayers,
  IconMark,
  IconPackage,
  IconSearch,
  IconSettings,
} from "./NavIcons.jsx";

const links = [
  { to: "/", label: "Painel", Icon: IconDashboard, end: true },
  { to: "/clientes", label: "Clientes", Icon: IconSearch },
  { to: "/negocios", label: "Negócios", Icon: IconPackage },
  { to: "/tarefas", label: "Tarefas", Icon: IconLayers },
  { to: "/configuracoes", label: "Ajustes", Icon: IconSettings },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <Link to="/" className="sidebar-mark" title="Início">
        <IconMark />
      </Link>
      <nav className="sidebar-nav" aria-label="Principal">
        {links.map(({ to, label, Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={!!end}
            className={({ isActive }) => `sidebar-link${isActive ? " is-active" : ""}`}
            title={label}
          >
            <span className="sidebar-ico">
              <Icon />
            </span>
            <span className="sr-only">{label}</span>
          </NavLink>
        ))}
      </nav>
      <footer className="sidebar-mini">
        <a href="#" className="sidebar-mini-link">
          Privacidade
        </a>
        <a href="#" className="sidebar-mini-link">
          Cookies
        </a>
      </footer>
    </aside>
  );
}
