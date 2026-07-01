import { FormEvent, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Field, TextInput } from "../components/Field";
import { api } from "../lib/api";
import { formatPercent } from "../lib/format";
import { jobStatusLabel } from "../lib/status";
import type { SearchJob } from "../lib/types";

export function SearchPage() {
  const [createdJobId, setCreatedJobId] = useState<number | null>(null);
  const [form, setForm] = useState({
    city: "",
    state: "",
    segment: "",
    max_results: 10,
    prioritize_without_site: false,
    prioritize_with_phone: false,
    include_bad_websites: true
  });

  const createJob = useMutation({
    mutationFn: () => api.post<SearchJob>("/search-jobs", form),
    onSuccess: (job) => setCreatedJobId(job.id)
  });

  const job = useQuery({
    queryKey: ["search-job", createdJobId],
    queryFn: () => api.get<SearchJob>(`/search-jobs/${createdJobId}`),
    enabled: Boolean(createdJobId),
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status === "pending" || status === "running" ? 2000 : false;
    }
  });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    createJob.mutate();
  }

  return (
    <div className="grid">
      <header>
        <h1 className="page-title">Buscar Leads</h1>
        <p className="page-subtitle">Crie uma busca automatizada no Google Maps.</p>
      </header>

      <Card title="Nova busca">
        <form onSubmit={onSubmit} className="form-grid">
          <Field label="Cidade">
            <TextInput value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} required />
          </Field>
          <Field label="UF">
            <TextInput
              maxLength={2}
              value={form.state}
              onChange={(event) => setForm({ ...form, state: event.target.value.toUpperCase() })}
              required
            />
          </Field>
          <Field label="Segmento">
            <TextInput value={form.segment} onChange={(event) => setForm({ ...form, segment: event.target.value })} required />
          </Field>
          <Field label="Limite">
            <TextInput
              type="number"
              min={1}
              max={20}
              value={form.max_results}
              onChange={(event) => setForm({ ...form, max_results: Number(event.target.value) })}
            />
          </Field>
          <label>
            <input
              type="checkbox"
              checked={form.prioritize_without_site}
              onChange={(event) => setForm({ ...form, prioritize_without_site: event.target.checked })}
            />{" "}
            Priorizar sem site
          </label>
          <label>
            <input
              type="checkbox"
              checked={form.prioritize_with_phone}
              onChange={(event) => setForm({ ...form, prioritize_with_phone: event.target.checked })}
            />{" "}
            Priorizar com telefone
          </label>
          <label>
            <input
              type="checkbox"
              checked={form.include_bad_websites}
              onChange={(event) => setForm({ ...form, include_bad_websites: event.target.checked })}
            />{" "}
            Incluir sites ruins
          </label>
          <div>
            <Button disabled={createJob.isPending}>Iniciar busca</Button>
          </div>
        </form>
      </Card>

      {job.data && (
        <Card title="Job criado" action={<Link to={`/jobs/${job.data.id}`}>Abrir detalhe</Link>}>
          <div className="grid">
            <div>
              <strong>Status:</strong> {jobStatusLabel(job.data.status)}
            </div>
            <div>
              <strong>Progresso:</strong> {formatPercent(job.data.progress)}
            </div>
            <div style={{ height: 9, background: "#07101f", border: "1px solid var(--border)", borderRadius: 999, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${job.data.progress}%`, background: "linear-gradient(90deg, var(--blue), var(--blue-electric))" }} />
            </div>
            <div>
              <strong>Encontrados:</strong> {job.data.found_count}
            </div>
            <div>
              <strong>Salvos:</strong> {job.data.saved_count}
            </div>
            {job.data.error_message && <div style={{ color: "var(--danger)" }}>{job.data.error_message}</div>}
          </div>
        </Card>
      )}
    </div>
  );
}
