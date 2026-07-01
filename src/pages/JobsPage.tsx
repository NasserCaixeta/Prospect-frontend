import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Badge } from "../components/Badge";
import { Card } from "../components/Card";
import { ErrorState, LoadingState } from "../components/DataState";
import { api } from "../lib/api";
import { formatDateTime, formatPercent } from "../lib/format";
import { jobStatusLabel } from "../lib/status";
import type { SearchJobListResponse } from "../lib/types";

export function JobsPage() {
  const jobs = useQuery({
    queryKey: ["search-jobs"],
    queryFn: () => api.get<SearchJobListResponse>("/search-jobs?offset=0&limit=50"),
    refetchInterval: 4000
  });

  return (
    <div className="grid">
      <header>
        <h1 className="page-title">Jobs</h1>
        <p className="page-subtitle">Historico de buscas e processamento.</p>
      </header>
      <Card title="Buscas recentes">
        {jobs.isLoading && <LoadingState />}
        {jobs.isError && <ErrorState message={jobs.error.message} onRetry={() => jobs.refetch()} />}
        {jobs.data && (
          <table className="table">
            <thead>
              <tr>
                <th>Busca</th>
                <th>Status</th>
                <th>Progresso</th>
                <th>Encontrados</th>
                <th>Salvos</th>
                <th>Criado</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {jobs.data.items.map((job) => (
                <tr key={job.id}>
                  <td>
                    {job.segment} em {job.city}/{job.state}
                  </td>
                  <td>
                    <Badge tone={job.status === "failed" ? "red" : job.status === "completed" ? "green" : "blue"}>
                      {jobStatusLabel(job.status)}
                    </Badge>
                  </td>
                  <td>{formatPercent(job.progress)}</td>
                  <td>{job.found_count}</td>
                  <td>{job.saved_count}</td>
                  <td>{formatDateTime(job.created_at)}</td>
                  <td>
                    <Link to={`/jobs/${job.id}`}>Abrir</Link>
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
