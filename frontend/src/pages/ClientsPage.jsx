import { useMemo, useState } from "react";
import { useCrm } from "../context/CrmContext.jsx";
import { Modal } from "../components/ui/Modal.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { ClientForm } from "../components/clients/ClientForm.jsx";

export default function ClientsPage() {
  const { clients, addClient, updateClient, removeClient } = useCrm();
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = [...clients].sort((a, b) =>
      (a.fullName || "").localeCompare(b.fullName || "", "pt-BR")
    );
    if (!needle) return list;
    return list.filter((c) => {
      const blob = [
        c.fullName,
        c.email,
        c.company,
        c.phone,
        ...(Array.isArray(c.tags) ? c.tags : []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return blob.includes(needle);
    });
  }, [clients, q]);

  return (
    <div className="page-stack">
      <div className="toolbar">
        <div className="field grow">
          <label htmlFor="search-clients" className="sr-only">
            Buscar clientes
          </label>
          <input
            id="search-clients"
            className="input-lg"
            placeholder="Buscar por nome, e-mail, empresa ou tag…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <Button onClick={() => setModal({ mode: "create" })}>Adicionar cliente</Button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p className="empty-title">Nenhum resultado</p>
          <p className="empty-text">Ajuste a busca ou cadastre um novo cliente.</p>
        </div>
      ) : (
        <ul className="client-table">
          <li className="client-row client-row--head" aria-hidden>
            <span>Cliente</span>
            <span>Contato</span>
            <span>Empresa</span>
            <span className="client-actions-h">Ações</span>
          </li>
          {filtered.map((c) => (
            <li key={c.id} className="client-row">
              <div>
                <p className="client-name">{c.fullName}</p>
                <div className="tag-row">
                  {(c.tags || []).map((t) => (
                    <Badge key={t} tone="accent">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="client-contact">
                <a href={`mailto:${c.email}`}>{c.email}</a>
                <span className="muted">{c.phone || "—"}</span>
              </div>
              <div className="muted">{c.company || "—"}</div>
              <div className="client-actions">
                <Button size="sm" variant="ghost" onClick={() => setModal({ mode: "edit", client: c })}>
                  Editar
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => {
                    if (window.confirm(`Remover ${c.fullName}?`)) removeClient(c.id);
                  }}
                >
                  Excluir
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal
        isOpen={!!modal}
        onClose={() => setModal(null)}
        title={modal?.mode === "edit" ? "Editar cliente" : "Novo cliente"}
      >
        <ClientForm
          key={modal?.client?.id ?? "new"}
          initial={modal?.mode === "edit" ? modal.client : null}
          submitLabel={modal?.mode === "edit" ? "Salvar alterações" : "Cadastrar"}
          onCancel={() => setModal(null)}
          onSubmit={(payload) => {
            if (modal?.mode === "edit" && modal.client) {
              updateClient({ id: modal.client.id, ...payload });
            } else {
              addClient(payload);
            }
            setModal(null);
          }}
        />
      </Modal>
    </div>
  );
}
