# Prospect Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete Prospect internal frontend with Cyber/Tech styling, auth, dashboard, leads/CRM, search jobs, users, and settings.

**Architecture:** Use a Vite React TypeScript single-page app. Keep API access centralized in `src/lib/api.ts`, authentication in `src/features/auth`, reusable shell/UI in `src/components`, and route pages in `src/pages`. Use React Router for navigation and TanStack Query for server state, polling, caching, loading, and error states.

**Tech Stack:** React, TypeScript, Vite, React Router, TanStack Query, Vitest, Testing Library, CSS Modules/plain CSS, native `fetch`.

---

## File Structure

Create this structure:

```text
package.json
index.html
vite.config.ts
tsconfig.json
tsconfig.node.json
.env.example
src/
  main.tsx
  App.tsx
  styles/global.css
  lib/api.ts
  lib/types.ts
  lib/format.ts
  lib/status.ts
  features/auth/AuthContext.tsx
  features/auth/RequireAuth.tsx
  features/auth/RequireAdmin.tsx
  components/AppShell.tsx
  components/Button.tsx
  components/Card.tsx
  components/Field.tsx
  components/Badge.tsx
  components/DataState.tsx
  pages/LoginPage.tsx
  pages/DashboardPage.tsx
  pages/LeadsPage.tsx
  pages/LeadDetailPage.tsx
  pages/SearchPage.tsx
  pages/JobsPage.tsx
  pages/JobDetailPage.tsx
  pages/UsersPage.tsx
  pages/SettingsPage.tsx
  test/setup.ts
```

Responsibilities:

- `src/lib/api.ts`: all HTTP calls, token injection, error normalization, CSV download.
- `src/lib/types.ts`: backend-aligned TypeScript types and enums as string unions.
- `src/features/auth/*`: current user state, login/logout, auth guards.
- `src/components/*`: reusable visual primitives and app shell.
- `src/pages/*`: route-level screens and feature workflows.
- `src/styles/global.css`: Cyber/Tech theme tokens, layout, forms, tables, responsive rules.

## Task 1: Scaffold Vite React TypeScript App

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `.env.example`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/test/setup.ts`

- [ ] **Step 1: Create package manifest**

Create `package.json`:

```json
{
  "name": "prospect-frontend",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite --host 0.0.0.0",
    "build": "tsc -b && vite build",
    "test": "vitest run",
    "test:watch": "vitest",
    "lint": "tsc -b --noEmit"
  },
  "dependencies": {
    "@tanstack/react-query": "^5.51.21",
    "lucide-react": "^0.468.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.2"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.4.8",
    "@testing-library/react": "^16.0.1",
    "@testing-library/user-event": "^14.5.2",
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "jsdom": "^25.0.1",
    "typescript": "^5.5.4",
    "vite": "^5.4.2",
    "vitest": "^2.0.5"
  }
}
```

- [ ] **Step 2: Create Vite and TypeScript config**

Create `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/auth": "http://localhost:8000",
      "/dashboard": "http://localhost:8000",
      "/leads": "http://localhost:8000",
      "/search-jobs": "http://localhost:8000",
      "/settings": "http://localhost:8000",
      "/users": "http://localhost:8000"
    }
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts"
  }
});
```

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ES2020"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

Create `tsconfig.node.json`:

```json
{
  "compilerOptions": {
    "composite": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 3: Create app entry files**

Create `.env.example`:

```bash
VITE_API_BASE_URL=
```

Create `index.html`:

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Prospect</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Create `src/test/setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
```

Create `src/App.tsx`:

```tsx
export function App() {
  return <div>Prospect</div>;
}
```

Create `src/main.tsx`:

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 4: Create placeholder stylesheet**

Create `src/styles/global.css`:

```css
:root {
  color-scheme: dark;
  font-family:
    Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

body {
  margin: 0;
  background: #05070d;
  color: #e5f0ff;
}
```

- [ ] **Step 5: Install dependencies**

Run:

```bash
npm install
```

Expected: dependencies install and `package-lock.json` is created.

- [ ] **Step 6: Verify scaffold**

Run:

```bash
npm run build
npm run test
```

Expected: build succeeds and Vitest exits with no test files or passing setup.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json index.html vite.config.ts tsconfig.json tsconfig.node.json .env.example src
git commit -m "chore: scaffold React frontend"
```

## Task 2: Add Backend Types, Formatting, And Status Helpers

**Files:**
- Create: `src/lib/types.ts`
- Create: `src/lib/format.ts`
- Create: `src/lib/status.ts`
- Create: `src/lib/status.test.ts`

- [ ] **Step 1: Write status helper tests**

Create `src/lib/status.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { digitalPresenceLabel, leadStatusLabel, potentialLevelLabel } from "./status";

describe("status labels", () => {
  it("formats backend enum values for display", () => {
    expect(leadStatusLabel("a_contatar")).toBe("A contatar");
    expect(digitalPresenceLabel("site_ruim")).toBe("Site ruim");
    expect(potentialLevelLabel("alto")).toBe("Alto");
  });
});
```

- [ ] **Step 2: Run failing test**

Run:

```bash
npm run test -- src/lib/status.test.ts
```

Expected: fails because `src/lib/status.ts` does not exist.

- [ ] **Step 3: Create backend-aligned types**

Create `src/lib/types.ts`:

```ts
export type UserRole = "admin" | "user";

export type LeadStatus =
  | "novo"
  | "a_contatar"
  | "contatado"
  | "nao_respondeu"
  | "interessado"
  | "proposta_enviada"
  | "fechado"
  | "perdido"
  | "nao_contatar";

export type DigitalPresence = "sem_site" | "site_ruim" | "site_ok" | "site_desconhecido";
export type PotentialLevel = "baixo" | "medio" | "alto";

export type SearchJobStatus =
  | "pending"
  | "running"
  | "completed"
  | "failed"
  | "canceled"
  | "requires_manual_review";

export type SearchResultAction = "created" | "updated" | "duplicate" | "skipped" | "failed";
export type LeadEventType = "note" | "status_change" | "contact_attempt" | "manual_update";

export interface User {
  id: number;
  email: string;
  name: string;
  role: UserRole;
  is_active: boolean;
}

export interface TokenResponse {
  access_token: string;
  token_type: "bearer";
}

export interface Lead {
  id: number;
  name: string;
  normalized_name: string;
  phone: string | null;
  normalized_phone: string | null;
  whatsapp_probable: boolean;
  city: string | null;
  state: string | null;
  segment: string | null;
  category: string | null;
  address: string | null;
  website_url: string | null;
  google_maps_url: string | null;
  rating: number | null;
  review_count: number | null;
  digital_presence: DigitalPresence;
  potential_score: number;
  potential_level: PotentialLevel;
  current_status: LeadStatus;
  assigned_to_user_id: number | null;
  created_at: string;
}

export interface LeadListResponse {
  items: Lead[];
  total: number;
}

export interface LeadEvent {
  id: number;
  lead_id: number;
  event_type: LeadEventType;
  old_status: LeadStatus | null;
  new_status: LeadStatus | null;
  note: string | null;
  created_at: string;
}

export interface SearchJob {
  id: number;
  city: string;
  state: string;
  segment: string;
  max_results: number;
  prioritize_without_site: boolean;
  prioritize_with_phone: boolean;
  include_bad_websites: boolean;
  status: SearchJobStatus;
  progress: number;
  found_count: number;
  saved_count: number;
  error_message: string | null;
  cancel_requested: boolean;
  created_at: string;
}

export interface SearchJobListResponse {
  items: SearchJob[];
  total: number;
}

export interface SearchJobResult {
  id: number;
  action: SearchResultAction;
  raw_data: Record<string, unknown> | null;
  error_message: string | null;
  lead: Lead | null;
}

export interface DashboardMetrics {
  total_leads: number;
  leads_without_site: number;
  bad_site_leads: number;
  leads_with_phone: number;
  contacted_leads: number;
  interested_leads: number;
  closed_leads: number;
}

export interface DashboardBreakdown {
  by_city: Record<string, number>;
  by_segment: Record<string, number>;
  by_status: Record<string, number>;
}
```

- [ ] **Step 4: Create formatting helpers**

Create `src/lib/format.ts`:

```ts
export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date(value));
}

export function formatNullable(value: string | number | null | undefined) {
  return value === null || value === undefined || value === "" ? "—" : String(value);
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}
```

- [ ] **Step 5: Create status helpers**

Create `src/lib/status.ts`:

```ts
import type {
  DigitalPresence,
  LeadStatus,
  PotentialLevel,
  SearchJobStatus,
  SearchResultAction
} from "./types";

const leadStatusLabels: Record<LeadStatus, string> = {
  novo: "Novo",
  a_contatar: "A contatar",
  contatado: "Contatado",
  nao_respondeu: "Nao respondeu",
  interessado: "Interessado",
  proposta_enviada: "Proposta enviada",
  fechado: "Fechado",
  perdido: "Perdido",
  nao_contatar: "Nao contatar"
};

const digitalPresenceLabels: Record<DigitalPresence, string> = {
  sem_site: "Sem site",
  site_ruim: "Site ruim",
  site_ok: "Site ok",
  site_desconhecido: "Site desconhecido"
};

const potentialLevelLabels: Record<PotentialLevel, string> = {
  baixo: "Baixo",
  medio: "Medio",
  alto: "Alto"
};

const jobStatusLabels: Record<SearchJobStatus, string> = {
  pending: "Pendente",
  running: "Rodando",
  completed: "Concluido",
  failed: "Falhou",
  canceled: "Cancelado",
  requires_manual_review: "Revisao manual"
};

const resultActionLabels: Record<SearchResultAction, string> = {
  created: "Criado",
  updated: "Atualizado",
  duplicate: "Duplicado",
  skipped: "Ignorado",
  failed: "Falhou"
};

export const leadStatusOptions = Object.keys(leadStatusLabels) as LeadStatus[];
export const digitalPresenceOptions = Object.keys(digitalPresenceLabels) as DigitalPresence[];
export const potentialLevelOptions = Object.keys(potentialLevelLabels) as PotentialLevel[];
export const jobStatusOptions = Object.keys(jobStatusLabels) as SearchJobStatus[];

export function leadStatusLabel(value: LeadStatus) {
  return leadStatusLabels[value];
}

export function digitalPresenceLabel(value: DigitalPresence) {
  return digitalPresenceLabels[value];
}

export function potentialLevelLabel(value: PotentialLevel) {
  return potentialLevelLabels[value];
}

export function jobStatusLabel(value: SearchJobStatus) {
  return jobStatusLabels[value];
}

export function resultActionLabel(value: SearchResultAction) {
  return resultActionLabels[value];
}
```

- [ ] **Step 6: Verify tests**

Run:

```bash
npm run test -- src/lib/status.test.ts
npm run build
```

Expected: tests and build pass.

- [ ] **Step 7: Commit**

```bash
git add src/lib
git commit -m "feat: add backend types and status helpers"
```

## Task 3: Implement API Client

**Files:**
- Create: `src/lib/api.ts`
- Create: `src/lib/api.test.ts`

- [ ] **Step 1: Write API client tests**

Create `src/lib/api.test.ts`:

```ts
import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, api, setAccessToken } from "./api";

afterEach(() => {
  vi.restoreAllMocks();
  setAccessToken(null);
});

describe("api client", () => {
  it("injects bearer token", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      })
    );
    vi.stubGlobal("fetch", fetchMock);
    setAccessToken("abc");

    await api.get<{ ok: boolean }>("/auth/me");

    expect(fetchMock).toHaveBeenCalledWith(
      "/auth/me",
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: "Bearer abc" })
      })
    );
  });

  it("normalizes FastAPI detail errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ detail: "Invalid token" }), {
          status: 401,
          headers: { "Content-Type": "application/json" }
        })
      )
    );

    await expect(api.get("/auth/me")).rejects.toMatchObject({
      status: 401,
      message: "Invalid token"
    });
  });

  it("throws ApiError instances", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Nope", { status: 500 })));

    await expect(api.get("/x")).rejects.toBeInstanceOf(ApiError);
  });
});
```

- [ ] **Step 2: Run failing test**

Run:

```bash
npm run test -- src/lib/api.test.ts
```

Expected: fails because `src/lib/api.ts` does not exist.

- [ ] **Step 3: Implement API client**

Create `src/lib/api.ts`:

```ts
let accessToken: string | null = null;

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public payload?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function setAccessToken(token: string | null) {
  accessToken = token;
}

function buildHeaders(headers?: HeadersInit, hasBody = false): HeadersInit {
  const output: Record<string, string> = {};
  if (hasBody) output["Content-Type"] = "application/json";
  if (accessToken) output.Authorization = `Bearer ${accessToken}`;
  return { ...output, ...(headers as Record<string, string> | undefined) };
}

async function parseResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get("Content-Type") ?? "";
  const isJson = contentType.includes("application/json");
  const payload = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      typeof payload === "object" &&
      payload !== null &&
      "detail" in payload &&
      typeof payload.detail === "string"
        ? payload.detail
        : typeof payload === "string" && payload
          ? payload
          : `Request failed with status ${response.status}`;
    throw new ApiError(response.status, message, payload);
  }

  return payload as T;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const hasBody = init.body !== undefined;
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: buildHeaders(init.headers, hasBody)
  });
  return parseResponse<T>(response);
}

export const api = {
  get<T>(path: string) {
    return request<T>(path);
  },
  post<T>(path: string, body?: unknown) {
    return request<T>(path, {
      method: "POST",
      body: body === undefined ? undefined : JSON.stringify(body)
    });
  },
  patch<T>(path: string, body: unknown) {
    return request<T>(path, {
      method: "PATCH",
      body: JSON.stringify(body)
    });
  },
  async downloadCsv(path: string) {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      headers: buildHeaders()
    });
    if (!response.ok) {
      throw new ApiError(response.status, `CSV export failed with status ${response.status}`);
    }
    return response.text();
  }
};
```

- [ ] **Step 4: Verify tests**

Run:

```bash
npm run test -- src/lib/api.test.ts
npm run build
```

Expected: tests and build pass.

- [ ] **Step 5: Commit**

```bash
git add src/lib/api.ts src/lib/api.test.ts
git commit -m "feat: add API client"
```

## Task 4: Add Cyber/Tech Theme And UI Primitives

**Files:**
- Modify: `src/styles/global.css`
- Create: `src/components/Button.tsx`
- Create: `src/components/Card.tsx`
- Create: `src/components/Field.tsx`
- Create: `src/components/Badge.tsx`
- Create: `src/components/DataState.tsx`

- [ ] **Step 1: Implement global Cyber/Tech CSS**

Replace `src/styles/global.css` with:

```css
:root {
  color-scheme: dark;
  --bg: #05070d;
  --bg-elevated: #0a1020;
  --bg-sidebar: #070b14;
  --bg-muted: #0b1530;
  --border: #14213d;
  --border-strong: #1f3767;
  --blue: #1d4ed8;
  --blue-electric: #38bdf8;
  --text: #e5f0ff;
  --text-muted: #7d8daa;
  --success: #22c55e;
  --warning: #f59e0b;
  --danger: #ef4444;
  font-family:
    Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
  background:
    radial-gradient(circle at top right, rgba(56, 189, 248, 0.12), transparent 34%),
    linear-gradient(180deg, #05070d, #060914);
  color: var(--text);
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
select,
textarea {
  font: inherit;
}

.page-title {
  margin: 0;
  font-size: 28px;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.page-subtitle {
  margin: 8px 0 0;
  color: var(--text-muted);
  font-size: 14px;
}

.grid {
  display: grid;
  gap: 14px;
}

.grid-4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.grid-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table th,
.table td {
  padding: 13px 14px;
  border-bottom: 1px solid #101a32;
  text-align: left;
  font-size: 13px;
}

.table th {
  color: var(--text-muted);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

@media (max-width: 920px) {
  .grid-4,
  .grid-2,
  .form-grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 2: Create UI primitives**

Create `src/components/Button.tsx`:

```tsx
import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonVariant = "primary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({
  children,
  variant = "primary",
  style,
  ...props
}: PropsWithChildren<ButtonProps>) {
  const background =
    variant === "primary"
      ? "linear-gradient(135deg, var(--blue), var(--blue-electric))"
      : variant === "danger"
        ? "rgba(239, 68, 68, 0.14)"
        : "var(--bg-muted)";
  const color = variant === "primary" ? "#03101c" : variant === "danger" ? "#fecaca" : "var(--text)";
  return (
    <button
      {...props}
      style={{
        border: variant === "primary" ? 0 : "1px solid var(--border-strong)",
        borderRadius: 8,
        padding: "10px 14px",
        background,
        color,
        fontSize: 13,
        fontWeight: 800,
        cursor: props.disabled ? "not-allowed" : "pointer",
        opacity: props.disabled ? 0.55 : 1,
        ...style
      }}
    >
      {children}
    </button>
  );
}
```

Create `src/components/Card.tsx`:

```tsx
import type { PropsWithChildren, ReactNode } from "react";

interface CardProps {
  title?: ReactNode;
  action?: ReactNode;
}

export function Card({ title, action, children }: PropsWithChildren<CardProps>) {
  return (
    <section
      style={{
        background: "rgba(10, 16, 32, 0.92)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        overflow: "hidden"
      }}
    >
      {(title || action) && (
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "15px 16px",
            borderBottom: "1px solid var(--border)"
          }}
        >
          <div style={{ fontWeight: 800 }}>{title}</div>
          {action}
        </header>
      )}
      <div style={{ padding: 16 }}>{children}</div>
    </section>
  );
}
```

Create `src/components/Field.tsx`:

```tsx
import type { InputHTMLAttributes, PropsWithChildren, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

export function Field({ label, children }: PropsWithChildren<{ label: string }>) {
  return (
    <label style={{ display: "grid", gap: 7, color: "var(--text-muted)", fontSize: 12 }}>
      <span>{label}</span>
      {children}
    </label>
  );
}

const controlStyle = {
  width: "100%",
  border: "1px solid var(--border-strong)",
  borderRadius: 8,
  background: "#070b14",
  color: "var(--text)",
  padding: "10px 11px",
  outline: "none"
};

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} style={{ ...controlStyle, ...props.style }} />;
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} style={{ ...controlStyle, ...props.style }} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} style={{ ...controlStyle, minHeight: 110, ...props.style }} />;
}
```

Create `src/components/Badge.tsx`:

```tsx
import type { PropsWithChildren } from "react";

type BadgeTone = "blue" | "green" | "yellow" | "red" | "muted";

const tones: Record<BadgeTone, { color: string; border: string; background: string }> = {
  blue: { color: "#38bdf8", border: "rgba(56,189,248,.35)", background: "rgba(56,189,248,.12)" },
  green: { color: "#86efac", border: "rgba(34,197,94,.35)", background: "rgba(34,197,94,.12)" },
  yellow: { color: "#fbbf24", border: "rgba(245,158,11,.35)", background: "rgba(245,158,11,.12)" },
  red: { color: "#fca5a5", border: "rgba(239,68,68,.35)", background: "rgba(239,68,68,.12)" },
  muted: { color: "#b6c3d9", border: "rgba(125,141,170,.28)", background: "rgba(125,141,170,.12)" }
};

export function Badge({ tone = "muted", children }: PropsWithChildren<{ tone?: BadgeTone }>) {
  const t = tones[tone];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        borderRadius: 999,
        border: `1px solid ${t.border}`,
        background: t.background,
        color: t.color,
        padding: "4px 8px",
        fontSize: 11,
        fontWeight: 700
      }}
    >
      {children}
    </span>
  );
}
```

Create `src/components/DataState.tsx`:

```tsx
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
      {onRetry && <Button variant="ghost" onClick={onRetry}>Tentar novamente</Button>}
    </div>
  );
}
```

- [ ] **Step 3: Verify build**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 4: Commit**

```bash
git add src/styles/global.css src/components
git commit -m "feat: add Cyber Tech UI primitives"
```

## Task 5: Implement Auth Context And Login

**Files:**
- Create: `src/features/auth/AuthContext.tsx`
- Create: `src/features/auth/RequireAuth.tsx`
- Create: `src/features/auth/RequireAdmin.tsx`
- Create: `src/pages/LoginPage.tsx`
- Modify: `src/main.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create auth context**

Create `src/features/auth/AuthContext.tsx`:

```tsx
import { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import { api, ApiError, setAccessToken } from "../../lib/api";
import type { TokenResponse, User } from "../../lib/types";

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login(email: string, password: string): Promise<void>;
  logout(): void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const tokenKey = "prospect.access_token";

export function AuthProvider({ children }: PropsWithChildren) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(tokenKey));
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(token));

  useEffect(() => {
    setAccessToken(token);
    if (!token) {
      setUser(null);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    api
      .get<User>("/auth/me")
      .then(setUser)
      .catch((error) => {
        if (error instanceof ApiError && error.status === 401) {
          localStorage.removeItem(tokenKey);
          setToken(null);
          setAccessToken(null);
        }
      })
      .finally(() => setIsLoading(false));
  }, [token]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isLoading,
      async login(email, password) {
        const response = await api.post<TokenResponse>("/auth/login", { email, password });
        localStorage.setItem(tokenKey, response.access_token);
        setAccessToken(response.access_token);
        setToken(response.access_token);
        setUser(await api.get<User>("/auth/me"));
      },
      logout() {
        localStorage.removeItem(tokenKey);
        setAccessToken(null);
        setToken(null);
        setUser(null);
      }
    }),
    [isLoading, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
```

- [ ] **Step 2: Create route guards**

Create `src/features/auth/RequireAuth.tsx`:

```tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { LoadingState } from "../../components/DataState";
import { useAuth } from "./AuthContext";

export function RequireAuth() {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <LoadingState label="Validando sessao..." />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}
```

Create `src/features/auth/RequireAdmin.tsx`:

```tsx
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
```

- [ ] **Step 3: Create login page**

Create `src/pages/LoginPage.tsx`:

```tsx
import { FormEvent, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Field, TextInput } from "../components/Field";
import { ApiError } from "../lib/api";
import { useAuth } from "../features/auth/AuthContext";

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
          <div style={{ color: "var(--blue-electric)", fontSize: 12, fontWeight: 900, letterSpacing: 2 }}>
            PROSPECT
          </div>
          <h1 className="page-title">Acesse o painel</h1>
          <p className="page-subtitle">Entre para operar leads, buscas e CRM.</p>
        </div>
        <Card>
          <form onSubmit={onSubmit} className="grid">
            <Field label="Email">
              <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </Field>
            <Field label="Senha">
              <TextInput type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </Field>
            {error && <div style={{ color: "var(--danger)", fontSize: 13 }}>{error}</div>}
            <Button disabled={isSubmitting}>{isSubmitting ? "Entrando..." : "Entrar"}</Button>
          </form>
        </Card>
      </div>
    </main>
  );
}
```

- [ ] **Step 4: Wire providers and routes**

Replace `src/main.tsx`:

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { AuthProvider } from "./features/auth/AuthContext";
import "./styles/global.css";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);
```

Replace `src/App.tsx`:

```tsx
import { Navigate, Route, Routes } from "react-router-dom";
import { RequireAuth } from "./features/auth/RequireAuth";
import { LoginPage } from "./pages/LoginPage";

function Placeholder({ title }: { title: string }) {
  return <div style={{ padding: 24 }}>{title}</div>;
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireAuth />}>
        <Route path="/dashboard" element={<Placeholder title="Dashboard" />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
```

- [ ] **Step 5: Verify**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 6: Commit**

```bash
git add src
git commit -m "feat: add authentication flow"
```

## Task 6: Implement Authenticated App Shell

**Files:**
- Create: `src/components/AppShell.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create app shell**

Create `src/components/AppShell.tsx`:

```tsx
import { BarChart3, BriefcaseBusiness, LogOut, Radar, Search, Settings, Users } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import { Button } from "./Button";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { to: "/leads", label: "Leads", icon: BriefcaseBusiness },
  { to: "/search", label: "Buscar Leads", icon: Search },
  { to: "/jobs", label: "Jobs", icon: Radar },
  { to: "/users", label: "Usuarios", icon: Users, admin: true },
  { to: "/settings", label: "Configuracoes", icon: Settings }
];

export function AppShell() {
  const { user, logout } = useAuth();

  return (
    <div style={{ display: "grid", gridTemplateColumns: "248px 1fr", minHeight: "100vh" }}>
      <aside
        style={{
          background: "linear-gradient(180deg, var(--bg-sidebar), #05070d)",
          borderRight: "1px solid var(--border)",
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 22
        }}
      >
        <div style={{ padding: "8px 8px 18px", borderBottom: "1px solid #101a32" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 9,
                background: "linear-gradient(135deg, var(--blue), var(--blue-electric))",
                boxShadow: "0 0 26px rgba(56,189,248,.32)"
              }}
            />
            <div>
              <div style={{ fontWeight: 900 }}>Prospect</div>
              <div style={{ color: "var(--text-muted)", fontSize: 10, letterSpacing: 1.6 }}>LEAD ENGINE</div>
            </div>
          </div>
        </div>

        <nav style={{ display: "grid", gap: 7 }}>
          {navItems
            .filter((item) => !item.admin || user?.role === "admin")
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={({ isActive }) => ({
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "11px 12px",
                  borderRadius: 8,
                  color: isActive ? "var(--text)" : "var(--text-muted)",
                  background: isActive ? "rgba(29,78,216,.24)" : "transparent",
                  border: isActive ? "1px solid rgba(56,189,248,.34)" : "1px solid transparent",
                  fontSize: 13,
                  fontWeight: isActive ? 800 : 600
                })}
              >
                <item.icon size={16} />
                {item.label}
              </NavLink>
            ))}
        </nav>

        <div style={{ marginTop: "auto", border: "1px solid var(--border)", borderRadius: 10, padding: 12 }}>
          <div style={{ fontSize: 12, fontWeight: 800 }}>{user?.name}</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>{user?.email}</div>
          <div style={{ fontSize: 11, color: "var(--blue-electric)", marginTop: 6 }}>{user?.role}</div>
          <Button variant="ghost" style={{ marginTop: 12, width: "100%" }} onClick={logout}>
            <LogOut size={14} /> Sair
          </Button>
        </div>
      </aside>

      <main style={{ padding: 28, minWidth: 0 }}>
        <Outlet />
      </main>
    </div>
  );
}
```

- [ ] **Step 2: Wire shell routes**

Replace `src/App.tsx`:

```tsx
import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { RequireAdmin } from "./features/auth/RequireAdmin";
import { RequireAuth } from "./features/auth/RequireAuth";
import { LoginPage } from "./pages/LoginPage";

function Placeholder({ title }: { title: string }) {
  return (
    <div>
      <h1 className="page-title">{title}</h1>
      <p className="page-subtitle">Tela em construcao.</p>
    </div>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireAuth />}>
        <Route element={<AppShell />}>
          <Route path="/dashboard" element={<Placeholder title="Dashboard" />} />
          <Route path="/leads" element={<Placeholder title="Leads" />} />
          <Route path="/leads/:leadId" element={<Placeholder title="Detalhe do Lead" />} />
          <Route path="/search" element={<Placeholder title="Buscar Leads" />} />
          <Route path="/jobs" element={<Placeholder title="Jobs" />} />
          <Route path="/jobs/:jobId" element={<Placeholder title="Detalhe do Job" />} />
          <Route element={<RequireAdmin />}>
            <Route path="/users" element={<Placeholder title="Usuarios" />} />
          </Route>
          <Route path="/settings" element={<Placeholder title="Configuracoes" />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
```

- [ ] **Step 3: Verify**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 4: Commit**

```bash
git add src
git commit -m "feat: add authenticated app shell"
```

## Task 7: Implement Dashboard

**Files:**
- Create: `src/pages/DashboardPage.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create dashboard page**

Create `src/pages/DashboardPage.tsx`:

```tsx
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
      <div style={{ fontSize: 30, fontWeight: 900, marginTop: 10, color: tone ?? "var(--text)" }}>{value}</div>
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

  const m = metrics.data!;
  const b = breakdown.data!;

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
        <Link to="/search"><Button>Nova busca</Button></Link>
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
```

- [ ] **Step 2: Wire dashboard route**

Modify `src/App.tsx`: import `DashboardPage` and replace the dashboard placeholder route.

```tsx
import { DashboardPage } from "./pages/DashboardPage";
```

Use:

```tsx
<Route path="/dashboard" element={<DashboardPage />} />
```

- [ ] **Step 3: Verify**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 4: Commit**

```bash
git add src
git commit -m "feat: add dashboard page"
```

## Task 8: Implement Leads List And Manual Creation

**Files:**
- Create: `src/pages/LeadsPage.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create leads page**

Create `src/pages/LeadsPage.tsx` with:

```tsx
import { FormEvent, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ErrorState, LoadingState } from "../components/DataState";
import { Field, SelectInput, TextInput } from "../components/Field";
import { api } from "../lib/api";
import { formatNullable } from "../lib/format";
import { digitalPresenceLabel, leadStatusLabel, leadStatusOptions, potentialLevelLabel } from "../lib/status";
import type { Lead, LeadListResponse, LeadStatus } from "../lib/types";

interface LeadCreatePayload {
  name: string;
  phone?: string;
  city?: string;
  state?: string;
  segment?: string;
  category?: string;
  address?: string;
  website_url?: string;
  google_maps_url?: string;
}

function compactPayload(form: LeadCreatePayload) {
  return Object.fromEntries(Object.entries(form).filter(([, value]) => value !== undefined && value !== ""));
}

export function LeadsPage() {
  const queryClient = useQueryClient();
  const [city, setCity] = useState("");
  const [segment, setSegment] = useState("");
  const [status, setStatus] = useState("");
  const [withPhone, setWithPhone] = useState("");
  const [form, setForm] = useState<LeadCreatePayload>({ name: "" });
  const [formError, setFormError] = useState<string | null>(null);

  const queryString = useMemo(() => {
    const params = new URLSearchParams({ offset: "0", limit: "50" });
    if (city) params.set("city", city);
    if (segment) params.set("segment", segment);
    if (status) params.set("status", status);
    if (withPhone) params.set("with_phone", withPhone);
    return params.toString();
  }, [city, segment, status, withPhone]);

  const leads = useQuery({
    queryKey: ["leads", queryString],
    queryFn: () => api.get<LeadListResponse>(`/leads?${queryString}`)
  });

  const createLead = useMutation({
    mutationFn: (payload: LeadCreatePayload) => api.post<Lead>("/leads", compactPayload(payload)),
    onSuccess: () => {
      setForm({ name: "" });
      setFormError(null);
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    }
  });

  async function onCreate(event: FormEvent) {
    event.preventDefault();
    if (!form.name || (!form.phone && !form.website_url && !form.google_maps_url)) {
      setFormError("Informe nome e pelo menos telefone, site ou Google Maps.");
      return;
    }
    await createLead.mutateAsync(form);
  }

  async function exportCsv() {
    const csv = await api.downloadCsv("/leads/export.csv");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "leads.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid">
      <header style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
        <div>
          <h1 className="page-title">Leads</h1>
          <p className="page-subtitle">Filtre, cadastre e opere leads do CRM.</p>
        </div>
        <Button variant="ghost" onClick={exportCsv}>Exportar CSV</Button>
      </header>

      <Card title="Filtros">
        <div className="form-grid">
          <Field label="Cidade"><TextInput value={city} onChange={(e) => setCity(e.target.value)} /></Field>
          <Field label="Segmento"><TextInput value={segment} onChange={(e) => setSegment(e.target.value)} /></Field>
          <Field label="Status">
            <SelectInput value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">Todos</option>
              {leadStatusOptions.map((item) => <option key={item} value={item}>{leadStatusLabel(item)}</option>)}
            </SelectInput>
          </Field>
          <Field label="Telefone">
            <SelectInput value={withPhone} onChange={(e) => setWithPhone(e.target.value)}>
              <option value="">Todos</option>
              <option value="true">Com telefone</option>
              <option value="false">Sem telefone</option>
            </SelectInput>
          </Field>
        </div>
      </Card>

      <Card title="Novo lead manual">
        <form onSubmit={onCreate} className="form-grid">
          <Field label="Nome"><TextInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></Field>
          <Field label="Telefone"><TextInput value={form.phone ?? ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
          <Field label="Cidade"><TextInput value={form.city ?? ""} onChange={(e) => setForm({ ...form, city: e.target.value })} /></Field>
          <Field label="UF"><TextInput maxLength={2} value={form.state ?? ""} onChange={(e) => setForm({ ...form, state: e.target.value.toUpperCase() })} /></Field>
          <Field label="Segmento"><TextInput value={form.segment ?? ""} onChange={(e) => setForm({ ...form, segment: e.target.value })} /></Field>
          <Field label="Site"><TextInput value={form.website_url ?? ""} onChange={(e) => setForm({ ...form, website_url: e.target.value })} /></Field>
          <Field label="Google Maps"><TextInput value={form.google_maps_url ?? ""} onChange={(e) => setForm({ ...form, google_maps_url: e.target.value })} /></Field>
          <div style={{ alignSelf: "end" }}><Button disabled={createLead.isPending}>Criar lead</Button></div>
          {formError && <div style={{ color: "var(--danger)" }}>{formError}</div>}
        </form>
      </Card>

      <Card title={`Leads encontrados${leads.data ? `: ${leads.data.total}` : ""}`}>
        {leads.isLoading && <LoadingState />}
        {leads.isError && <ErrorState message={leads.error.message} onRetry={() => leads.refetch()} />}
        {leads.data && (
          <table className="table">
            <thead>
              <tr>
                <th>Nome</th><th>Cidade</th><th>Segmento</th><th>Telefone</th><th>Presenca</th><th>Score</th><th>Status</th><th></th>
              </tr>
            </thead>
            <tbody>
              {leads.data.items.map((lead) => (
                <tr key={lead.id}>
                  <td>{lead.name}<div style={{ color: "var(--text-muted)", fontSize: 12 }}>{potentialLevelLabel(lead.potential_level)}</div></td>
                  <td>{formatNullable(lead.city)}</td>
                  <td>{formatNullable(lead.segment)}</td>
                  <td>{formatNullable(lead.phone)} {lead.whatsapp_probable && <Badge tone="green">WhatsApp</Badge>}</td>
                  <td>{digitalPresenceLabel(lead.digital_presence)}</td>
                  <td style={{ color: "var(--blue-electric)", fontWeight: 900 }}>{lead.potential_score}</td>
                  <td><Badge tone={lead.current_status === "interessado" ? "blue" : "muted"}>{leadStatusLabel(lead.current_status)}</Badge></td>
                  <td><Link to={`/leads/${lead.id}`}>Abrir</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
```

- [ ] **Step 2: Wire leads route**

Modify `src/App.tsx`: import `LeadsPage` and replace `/leads` route.

```tsx
import { LeadsPage } from "./pages/LeadsPage";
```

Use:

```tsx
<Route path="/leads" element={<LeadsPage />} />
```

- [ ] **Step 3: Verify**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 4: Commit**

```bash
git add src
git commit -m "feat: add leads list and creation"
```

## Task 9: Implement Lead Detail CRM

**Files:**
- Create: `src/pages/LeadDetailPage.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create lead detail page**

Create `src/pages/LeadDetailPage.tsx`:

```tsx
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

  const item = lead.data!;

  function onNote(event: FormEvent) {
    event.preventDefault();
    if (!note.trim()) return;
    addEvent.mutate({ event_type: "note", note });
  }

  return (
    <div className="grid">
      <header>
        <Link to="/leads" style={{ color: "var(--text-muted)", fontSize: 13 }}>Voltar para leads</Link>
        <h1 className="page-title" style={{ marginTop: 10 }}>{item.name}</h1>
        <p className="page-subtitle">{formatNullable(item.city)} {item.state ? `- ${item.state}` : ""}</p>
      </header>

      <section className="grid grid-2">
        <Card title="Resumo CRM">
          <div className="grid">
            <div>
              <div style={{ color: "var(--text-muted)", fontSize: 12 }}>Score</div>
              <div style={{ color: "var(--blue-electric)", fontSize: 34, fontWeight: 900 }}>{item.potential_score}</div>
              <Badge tone="blue">{potentialLevelLabel(item.potential_level)}</Badge>
            </div>
            <Field label="Status">
              <SelectInput
                value={item.current_status}
                onChange={(e) => updateLead.mutate({ current_status: e.target.value as LeadStatus })}
              >
                {leadStatusOptions.map((status) => <option key={status} value={status}>{leadStatusLabel(status)}</option>)}
              </SelectInput>
            </Field>
            <div><strong>Presenca digital:</strong> {digitalPresenceLabel(item.digital_presence)}</div>
            <div><strong>Telefone:</strong> {formatNullable(item.phone)} {item.whatsapp_probable && <Badge tone="green">WhatsApp provavel</Badge>}</div>
            <div><strong>Segmento:</strong> {formatNullable(item.segment)}</div>
            <div><strong>Categoria:</strong> {formatNullable(item.category)}</div>
          </div>
        </Card>

        <Card title="Dados editaveis">
          <div className="grid">
            <Field label="Nome"><TextInput defaultValue={item.name} onBlur={(e) => updateLead.mutate({ name: e.target.value })} /></Field>
            <Field label="Telefone"><TextInput defaultValue={item.phone ?? ""} onBlur={(e) => updateLead.mutate({ phone: e.target.value })} /></Field>
            <Field label="Site"><TextInput defaultValue={item.website_url ?? ""} onBlur={(e) => updateLead.mutate({ website_url: e.target.value })} /></Field>
            <Field label="Google Maps"><TextInput defaultValue={item.google_maps_url ?? ""} onBlur={(e) => updateLead.mutate({ google_maps_url: e.target.value })} /></Field>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {item.website_url && <a href={item.website_url} target="_blank" rel="noreferrer"><Button variant="ghost">Abrir site</Button></a>}
              {item.google_maps_url && <a href={item.google_maps_url} target="_blank" rel="noreferrer"><Button variant="ghost">Abrir Maps</Button></a>}
              {item.whatsapp_probable && item.normalized_phone && <a href={`https://wa.me/55${item.normalized_phone.replace(/^55/, "")}`} target="_blank" rel="noreferrer"><Button>WhatsApp</Button></a>}
            </div>
          </div>
        </Card>
      </section>

      <section className="grid grid-2">
        <Card title="Adicionar nota">
          <form onSubmit={onNote} className="grid">
            <TextArea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ex: Ligar amanha pela manha" />
            <div style={{ display: "flex", gap: 10 }}>
              <Button disabled={addEvent.isPending}>Salvar nota</Button>
              <Button type="button" variant="ghost" onClick={() => addEvent.mutate({ event_type: "contact_attempt", note: "Tentativa de contato registrada." })}>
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
                    <span style={{ color: "var(--text-muted)", fontSize: 12 }}>{formatDateTime(event.created_at)}</span>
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
```

- [ ] **Step 2: Wire route**

Modify `src/App.tsx`: import `LeadDetailPage` and replace `/leads/:leadId` route.

```tsx
import { LeadDetailPage } from "./pages/LeadDetailPage";
```

Use:

```tsx
<Route path="/leads/:leadId" element={<LeadDetailPage />} />
```

- [ ] **Step 3: Verify**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 4: Commit**

```bash
git add src
git commit -m "feat: add lead CRM detail"
```

## Task 10: Implement Search Jobs Creation

**Files:**
- Create: `src/pages/SearchPage.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create search page**

Create `src/pages/SearchPage.tsx`:

```tsx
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
          <Field label="Cidade"><TextInput value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required /></Field>
          <Field label="UF"><TextInput maxLength={2} value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value.toUpperCase() })} required /></Field>
          <Field label="Segmento"><TextInput value={form.segment} onChange={(e) => setForm({ ...form, segment: e.target.value })} required /></Field>
          <Field label="Limite">
            <TextInput type="number" min={1} max={20} value={form.max_results} onChange={(e) => setForm({ ...form, max_results: Number(e.target.value) })} />
          </Field>
          <label><input type="checkbox" checked={form.prioritize_without_site} onChange={(e) => setForm({ ...form, prioritize_without_site: e.target.checked })} /> Priorizar sem site</label>
          <label><input type="checkbox" checked={form.prioritize_with_phone} onChange={(e) => setForm({ ...form, prioritize_with_phone: e.target.checked })} /> Priorizar com telefone</label>
          <label><input type="checkbox" checked={form.include_bad_websites} onChange={(e) => setForm({ ...form, include_bad_websites: e.target.checked })} /> Incluir sites ruins</label>
          <div><Button disabled={createJob.isPending}>Iniciar busca</Button></div>
        </form>
      </Card>

      {job.data && (
        <Card title="Job criado" action={<Link to={`/jobs/${job.data.id}`}>Abrir detalhe</Link>}>
          <div className="grid">
            <div><strong>Status:</strong> {jobStatusLabel(job.data.status)}</div>
            <div><strong>Progresso:</strong> {formatPercent(job.data.progress)}</div>
            <div style={{ height: 9, background: "#07101f", border: "1px solid var(--border)", borderRadius: 999, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${job.data.progress}%`, background: "linear-gradient(90deg, var(--blue), var(--blue-electric))" }} />
            </div>
            <div><strong>Encontrados:</strong> {job.data.found_count}</div>
            <div><strong>Salvos:</strong> {job.data.saved_count}</div>
            {job.data.error_message && <div style={{ color: "var(--danger)" }}>{job.data.error_message}</div>}
          </div>
        </Card>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Wire route**

Modify `src/App.tsx`: import `SearchPage` and replace `/search` route.

```tsx
import { SearchPage } from "./pages/SearchPage";
```

Use:

```tsx
<Route path="/search" element={<SearchPage />} />
```

- [ ] **Step 3: Verify**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 4: Commit**

```bash
git add src
git commit -m "feat: add search job creation"
```

## Task 11: Implement Jobs List And Detail

**Files:**
- Create: `src/pages/JobsPage.tsx`
- Create: `src/pages/JobDetailPage.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create jobs list**

Create `src/pages/JobsPage.tsx`:

```tsx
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
            <thead><tr><th>Busca</th><th>Status</th><th>Progresso</th><th>Encontrados</th><th>Salvos</th><th>Criado</th><th></th></tr></thead>
            <tbody>
              {jobs.data.items.map((job) => (
                <tr key={job.id}>
                  <td>{job.segment} em {job.city}/{job.state}</td>
                  <td><Badge tone={job.status === "failed" ? "red" : job.status === "completed" ? "green" : "blue"}>{jobStatusLabel(job.status)}</Badge></td>
                  <td>{formatPercent(job.progress)}</td>
                  <td>{job.found_count}</td>
                  <td>{job.saved_count}</td>
                  <td>{formatDateTime(job.created_at)}</td>
                  <td><Link to={`/jobs/${job.id}`}>Abrir</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
```

- [ ] **Step 2: Create job detail**

Create `src/pages/JobDetailPage.tsx`:

```tsx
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
  const item = job.data!;

  return (
    <div className="grid">
      <header>
        <Link to="/jobs" style={{ color: "var(--text-muted)", fontSize: 13 }}>Voltar para jobs</Link>
        <h1 className="page-title" style={{ marginTop: 10 }}>{item.segment} em {item.city}/{item.state}</h1>
        <p className="page-subtitle">Criado em {formatDateTime(item.created_at)}</p>
      </header>
      <Card title="Resumo" action={(item.status === "pending" || item.status === "running") && <Button variant="danger" onClick={() => cancel.mutate()}>Cancelar</Button>}>
        <div className="grid">
          <Badge tone={item.status === "failed" ? "red" : item.status === "completed" ? "green" : "blue"}>{jobStatusLabel(item.status)}</Badge>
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
            <thead><tr><th>Acao</th><th>Lead</th><th>Erro</th><th>Raw data</th></tr></thead>
            <tbody>
              {results.data.map((result) => (
                <tr key={result.id}>
                  <td>{resultActionLabel(result.action)}</td>
                  <td>{result.lead ? <Link to={`/leads/${result.lead.id}`}>{result.lead.name}</Link> : "—"}</td>
                  <td style={{ color: "var(--danger)" }}>{result.error_message ?? "—"}</td>
                  <td><code>{result.raw_data ? JSON.stringify(result.raw_data).slice(0, 90) : "—"}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
```

- [ ] **Step 3: Wire routes**

Modify `src/App.tsx`: import both pages and replace `/jobs` and `/jobs/:jobId`.

```tsx
import { JobDetailPage } from "./pages/JobDetailPage";
import { JobsPage } from "./pages/JobsPage";
```

Use:

```tsx
<Route path="/jobs" element={<JobsPage />} />
<Route path="/jobs/:jobId" element={<JobDetailPage />} />
```

- [ ] **Step 4: Verify**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 5: Commit**

```bash
git add src
git commit -m "feat: add jobs pages"
```

## Task 12: Implement Users And Settings

**Files:**
- Create: `src/pages/UsersPage.tsx`
- Create: `src/pages/SettingsPage.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: Create users page**

Create `src/pages/UsersPage.tsx`:

```tsx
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
      <header><h1 className="page-title">Usuarios</h1><p className="page-subtitle">Gerencie acessos internos.</p></header>
      <Card title="Criar usuario">
        <form onSubmit={onSubmit} className="form-grid">
          <Field label="Nome"><TextInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></Field>
          <Field label="Email"><TextInput type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></Field>
          <Field label="Senha"><TextInput type="password" minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></Field>
          <Field label="Role">
            <SelectInput value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </SelectInput>
          </Field>
          <div><Button disabled={createUser.isPending}>Criar</Button></div>
        </form>
      </Card>
      <Card title="Usuarios cadastrados">
        {users.isLoading && <LoadingState />}
        {users.isError && <ErrorState message={users.error.message} onRetry={() => users.refetch()} />}
        {users.data && (
          <table className="table">
            <thead><tr><th>Nome</th><th>Email</th><th>Role</th><th>Ativo</th></tr></thead>
            <tbody>
              {users.data.map((user) => (
                <tr key={user.id}><td>{user.name}</td><td>{user.email}</td><td>{user.role}</td><td>{user.is_active ? "Sim" : "Nao"}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
```

- [ ] **Step 2: Create settings page**

Create `src/pages/SettingsPage.tsx`:

```tsx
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
      <header><h1 className="page-title">Configuracoes</h1><p className="page-subtitle">Settings livres do backend.</p></header>
      <Card title="JSON">
        {settings.isLoading && <LoadingState />}
        {settings.isError && <ErrorState message={settings.error.message} onRetry={() => settings.refetch()} />}
        {!settings.isLoading && (
          <form onSubmit={onSubmit} className="grid">
            <TextArea value={text} onChange={(e) => setText(e.target.value)} readOnly={user?.role !== "admin"} style={{ fontFamily: "ui-monospace, monospace", minHeight: 360 }} />
            {error && <div style={{ color: "var(--danger)" }}>{error}</div>}
            {user?.role === "admin" ? <Button disabled={save.isPending}>Salvar</Button> : <p style={{ color: "var(--text-muted)" }}>Seu usuario pode visualizar, mas nao editar settings.</p>}
          </form>
        )}
      </Card>
    </div>
  );
}
```

- [ ] **Step 3: Wire routes**

Modify `src/App.tsx`: import `UsersPage` and `SettingsPage`, then replace placeholders.

```tsx
import { SettingsPage } from "./pages/SettingsPage";
import { UsersPage } from "./pages/UsersPage";
```

Use:

```tsx
<Route path="/users" element={<UsersPage />} />
<Route path="/settings" element={<SettingsPage />} />
```

- [ ] **Step 4: Verify**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 5: Commit**

```bash
git add src
git commit -m "feat: add users and settings pages"
```

## Task 13: Add Smoke Tests For Critical UI Flows

**Files:**
- Create: `src/pages/LoginPage.test.tsx`
- Create: `src/components/AppShell.test.tsx`

- [ ] **Step 1: Add login test**

Create `src/pages/LoginPage.test.tsx`:

```tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AuthProvider } from "../features/auth/AuthContext";
import { LoginPage } from "./LoginPage";

describe("LoginPage", () => {
  it("renders login form", () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter>
          <AuthProvider>
            <LoginPage />
          </AuthProvider>
        </MemoryRouter>
      </QueryClientProvider>
    );

    expect(screen.getByRole("heading", { name: /acesse o painel/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/senha/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Add shell admin navigation test**

Create `src/components/AppShell.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import type { User } from "../lib/types";
import { AppShell } from "./AppShell";

vi.mock("../features/auth/AuthContext", () => ({
  useAuth: () => ({
    user: { id: 1, email: "admin@example.com", name: "Admin", role: "admin", is_active: true } satisfies User,
    logout: vi.fn()
  })
}));

describe("AppShell", () => {
  it("shows admin navigation for admin users", () => {
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<div>Dashboard content</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Usuarios")).toBeInTheDocument();
    expect(screen.getByText("Dashboard content")).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Run tests**

Run:

```bash
npm run test
npm run build
```

Expected: all tests and build pass.

- [ ] **Step 4: Commit**

```bash
git add src
git commit -m "test: add frontend smoke tests"
```

## Task 14: Final Verification And Dev Server

**Files:**
- No required file edits.

- [ ] **Step 1: Run full verification**

Run:

```bash
npm run test
npm run build
```

Expected: tests pass and production build succeeds.

- [ ] **Step 2: Start frontend dev server**

Run:

```bash
npm run dev
```

Expected: Vite starts on `http://localhost:5173`.

- [ ] **Step 3: Manual smoke check**

With backend running on `http://localhost:8000`:

- Open `http://localhost:5173`.
- Confirm unauthenticated users redirect to `/login`.
- Log in with an existing backend user.
- Confirm dashboard loads metrics.
- Open Leads and confirm list/filter page renders.
- Create a manual lead with name and phone.
- Open lead detail and add a note.
- Create a search job.
- Open job detail and confirm polling/progress display.
- Open Users as admin.
- Open Settings and validate JSON save behavior as admin.

- [ ] **Step 4: Commit any fixes**

If manual smoke testing required fixes:

```bash
git add src
git commit -m "fix: address frontend smoke issues"
```

If no fixes were required, do not create an empty commit.

## Self-Review

Spec coverage:

- Complete internal app scope: covered by Tasks 1-14.
- Cyber/Tech visual system: covered by Task 4 and AppShell in Task 6.
- Sidebar navigation: covered by Task 6.
- Authentication and guards: covered by Task 5.
- Dashboard: covered by Task 7.
- Leads and CRM detail: covered by Tasks 8 and 9.
- Search job creation and polling: covered by Tasks 10 and 11.
- Users admin area: covered by Task 12.
- Settings JSON editor: covered by Task 12.
- Loading, empty, and error states: covered through DataState and page usage.
- Tests: covered by Tasks 2, 3, 13, and final verification.

Known implementation notes:

- The Vite proxy assumes the backend runs on `http://localhost:8000`.
- The backend currently has no global `/api` prefix, so frontend routes proxy each backend prefix individually.
- The plan uses ASCII labels to match repository editing constraints. UI copy can be accented later if the project standard allows it.
