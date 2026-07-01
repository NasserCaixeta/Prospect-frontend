import { FormEvent, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ErrorState, LoadingState } from "../components/DataState";
import { Field, SelectInput, TextArea, TextInput } from "../components/Field";
import { api } from "../lib/api";
import { formatDateTime, formatNullable } from "../lib/format";
import { digitalPresenceLabel, leadStatusLabel, leadStatusOptions, potentialLevelLabel } from "../lib/status";
import type { Lead, LeadEvent, LeadStatus } from "../lib/types";

export function LeadDetailPage() {
  const { leadId } = useParams();
  const queryClient = useQueryClient();
  const [note, setNote] = useState("");

  const lead = useQuery({
    queryKey: ["lead", leadId],
    queryFn: () => api.get<Lead>(`/leads/${leadId}`),
    enabled: Boolean(leadId)
  });

  const events = useQuery({
    queryKey: ["lead", leadId, "events"],
    queryFn: () => api.get<LeadEvent[]>(`/leads/${leadId}/events`),
    enabled: Boolean(leadId)
  });

  const updateLead = useMutation({
    mutationFn: (payload: Partial<Lead>) => api.patch<Lead>(`/leads/${leadId}`, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lead", leadId] });
      queryClient.invalidateQueries({ queryKey: ["lead", leadId, "events"] });
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    }
  });

  const addEvent = useMutation({
    mutationFn: (payload: { event_type: string; note?: string; new_status?: LeadStatus }) =>
      api.post<LeadEvent>(`/leads/${leadId}/events`, payload),
    onSuccess: () => {
      setNote("");
      queryClient.invalidateQueries({ queryKey: ["lead", leadId] });
      queryClient.invalidateQueries({ queryKey: ["lead", leadId, "events"] });
    }
  });

  if (lead.isLoading) return <LoadingState />;
  if (lead.isError) return <ErrorState message={lead.error.message} onRetry={() => lead.refetch()} />;

  const item = lead.data;
  if (!item) return null;

  function onNote(event: FormEvent) {
    event.preventDefault();
    if (!note.trim()) return;
    addEvent.mutate({ event_type: "note", note });
  }

  const whatsappHref =
    item.whatsapp_probable && item.normalized_phone
      ? `https://wa.me/55${item.normalized_phone.replace(/^55/, "")}`
      : null;

  return (
    <div className="grid">
      <header>
        <Link to="/leads" style={{ color: "var(--text-muted)", fontSize: 13 }}>
          Voltar para leads
        </Link>
        <h1 className="page-title" style={{ marginTop: 10 }}>
          {item.name}
        </h1>
        <p className="page-subtitle">
          {formatNullable(item.city)} {item.state ? `- ${item.state}` : ""}
        </p>
      </header>

      <section className="grid grid-2">
        <Card title="Resumo CRM">
          <div className="grid">
            <div>
              <div style={{ color: "var(--text-muted)", fontSize: 12 }}>Score</div>
              <div style={{ color: "var(--blue-electric)", fontSize: 34, fontWeight: 900 }}>
                {item.potential_score}
              </div>
              <Badge tone="blue">{potentialLevelLabel(item.potential_level)}</Badge>
            </div>
            <Field label="Status">
              <SelectInput
                value={item.current_status}
                onChange={(event) => updateLead.mutate({ current_status: event.target.value as LeadStatus })}
              >
                {leadStatusOptions.map((status) => (
                  <option key={status} value={status}>
                    {leadStatusLabel(status)}
                  </option>
                ))}
              </SelectInput>
            </Field>
            <div>
              <strong>Presenca digital:</strong> {digitalPresenceLabel(item.digital_presence)}
            </div>
            <div>
              <strong>Telefone:</strong> {formatNullable(item.phone)}{" "}
              {item.whatsapp_probable && <Badge tone="green">WhatsApp provavel</Badge>}
            </div>
            <div>
              <strong>Segmento:</strong> {formatNullable(item.segment)}
            </div>
            <div>
              <strong>Categoria:</strong> {formatNullable(item.category)}
            </div>
          </div>
        </Card>

        <Card title="Dados editaveis">
          <div className="grid">
            <Field label="Nome">
              <TextInput defaultValue={item.name} onBlur={(event) => updateLead.mutate({ name: event.target.value })} />
            </Field>
            <Field label="Telefone">
              <TextInput defaultValue={item.phone ?? ""} onBlur={(event) => updateLead.mutate({ phone: event.target.value })} />
            </Field>
            <Field label="Site">
              <TextInput defaultValue={item.website_url ?? ""} onBlur={(event) => updateLead.mutate({ website_url: event.target.value })} />
            </Field>
            <Field label="Google Maps">
              <TextInput defaultValue={item.google_maps_url ?? ""} onBlur={(event) => updateLead.mutate({ google_maps_url: event.target.value })} />
            </Field>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {item.website_url && (
                <a href={item.website_url} target="_blank" rel="noreferrer">
                  <Button variant="ghost">Abrir site</Button>
                </a>
              )}
              {item.google_maps_url && (
                <a href={item.google_maps_url} target="_blank" rel="noreferrer">
                  <Button variant="ghost">Abrir Maps</Button>
                </a>
              )}
              {whatsappHref && (
                <a href={whatsappHref} target="_blank" rel="noreferrer">
                  <Button>WhatsApp</Button>
                </a>
              )}
            </div>
          </div>
        </Card>
      </section>

      <section className="grid grid-2">
        <Card title="Adicionar nota">
          <form onSubmit={onNote} className="grid">
            <TextArea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Ex: Ligar amanha pela manha"
            />
            <div style={{ display: "flex", gap: 10 }}>
              <Button disabled={addEvent.isPending}>Salvar nota</Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => addEvent.mutate({ event_type: "contact_attempt", note: "Tentativa de contato registrada." })}
              >
                Registrar contato
              </Button>
            </div>
          </form>
        </Card>

        <Card title="Historico">
          {events.isLoading && <LoadingState />}
          {events.isError && <ErrorState message={events.error.message} onRetry={() => events.refetch()} />}
          {events.data && (
            <div className="grid">
              {events.data.map((event) => (
                <div key={event.id} style={{ borderBottom: "1px solid #101a32", paddingBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <strong>{event.event_type}</strong>
                    <span style={{ color: "var(--text-muted)", fontSize: 12 }}>
                      {formatDateTime(event.created_at)}
                    </span>
                  </div>
                  {event.note && <p style={{ color: "var(--text-muted)" }}>{event.note}</p>}
                  {event.new_status && <Badge tone="blue">{leadStatusLabel(event.new_status)}</Badge>}
                </div>
              ))}
            </div>
          )}
        </Card>
      </section>
    </div>
  );
}
