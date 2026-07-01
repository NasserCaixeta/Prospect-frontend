import { Outlet } from "react-router-dom";
import { Card } from "../../components/Card";
import { useAuth } from "./AuthContext";

export function RequireAdmin() {
  const { user } = useAuth();

  if (user?.role !== "admin") {
    return (
      <Card title="Acesso negado">
        <p style={{ color: "var(--text-muted)", margin: 0 }}>
          Esta area exige permissao de administrador.
        </p>
      </Card>
    );
  }

  return <Outlet />;
}
