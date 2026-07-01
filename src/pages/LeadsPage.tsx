import { FormEvent, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ErrorState, LoadingState } from "../components/DataState";
import { Field, SelectInput, TextInput } from "../components/Field";
import { api } from "../lib/api";
import { formatNullable } from "../lib/format";
import { digitalPresenceLabel, leadStatusLabel, leadStatusOptions, potentialLevelLabel } from "../lib/status";
import type { Lead, LeadListResponse } from "../lib/types";

interface LeadCreatePayload {
  name: string;
  phone?: string;
  city?: string;
  state?: string;
  segment?: string;
  category?: string;
  address?: string;
  website_url?: string;
  google_maps_url?: string;
}

function compactPayload(form: LeadCreatePayload) {
  return Object.fromEntries(Object.entries(form).filter(([, value]) => value !== undefined && value !== ""));
}

export function LeadsPage() {
  const queryClient = useQueryClient();
  const [city, setCity] = useState("");
  const [segment, setSegment] = useState("");
  const [status, setStatus] = useState("");
  const [withPhone, setWithPhone] = useState("");
  const [form, setForm] = useState<LeadCreatePayload>({ name: "" });
  const [formError, setFormError] = useState<string | null>(null);

  const queryString = useMemo(() => {
    const params = new URLSearchParams({ offset: "0", limit: "50" });
    if (city) params.set("city", city);
    if (segment) params.set("segment", segment);
    if (status) params.set("status", status);
    if (withPhone) params.set("with_phone", withPhone);
    return params.toString();
  }, [city, segment, status, withPhone]);

  const leads = useQuery({
    queryKey: ["leads", queryString],
    queryFn: () => api.get<LeadListResponse>(`/leads?${queryString}`)
  });

  const createLead = useMutation({
    mutationFn: (payload: LeadCreatePayload) => api.post<Lead>("/leads", compactPayload(payload)),
    onSuccess: () => {
      setForm({ name: "" });
      setFormError(null);
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    }
  });

  async function onCreate(event: FormEvent) {
    event.preventDefault();
    if (!form.name || (!form.phone && !form.website_url && !form.google_maps_url)) {
      setFormError("Informe nome e pelo menos telefone, site ou Google Maps.");
      return;
    }
    await createLead.mutateAsync(form);
  }

  async function exportCsv() {
    const csv = await api.downloadCsv("/leads/export.csv");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "leads.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid">
      <header style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
        <div>
          <h1 className="page-title">Leads</h1>
          <p className="page-subtitle">Filtre, cadastre e opere leads do CRM.</p>
        </div>
        <Button variant="ghost" onClick={exportCsv}>
          Exportar CSV
        </Button>
      </header>

      <Card title="Filtros">
        <div className="form-grid">
          <Field label="Cidade">
            <TextInput value={city} onChange={(event) => setCity(event.target.value)} />
          </Field>
          <Field label="Segmento">
            <TextInput value={segment} onChange={(event) => setSegment(event.target.value)} />
          </Field>
          <Field label="Status">
            <SelectInput value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">Todos</option>
              {leadStatusOptions.map((item) => (
                <option key={item} value={item}>
                  {leadStatusLabel(item)}
                </option>
              ))}
            </SelectInput>
          </Field>
          <Field label="Telefone">
            <SelectInput value={withPhone} onChange={(event) => setWithPhone(event.target.value)}>
              <option value="">Todos</option>
              <option value="true">Com telefone</option>
              <option value="false">Sem telefone</option>
            </SelectInput>
          </Field>
        </div>
      </Card>

      <Card title="Novo lead manual">
        <form onSubmit={onCreate} className="form-grid">
          <Field label="Nome">
            <TextInput value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </Field>
          <Field label="Telefone">
            <TextInput value={form.phone ?? ""} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
          </Field>
          <Field label="Cidade">
            <TextInput value={form.city ?? ""} onChange={(event) => setForm({ ...form, city: event.target.value })} />
          </Field>
          <Field label="UF">
            <TextInput maxLength={2} value={form.state ?? ""} onChange={(event) => setForm({ ...form, state: event.target.value.toUpperCase() })} />
          </Field>
          <Field label="Segmento">
            <TextInput value={form.segment ?? ""} onChange={(event) => setForm({ ...form, segment: event.target.value })} />
          </Field>
          <Field label="Site">
            <TextInput value={form.website_url ?? ""} onChange={(event) => setForm({ ...form, website_url: event.target.value })} />
          </Field>
          <Field label="Google Maps">
            <TextInput value={form.google_maps_url ?? ""} onChange={(event) => setForm({ ...form, google_maps_url: event.target.value })} />
          </Field>
          <div style={{ alignSelf: "end" }}>
            <Button disabled={createLead.isPending}>Criar lead</Button>
          </div>
          {formError && <div style={{ color: "var(--danger)" }}>{formError}</div>}
        </form>
      </Card>

      <Card title={`Leads encontrados${leads.data ? `: ${leads.data.total}` : ""}`}>
        {leads.isLoading && <LoadingState />}
        {leads.isError && <ErrorState message={leads.error.message} onRetry={() => leads.refetch()} />}
        {leads.data && (
          <table className="table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Cidade</th>
                <th>Segmento</th>
                <th>Telefone</th>
                <th>Presenca</th>
                <th>Score</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {leads.data.items.map((lead) => (
                <tr key={lead.id}>
                  <td>
                    {lead.name}
                    <div style={{ color: "var(--text-muted)", fontSize: 12 }}>
                      {potentialLevelLabel(lead.potential_level)}
                    </div>
                  </td>
                  <td>{formatNullable(lead.city)}</td>
                  <td>{formatNullable(lead.segment)}</td>
                  <td>
                    {formatNullable(lead.phone)} {lead.whatsapp_probable && <Badge tone="green">WhatsApp</Badge>}
                  </td>
                  <td>{digitalPresenceLabel(lead.digital_presence)}</td>
                  <td style={{ color: "var(--blue-electric)", fontWeight: 900 }}>{lead.potential_score}</td>
                  <td>
                    <Badge tone={lead.current_status === "interessado" ? "blue" : "muted"}>
                      {leadStatusLabel(lead.current_status)}
                    </Badge>
                  </td>
                  <td>
                    <Link to={`/leads/${lead.id}`}>Abrir</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
