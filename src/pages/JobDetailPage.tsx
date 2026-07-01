import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ErrorState, LoadingState } from "../components/DataState";
import { api } from "../lib/api";
import { formatDateTime, formatPercent } from "../lib/format";
import { jobStatusLabel, resultActionLabel } from "../lib/status";
import type { SearchJob, SearchJobResult } from "../lib/types";

export function JobDetailPage() {
  const { jobId } = useParams();
  const queryClient = useQueryClient();
  const job = useQuery({
    queryKey: ["search-job", jobId],
    queryFn: () => api.get<SearchJob>(`/search-jobs/${jobId}`),
    enabled: Boolean(jobId),
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status === "pending" || status === "running" ? 2000 : false;
    }
  });
  const results = useQuery({
    queryKey: ["search-job", jobId, "results"],
    queryFn: () => api.get<SearchJobResult[]>(`/search-jobs/${jobId}/results`),
    enabled: Boolean(jobId)
  });
  const cancel = useMutation({
    mutationFn: () => api.post<SearchJob>(`/search-jobs/${jobId}/cancel`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["search-job", jobId] })
  });

  if (job.isLoading) return <LoadingState />;
  if (job.isError) return <ErrorState message={job.error.message} onRetry={() => job.refetch()} />;

  const item = job.data;
  if (!item) return null;

  return (
    <div className="grid">
      <header>
        <Link to="/jobs" style={{ color: "var(--text-muted)", fontSize: 13 }}>
          Voltar para jobs
        </Link>
        <h1 className="page-title" style={{ marginTop: 10 }}>
          {item.segment} em {item.city}/{item.state}
        </h1>
        <p className="page-subtitle">Criado em {formatDateTime(item.created_at)}</p>
      </header>
      <Card
        title="Resumo"
        action={
          (item.status === "pending" || item.status === "running") && (
            <Button variant="danger" onClick={() => cancel.mutate()}>
              Cancelar
            </Button>
          )
        }
      >
        <div className="grid">
          <Badge tone={item.status === "failed" ? "red" : item.status === "completed" ? "green" : "blue"}>
            {jobStatusLabel(item.status)}
          </Badge>
          <div>{formatPercent(item.progress)}</div>
          <div style={{ height: 9, background: "#07101f", border: "1px solid var(--border)", borderRadius: 999, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${item.progress}%`, background: "linear-gradient(90deg, var(--blue), var(--blue-electric))" }} />
          </div>
          <div>Encontrados: {item.found_count}</div>
          <div>Salvos: {item.saved_count}</div>
          {item.error_message && <div style={{ color: "var(--danger)" }}>{item.error_message}</div>}
        </div>
      </Card>
      <Card title="Resultados">
        {results.isLoading && <LoadingState />}
        {results.isError && <ErrorState message={results.error.message} onRetry={() => results.refetch()} />}
        {results.data && (
          <table className="table">
            <thead>
              <tr>
                <th>Acao</th>
                <th>Lead</th>
                <th>Erro</th>
                <th>Raw data</th>
              </tr>
            </thead>
            <tbody>
              {results.data.map((result) => (
                <tr key={result.id}>
                  <td>{resultActionLabel(result.action)}</td>
                  <td>{result.lead ? <Link to={`/leads/${result.lead.id}`}>{result.lead.name}</Link> : "-"}</td>
                  <td style={{ color: "var(--danger)" }}>{result.error_message ?? "-"}</td>
                  <td>
                    <code>{result.raw_data ? JSON.stringify(result.raw_data).slice(0, 90) : "-"}</code>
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
