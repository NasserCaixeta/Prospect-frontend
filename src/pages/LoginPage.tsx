import { FormEvent, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Field, TextInput } from "../components/Field";
import { useAuth } from "../features/auth/AuthContext";
import { ApiError } from "../lib/api";

export function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await login(email, password);
      const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;
      navigate(from || "/dashboard", { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Nao foi possivel entrar.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}>
      <div style={{ width: "min(420px, 100%)" }}>
        <div style={{ marginBottom: 18 }}>
          <div
            style={{
              color: "var(--blue-electric)",
              fontSize: 12,
              fontWeight: 900,
              letterSpacing: 2
            }}
          >
            PROSPECT
          </div>
          <h1 className="page-title">Acesse o painel</h1>
          <p className="page-subtitle">Entre para operar leads, buscas e CRM.</p>
        </div>
        <Card>
          <form onSubmit={onSubmit} className="grid">
            <Field label="Email">
              <TextInput
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </Field>
            <Field label="Senha">
              <TextInput
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </Field>
            {error && <div style={{ color: "var(--danger)", fontSize: 13 }}>{error}</div>}
            <Button disabled={isSubmitting}>{isSubmitting ? "Entrando..." : "Entrar"}</Button>
          </form>
        </Card>
      </div>
    </main>
  );
}
