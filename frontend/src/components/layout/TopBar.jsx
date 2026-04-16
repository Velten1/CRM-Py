import { Link, useLocation } from "react-router-dom";

const titles = {
  "/": "Painel",
  "/clientes": "Clientes",
  "/negocios": "Negócios",
  "/tarefas": "Tarefas",
  "/configuracoes": "Ajustes",
};

export function TopBar() {
  const { pathname } = useLocation();
  const title = titles[pathname] ?? "CRM";

  return (
    <header className="topbar">
      <h1 className="topbar-title">{title}</h1>
      <nav className="topbar-capsule" aria-label="Ações rápidas">
        <Link to="/configuracoes" className="topbar-link">
          Central
        </Link>
        <Link to="/clientes" className="topbar-cta">
          Novo registro
        </Link>
        <span className="topbar-link topbar-link--muted">Conta</span>
      </nav>
    </header>
  );
}
