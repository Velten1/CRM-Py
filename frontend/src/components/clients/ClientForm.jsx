import { useEffect, useState } from "react";
import { Button } from "../ui/Button.jsx";

export const emptyClientForm = () => ({
  fullName: "",
  email: "",
  phone: "",
  address: "",
  gender: "",
  income: "",
  birthDate: "",
  contactPreference: "email",
  notes: "",
  acceptData: false,
  company: "",
  tags: "",
});

export function ClientForm({ initial, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyClientForm);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (initial) {
      setForm({
        fullName: initial.fullName ?? "",
        email: initial.email ?? "",
        phone: initial.phone ?? "",
        address: initial.address ?? "",
        gender: initial.gender ?? "",
        income: initial.income ?? "",
        birthDate: initial.birthDate ?? "",
        contactPreference: initial.contactPreference ?? "email",
        notes: initial.notes ?? "",
        acceptData: true,
        company: initial.company ?? "",
        tags: Array.isArray(initial.tags) ? initial.tags.join(", ") : initial.tags ?? "",
      });
    } else {
      setForm(emptyClientForm());
    }
    setStatus(null);
  }, [initial]);

  function updateField(name, value) {
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setStatus(null);

    if (!form.fullName.trim()) {
      setStatus({ type: "error", message: "Informe o nome completo." });
      return;
    }
    if (!form.email.trim()) {
      setStatus({ type: "error", message: "Informe o e-mail." });
      return;
    }
    if (!form.gender) {
      setStatus({ type: "error", message: "Selecione o gênero." });
      return;
    }
    if (!initial && !form.acceptData) {
      setStatus({
        type: "error",
        message: "É necessário aceitar o uso dos dados para cadastro.",
      });
      return;
    }

    const tags = form.tags
      .split(/[,;]+/)
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    onSubmit({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      gender: form.gender,
      income: form.income.trim(),
      birthDate: form.birthDate,
      contactPreference: form.contactPreference,
      notes: form.notes.trim(),
      company: form.company.trim(),
      tags,
    });
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="cf-name">Nome completo</label>
        <input
          id="cf-name"
          value={form.fullName}
          onChange={(e) => updateField("fullName", e.target.value)}
          autoComplete="name"
          required
        />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="cf-email">E-mail</label>
          <input
            id="cf-email"
            type="email"
            inputMode="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="cf-phone">Telefone</label>
          <input
            id="cf-phone"
            type="tel"
            placeholder="(00) 00000-0000"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-company">Empresa</label>
        <input
          id="cf-company"
          value={form.company}
          onChange={(e) => updateField("company", e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="cf-address">Endereço</label>
        <textarea
          id="cf-address"
          rows={2}
          value={form.address}
          onChange={(e) => updateField("address", e.target.value)}
        />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="cf-gender">Gênero</label>
          <select
            id="cf-gender"
            value={form.gender}
            onChange={(e) => updateField("gender", e.target.value)}
            required
          >
            <option value="">Selecione…</option>
            <option value="masculino">Masculino</option>
            <option value="feminino">Feminino</option>
            <option value="outro">Outro</option>
            <option value="prefiro-nao-informar">Prefiro não informar</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="cf-income">Renda mensal (R$)</label>
          <input
            id="cf-income"
            type="number"
            min="0"
            step="0.01"
            value={form.income}
            onChange={(e) => updateField("income", e.target.value)}
          />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="cf-birth">Data de nascimento</label>
          <input
            id="cf-birth"
            type="date"
            value={form.birthDate}
            onChange={(e) => updateField("birthDate", e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="cf-pref">Preferência de contato</label>
          <select
            id="cf-pref"
            value={form.contactPreference}
            onChange={(e) => updateField("contactPreference", e.target.value)}
          >
            <option value="email">E-mail</option>
            <option value="telefone">Telefone</option>
            <option value="whatsapp">WhatsApp</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-tags">Tags (separadas por vírgula)</label>
        <input
          id="cf-tags"
          placeholder="vip, enterprise, varejo"
          value={form.tags}
          onChange={(e) => updateField("tags", e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="cf-notes">Observações</label>
        <textarea
          id="cf-notes"
          rows={2}
          value={form.notes}
          onChange={(e) => updateField("notes", e.target.value)}
        />
      </div>
      {!initial ? (
        <div className="field checkbox-field">
          <input
            id="cf-accept"
            type="checkbox"
            checked={form.acceptData}
            onChange={(e) => updateField("acceptData", e.target.checked)}
          />
          <div className="checkbox-label">
            <label htmlFor="cf-accept">Autorizo o tratamento dos dados conforme política interna</label>
          </div>
        </div>
      ) : null}
      {status ? (
        <p className={status.type === "error" ? "feedback error" : "feedback ok"} role="status">
          {status.message}
        </p>
      ) : null}
      <div className="form-actions">
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
        {onCancel ? (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        ) : null}
      </div>
    </form>
  );
}
