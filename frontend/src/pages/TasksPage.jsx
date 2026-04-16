import { useMemo, useState } from "react";
import { useCrm } from "../context/CrmContext.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Badge } from "../components/ui/Badge.jsx";

const priorityLabel = { high: "Alta", medium: "Média", low: "Baixa" };

export default function TasksPage() {
  const { tasks, clients, deals, addTask, toggleTask, removeTask } = useCrm();
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [clientId, setClientId] = useState("");
  const [priority, setPriority] = useState("medium");

  const clientMap = useMemo(
    () => Object.fromEntries(clients.map((c) => [c.id, c.fullName])),
    [clients]
  );
  const dealMap = useMemo(() => Object.fromEntries(deals.map((d) => [d.id, d.title])), [deals]);

  const sorted = useMemo(() => {
    return [...tasks].sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      return (a.dueDate || "").localeCompare(b.dueDate || "");
    });
  }, [tasks]);

  function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      title: title.trim(),
      dueDate: due || new Date().toISOString().slice(0, 10),
      clientId: clientId || null,
      dealId: null,
      priority,
    });
    setTitle("");
    setDue("");
    setClientId("");
    setPriority("medium");
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <h2 className="panel-title">Nova tarefa</h2>
        <form className="task-quick" onSubmit={handleAdd}>
          <input
            className="input-lg"
            placeholder="Descreva a próxima ação…"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input type="date" value={due} onChange={(e) => setDue(e.target.value)} />
          <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
            <option value="">Cliente (opcional)</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName}
              </option>
            ))}
          </select>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="high">Prioridade alta</option>
            <option value="medium">Prioridade média</option>
            <option value="low">Prioridade baixa</option>
          </select>
          <Button type="submit" variant="primary">
            Adicionar
          </Button>
        </form>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2 className="panel-title">Lista</h2>
          <span className="muted">{sorted.filter((t) => !t.done).length} abertas</span>
        </div>
        <ul className="task-list">
          {sorted.map((t) => (
            <li key={t.id} className={`task-row${t.done ? " is-done" : ""}`}>
              <label className="task-check">
                <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} />
                <span className="sr-only">Concluir</span>
              </label>
              <div className="task-main">
                <p className="task-title">{t.title}</p>
                <p className="task-meta muted">
                  {t.dueDate
                    ? new Date(t.dueDate + "T12:00:00").toLocaleDateString("pt-BR")
                    : "Sem data"}
                  {t.clientId ? ` · ${clientMap[t.clientId]}` : ""}
                  {t.dealId ? ` · ${dealMap[t.dealId]}` : ""}
                </p>
              </div>
              <Badge tone={t.priority === "high" ? "danger" : t.priority === "low" ? "muted" : "accent"}>
                {priorityLabel[t.priority] || "Média"}
              </Badge>
              <Button variant="ghost" size="sm" onClick={() => removeTask(t.id)}>
                Excluir
              </Button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
