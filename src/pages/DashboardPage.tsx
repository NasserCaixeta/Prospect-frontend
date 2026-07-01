import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ErrorState, LoadingState } from "../components/DataState";
import { api } from "../lib/api";
import { leadStatusLabel } from "../lib/status";
import type { DashboardBreakdown, DashboardMetrics, LeadStatus } from "../lib/types";

function MetricCard({ label, value, tone }: { label: string; value: number; tone?: string }) {
  return (
    <Card>
      <div style={{ color: "var(--text-muted)", fontSize: 11, textTransform: "uppercase", letterSpacing: 1.3 }}>
        {label}
      </div>
      <div style={{ fontSize: 30, fontWeight: 900, marginTop: 10, color: tone ?? "var(--text)" }}>
        {value}
      </div>
    </Card>
  );
}

function BreakdownList({ title, rows }: { title: string; rows: Record<string, number> }) {
  const entries = Object.entries(rows).sort((a, b) => b[1] - a[1]).slice(0, 8);

  return (
    <Card title={title}>
      {entries.length === 0 ? (
        <p style={{ color: "var(--text-muted)", margin: 0 }}>Sem dados.</p>
      ) : (
        <div className="grid">
          {entries.map(([key, count]) => (
            <div key={key} style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)" }}>
              <span>{title === "Por status" ? leadStatusLabel(key as LeadStatus) : key}</span>
              <strong style={{ color: "var(--text)" }}>{count}</strong>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

export function DashboardPage() {
  const metrics = useQuery({
    queryKey: ["dashboard", "metrics"],
    queryFn: () => api.get<DashboardMetrics>("/dashboard/metrics")
  });
  const breakdown = useQuery({
    queryKey: ["dashboard", "breakdown"],
    queryFn: () => api.get<DashboardBreakdown>("/dashboard/breakdown")
  });

  if (metrics.isLoading || breakdown.isLoading) return <LoadingState />;
  if (metrics.isError) return <ErrorState message={metrics.error.message} onRetry={() => metrics.refetch()} />;
  if (breakdown.isError) return <ErrorState message={breakdown.error.message} onRetry={() => breakdown.refetch()} />;

  const m = metrics.data;
  const b = breakdown.data;
  if (!m || !b) return null;

  return (
    <div className="grid">
      <header style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
        <div>
          <div style={{ color: "var(--blue-electric)", fontSize: 11, fontWeight: 900, letterSpacing: 2 }}>
            CENTRO DE COMANDO
          </div>
          <h1 className="page-title">Dashboard de prospeccao</h1>
          <p className="page-subtitle">Monitore leads, sites ruins e jobs de busca.</p>
        </div>
        <Link to="/search">
          <Button>Nova busca</Button>
        </Link>
      </header>

      <section className="grid grid-4">
        <MetricCard label="Total leads" value={m.total_leads} />
        <MetricCard label="Sem site" value={m.leads_without_site} tone="var(--blue-electric)" />
        <MetricCard label="Site ruim" value={m.bad_site_leads} tone="var(--warning)" />
        <MetricCard label="Fechados" value={m.closed_leads} tone="var(--success)" />
      </section>

      <section className="grid grid-4">
        <MetricCard label="Com telefone" value={m.leads_with_phone} />
        <MetricCard label="Contatados" value={m.contacted_leads} />
        <MetricCard label="Interessados" value={m.interested_leads} tone="var(--blue-electric)" />
        <MetricCard label="Pipeline ativo" value={m.contacted_leads + m.interested_leads} />
      </section>

      <section className="grid grid-2">
        <BreakdownList title="Por cidade" rows={b.by_city} />
        <BreakdownList title="Por segmento" rows={b.by_segment} />
      </section>

      <BreakdownList title="Por status" rows={b.by_status} />
    </div>
  );
}
