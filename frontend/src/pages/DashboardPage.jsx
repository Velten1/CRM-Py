import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useCrm } from "../context/CrmContext.jsx";
import { DEAL_STAGES } from "../data/initialData.js";
import { Badge } from "../components/ui/Badge.jsx";
import {
  IconLayers,
  IconPackage,
  IconSearch,
  IconSettings,
} from "../components/layout/NavIcons.jsx";

function formatMoney(n) {
  return Number(n || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const shortcuts = [
  { to: "/clientes", label: "Clientes", Icon: IconSearch },
  { to: "/negocios", label: "Negócios", Icon: IconPackage },
  { to: "/tarefas", label: "Tarefas", Icon: IconLayers },
  { to: "/configuracoes", label: "Ajustes", Icon: IconSettings },
];

export default function DashboardPage() {
  const { clients, deals, tasks, activities } = useCrm();

  const stats = useMemo(() => {
    const openDeals = deals.filter((d) => d.stage !== "won" && d.stage !== "lost");
    const pipeline = openDeals.reduce((s, d) => s + (Number(d.value) || 0), 0);
    const won = deals.filter((d) => d.stage === "won").length;
    const lost = deals.filter((d) => d.stage === "lost").length;
    const decided = won + lost;
    const winRate = decided ? Math.round((won / decided) * 100) : 0;
    const openTasks = tasks.filter((t) => !t.done).length;
    const byStage = DEAL_STAGES.map((st) => ({
      ...st,
      total: deals
        .filter((d) => d.stage === st.id)
        .reduce((s, d) => s + (Number(d.value) || 0), 0),
      count: deals.filter((d) => d.stage === st.id).length,
    }));
    const maxBar = Math.max(...byStage.map((b) => b.total), 1);
    return { pipeline, openTasks, winRate, byStage, maxBar, clientCount: clients.length };
  }, [clients, deals, tasks]);

  return (
    <div className="page-stack">
      <section className="panel hero-panel">
        <p className="eyebrow">Painel</p>
        <h2 className="hero-title">
          Relacionamentos, pipeline e próximas ações em um só fluxo.
        </h2>
        <p className="lede">Escolha por onde começar.</p>

        <div className="dash-actions">
          {shortcuts.map(({ to, label, Icon }) => (
            <Link key={to} to={to} className="quick-card">
              <span className="quick-card-ico" aria-hidden>
                <Icon />
              </span>
              <span className="quick-card-label">{label}</span>
            </Link>
          ))}
        </div>

        <div className="hero-actions">
          <Link to="/negocios" className="btn btn--primary dash-wide-cta">
            <span className="dash-wide-ico" aria-hidden>
              <IconPackage />
            </span>
            Pipeline completo
          </Link>
        </div>
      </section>

      <div className="stat-grid">
        <article className="stat-card">
          <p className="stat-label">Clientes</p>
          <p className="stat-value">{stats.clientCount}</p>
          <p className="stat-hint">ativos</p>
        </article>
        <article className="stat-card stat-card--accent">
          <p className="stat-label">Pipeline aberto</p>
          <p className="stat-value">{formatMoney(stats.pipeline)}</p>
          <p className="stat-hint">fora de ganho/perdido</p>
        </article>
        <article className="stat-card">
          <p className="stat-label">Tarefas em aberto</p>
          <p className="stat-value">{stats.openTasks}</p>
          <p className="stat-hint">a concluir</p>
        </article>
        <article className="stat-card">
          <p className="stat-label">Taxa de ganho</p>
          <p className="stat-value">{stats.winRate}%</p>
          <p className="stat-hint">ganhos sobre decididos</p>
        </article>
      </div>

      <div className="two-col">
        <section className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Valor por estágio</h2>
            <Badge tone="muted">{deals.length} negócios</Badge>
          </div>
          <ul className="bar-list" aria-label="Distribuição do pipeline">
            {stats.byStage.map((b) => (
              <li key={b.id} className="bar-row">
                <div className="bar-label">
                  <span>{b.label}</span>
                  <span className="bar-meta">
                    {b.count} · {formatMoney(b.total)}
                  </span>
                </div>
                <div className="bar-track" role="presentation">
                  <div
                    className="bar-fill"
                    style={{ width: `${(b.total / stats.maxBar) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Atividade recente</h2>
            <Link to="/configuracoes" className="link-quiet">
              Ajustes
            </Link>
          </div>
          <ul className="activity-list">
            {activities.slice(0, 8).map((a) => (
              <li key={a.id} className="activity-item">
                <span className="activity-dot" aria-hidden />
                <div>
                  <p className="activity-msg">{a.message}</p>
                  <time className="activity-time" dateTime={new Date(a.at).toISOString()}>
                    {new Date(a.at).toLocaleString("pt-BR", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </time>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
