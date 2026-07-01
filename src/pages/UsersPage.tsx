import { FormEvent, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ErrorState, LoadingState } from "../components/DataState";
import { Field, SelectInput, TextInput } from "../components/Field";
import { api } from "../lib/api";
import type { User, UserRole } from "../lib/types";

export function UsersPage() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "user" as UserRole });
  const users = useQuery({ queryKey: ["users"], queryFn: () => api.get<User[]>("/users") });
  const createUser = useMutation({
    mutationFn: () => api.post<User>("/users", form),
    onSuccess: () => {
      setForm({ name: "", email: "", password: "", role: "user" });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    }
  });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    createUser.mutate();
  }

  return (
    <div className="grid">
      <header>
        <h1 className="page-title">Usuarios</h1>
        <p className="page-subtitle">Gerencie acessos internos.</p>
      </header>
      <Card title="Criar usuario">
        <form onSubmit={onSubmit} className="form-grid">
          <Field label="Nome">
            <TextInput value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </Field>
          <Field label="Email">
            <TextInput type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </Field>
          <Field label="Senha">
            <TextInput
              type="password"
              minLength={6}
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              required
            />
          </Field>
          <Field label="Role">
            <SelectInput value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value as UserRole })}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </SelectInput>
          </Field>
          <div>
            <Button disabled={createUser.isPending}>Criar</Button>
          </div>
        </form>
      </Card>
      <Card title="Usuarios cadastrados">
        {users.isLoading && <LoadingState />}
        {users.isError && <ErrorState message={users.error.message} onRetry={() => users.refetch()} />}
        {users.data && (
          <table className="table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Role</th>
                <th>Ativo</th>
              </tr>
            </thead>
            <tbody>
              {users.data.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.is_active ? "Sim" : "Nao"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
