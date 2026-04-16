import { useRef, useState } from "react";
import { useCrm } from "../context/CrmContext.jsx";
import { STORAGE_KEY, createInitialState } from "../data/initialData.js";
import { Button } from "../components/ui/Button.jsx";

function applyTheme(mode) {
  if (mode === "light") {
    document.documentElement.dataset.theme = "light";
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  localStorage.setItem("crm-theme", mode);
}

export default function SettingsPage() {
  const { clients, deals, tasks, activities, restoreInitialState, importState } = useCrm();
  const [msg, setMsg] = useState(null);
  const fileRef = useRef(null);

  function exportJson() {
    const blob = new Blob([JSON.stringify({ clients, deals, tasks, activities }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "crm-pulse-export.json";
    a.click();
    URL.revokeObjectURL(url);
    setMsg({ type: "ok", text: "Exportação concluída." });
  }

  function onPickFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        const ok = importState(data);
        setMsg({
          type: ok ? "ok" : "error",
          text: ok ? "Dados importados com sucesso." : "Arquivo inválido.",
        });
      } catch {
        setMsg({ type: "error", text: "Não foi possível ler o JSON." });
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <h2 className="panel-title">Aparência</h2>
        <p className="muted">Preferência guardada neste navegador.</p>
        <div className="btn-row">
          <Button variant="ghost" onClick={() => applyTheme("dark")}>
            Escuro
          </Button>
          <Button variant="ghost" onClick={() => applyTheme("light")}>
            Claro
          </Button>
        </div>
      </section>

      <section className="panel">
        <h2 className="panel-title">Dados neste dispositivo</h2>
        <p className="muted">
          Identificador de armazenamento: <code className="code">{STORAGE_KEY}</code>
        </p>
        <div className="btn-row">
          <Button variant="primary" onClick={exportJson}>
            Exportar JSON
          </Button>
          <Button variant="ghost" onClick={() => fileRef.current?.click()}>
            Importar JSON
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={onPickFile}
          />
        </div>
        <div className="btn-row">
          <Button
            variant="danger"
            onClick={() => {
              if (
                window.confirm(
                  "Substituir tudo pelo conjunto inicial? Os dados atuais neste navegador serão apagados."
                )
              ) {
                restoreInitialState();
                setMsg({ type: "ok", text: "Conjunto inicial restaurado." });
              }
            }}
          >
            Restaurar conjunto inicial
          </Button>
        </div>
        <p className="hint">
          O conjunto inicial inclui {createInitialState().clients.length} contatos e negócios de
          exemplo para começar.
        </p>
      </section>

      {msg ? (
        <p className={msg.type === "error" ? "feedback error" : "feedback ok"} role="status">
          {msg.text}
        </p>
      ) : null}
    </div>
  );
}
