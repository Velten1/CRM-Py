import { useMemo, useState } from "react";
import { useCrm } from "../context/CrmContext.jsx";
import { DEAL_STAGES } from "../data/initialData.js";
import { Modal } from "../components/ui/Modal.jsx";
import { Button } from "../components/ui/Button.jsx";

function formatMoney(n) {
  return Number(n || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function DealsPage() {
  const { deals, clients, addDeal, updateDealStage, removeDeal } = useCrm();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", value: "", clientId: "", stage: "lead" });

  const clientMap = useMemo(
    () => Object.fromEntries(clients.map((c) => [c.id, c.fullName])),
    [clients]
  );

  const columns = useMemo(() => {
    return DEAL_STAGES.map((s) => ({
      ...s,
      items: deals.filter((d) => d.stage === s.id),
    }));
  }, [deals]);

  function submitDeal(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.clientId) return;
    addDeal({
      title: form.title.trim(),
      value: Number(form.value) || 0,
      clientId: form.clientId,
      stage: form.stage || "lead",
    });
    setForm({ title: "", value: "", clientId: "", stage: "lead" });
    setOpen(false);
  }

  return (
    <div className="page-stack">
      <div className="toolbar">
        <p className="toolbar-lede">
          Altere o estágio pelo menu de cada cartão. Valores são ilustrativos e ficam salvos no
          navegador.
        </p>
        <Button onClick={() => setOpen(true)} disabled={clients.length === 0}>
          Novo negócio
        </Button>
      </div>
      {clients.length === 0 ? (
        <p className="feedback error" role="status">
          Cadastre ao menos um cliente para vincular negócios.
        </p>
      ) : null}

      <div className="board">
        {columns.map((col) => (
          <section key={col.id} className="board-col">
            <header className="board-col-head">
              <h2>{col.label}</h2>
              <span className="board-count">{col.items.length}</span>
            </header>
            <ul className="board-cards">
              {col.items.map((d) => (
                <li key={d.id} className="deal-card">
                  <p className="deal-title">{d.title}</p>
                  <p className="deal-value">{formatMoney(d.value)}</p>
                  <p className="deal-client muted">{clientMap[d.clientId] ?? "Cliente"}</p>
                  <label className="sr-only" htmlFor={`stage-${d.id}`}>
                    Estágio
                  </label>
                  <select
                    id={`stage-${d.id}`}
                    className="select-inline"
                    value={d.stage}
                    onChange={(e) => updateDealStage(d.id, e.target.value)}
                  >
                    {DEAL_STAGES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <div className="deal-foot">
                    <Button variant="ghost" size="sm" onClick={() => removeDeal(d.id)}>
                      Remover
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <Modal title="Novo negócio" isOpen={open} onClose={() => setOpen(false)}>
        <form className="form-grid" onSubmit={submitDeal}>
          <div className="field">
            <label htmlFor="deal-title">Título</label>
            <input
              id="deal-title"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              required
            />
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="deal-value">Valor (R$)</label>
              <input
                id="deal-value"
                type="number"
                min="0"
                step="100"
                value={form.value}
                onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="deal-stage">Estágio inicial</label>
              <select
                id="deal-stage"
                value={form.stage}
                onChange={(e) => setForm((f) => ({ ...f, stage: e.target.value }))}
              >
                {DEAL_STAGES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="deal-client">Cliente</label>
            <select
              id="deal-client"
              value={form.clientId}
              onChange={(e) => setForm((f) => ({ ...f, clientId: e.target.value }))}
              required
            >
              <option value="">Selecione…</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.fullName}
                </option>
              ))}
            </select>
          </div>
          <div className="form-actions">
            <Button type="submit" variant="primary">
              Criar negócio
            </Button>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
