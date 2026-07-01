import { FormEvent, useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ErrorState, LoadingState } from "../components/DataState";
import { TextArea } from "../components/Field";
import { useAuth } from "../features/auth/AuthContext";
import { api } from "../lib/api";

type SettingsMap = Record<string, unknown>;

export function SettingsPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [text, setText] = useState("{}");
  const [error, setError] = useState<string | null>(null);

  const settings = useQuery({
    queryKey: ["settings"],
    queryFn: () => api.get<SettingsMap>("/settings")
  });

  useEffect(() => {
    if (settings.data) setText(JSON.stringify(settings.data, null, 2));
  }, [settings.data]);

  const save = useMutation({
    mutationFn: (payload: SettingsMap) => api.patch<SettingsMap>("/settings", payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["settings"] })
  });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    try {
      const payload = JSON.parse(text) as SettingsMap;
      save.mutate(payload);
    } catch {
      setError("JSON invalido.");
    }
  }

  return (
    <div className="grid">
      <header>
        <h1 className="page-title">Configuracoes</h1>
        <p className="page-subtitle">Settings livres do backend.</p>
      </header>
      <Card title="JSON">
        {settings.isLoading && <LoadingState />}
        {settings.isError && <ErrorState message={settings.error.message} onRetry={() => settings.refetch()} />}
        {!settings.isLoading && (
          <form onSubmit={onSubmit} className="grid">
            <TextArea
              value={text}
              onChange={(event) => setText(event.target.value)}
              readOnly={user?.role !== "admin"}
              style={{ fontFamily: "ui-monospace, monospace", minHeight: 360 }}
            />
            {error && <div style={{ color: "var(--danger)" }}>{error}</div>}
            {user?.role === "admin" ? (
              <Button disabled={save.isPending}>Salvar</Button>
            ) : (
              <p style={{ color: "var(--text-muted)" }}>
                Seu usuario pode visualizar, mas nao editar settings.
              </p>
            )}
          </form>
        )}
      </Card>
    </div>
  );
}
