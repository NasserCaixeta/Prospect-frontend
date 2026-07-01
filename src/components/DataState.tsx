import { Button } from "./Button";

export function LoadingState({ label = "Carregando..." }: { label?: string }) {
  return <div style={{ color: "var(--text-muted)", padding: 24 }}>{label}</div>;
}

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div style={{ padding: 24 }}>
      <strong>{title}</strong>
      {description && <p style={{ color: "var(--text-muted)", marginBottom: 0 }}>{description}</p>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div style={{ padding: 24 }}>
      <strong style={{ color: "var(--danger)" }}>Erro</strong>
      <p style={{ color: "var(--text-muted)" }}>{message}</p>
      {onRetry && (
        <Button variant="ghost" onClick={onRetry}>
          Tentar novamente
        </Button>
      )}
    </div>
  );
}
