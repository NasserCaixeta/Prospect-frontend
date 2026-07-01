# Prospect Frontend Design

## Context

The frontend will be a complete internal web application for the Prospect backend. The backend is a FastAPI service with JWT authentication and endpoints for dashboard metrics, leads, CRM events, Google Maps search jobs, users, and settings.

The previous `LandingPage_1.jsx` visual reference is discarded. The approved direction is a new Cyber/Tech interface based on black and dark blue.

## Approved Direction

- Scope: complete internal system from the first version.
- Navigation: fixed left sidebar.
- Visual style: Cyber/Tech.
- Base colors: black, dark navy, electric blue highlights.
- First authenticated screen: dashboard.
- Public marketing landing page: out of scope.

## Visual System

The app should feel like a modern command center for prospecting and CRM work. It should be dark, technical, sharp, and data-focused, with controlled use of electric blue for action and emphasis.

Recommended palette:

- Main background: `#05070D`
- Sidebar: `#070B14`
- Card surface: `#0A1020`
- Subtle border: `#14213D`
- Primary blue: `#1D4ED8`
- Electric blue: `#38BDF8`
- Main text: `#E5F0FF`
- Secondary text: `#7D8DAA`
- Success: `#22C55E`
- Warning: `#F59E0B`
- Error: `#EF4444`

UI characteristics:

- Dense operational tables and panels.
- Small radius cards, around 8 to 12px.
- Low-contrast dark surfaces with blue borders.
- Electric blue for primary buttons, active sidebar item, progress, and high-value metrics.
- Badges for statuses, potential level, digital presence, and job states.
- No decorative landing-page sections.

## App Routes

- `/login`: public login page.
- `/dashboard`: authenticated dashboard.
- `/leads`: lead list, filters, creation, and CSV export.
- `/leads/:id`: lead CRM detail.
- `/search`: create Google Maps search jobs.
- `/jobs`: search job history.
- `/jobs/:id`: search job detail and results.
- `/users`: admin-only user management.
- `/settings`: settings view and admin JSON editor.

## Layout

Authenticated pages use a fixed left sidebar.

Sidebar contents:

- Prospect brand area.
- Dashboard.
- Leads.
- Buscar Leads.
- Jobs.
- Usuarios.
- Configuracoes.
- Footer with current user, role, and logout.

Main area:

- Compact page header.
- Page title and optional subtitle.
- Primary page action on the right.
- Content in cards, tables, detail panels, and forms.

Responsive behavior:

- Desktop is the primary target.
- On narrow screens, sidebar can collapse into an icon/menu drawer pattern.

## Authentication

The frontend must:

- Call `POST /auth/login` with email and password.
- Store the returned Bearer token.
- Call `GET /auth/me` to load the current user.
- Send `Authorization: Bearer <token>` on authenticated requests.
- Protect private routes.
- Redirect unauthenticated users to `/login`.
- Logout automatically on `401`.
- Show a no-permission state on `403`.
- Hide or disable admin-only navigation for non-admin users.

## Dashboard

The dashboard consumes:

- `GET /dashboard/metrics`
- `GET /dashboard/breakdown`

It should show metric cards for:

- Total leads.
- Leads without site.
- Bad-site leads.
- Leads with phone.
- Contacted leads.
- Interested leads.
- Closed leads.

It should also show compact breakdown sections for:

- City.
- Segment.
- Status.

Useful actions:

- Start new search.
- Open leads filtered by high-priority status or digital presence.

## Leads And CRM

Lead list consumes `GET /leads`.

Supported filters:

- City.
- Segment.
- Status.
- With phone.
- Pagination with `offset` and `limit`.

Lead list columns:

- Name.
- City/state.
- Segment/category.
- Phone.
- Digital presence.
- Potential score.
- Potential level.
- Current status.
- Quick action to open detail.

Lead creation uses `POST /leads`. The form must require:

- `name`
- At least one of `phone`, `website_url`, or `google_maps_url`

Lead detail consumes:

- `GET /leads/{lead_id}`
- `PATCH /leads/{lead_id}`
- `GET /leads/{lead_id}/events`
- `POST /leads/{lead_id}/events`

Lead detail should include:

- Business identity and contact data.
- Website and Google Maps links.
- WhatsApp action when `whatsapp_probable` is true.
- Potential score and level.
- Editable status.
- Event timeline.
- Add note form.
- Contact-attempt action.

CSV export uses `GET /leads/export.csv`.

## Search Jobs

The search creation screen uses `POST /search-jobs`.

Fields:

- City.
- State, exactly 2 characters.
- Segment.
- Max results, from 1 to 20.
- Prioritize without site.
- Prioritize with phone.
- Include bad websites.

After creation, the UI should show the created job and poll while its status is `pending` or `running`.

Job list consumes `GET /search-jobs`.

Job detail consumes:

- `GET /search-jobs/{job_id}`
- `GET /search-jobs/{job_id}/results`
- `POST /search-jobs/{job_id}/cancel`

Job detail should show:

- Status.
- Progress.
- Found count.
- Saved count.
- Error message when present.
- Cancel action when applicable.
- Result list with action, error, raw data preview, and linked lead when available.

## Users

The users area is admin-only.

It consumes:

- `GET /users`
- `POST /users`

Create-user fields:

- Name.
- Email.
- Password.
- Role: `admin` or `user`.

The UI should not expose hashed passwords or inactive-user management because the backend does not currently expose those flows.

## Settings

Settings consumes:

- `GET /settings`
- `PATCH /settings`

The backend accepts free-form JSON, so the first frontend version should use a simple JSON editor:

- Read settings as formatted JSON.
- Validate JSON before save.
- Save is admin-only.
- Non-admin users may view settings but cannot patch them.

## API Client

The API client should centralize:

- Base URL from environment.
- Bearer token injection.
- JSON request and response handling.
- CSV download handling.
- `401` handling.
- `403` handling.
- Common error message extraction from FastAPI responses.

There is no backend API prefix. Endpoints are mounted directly, such as `/auth/login`, `/leads`, and `/search-jobs`.

The backend does not currently configure CORS, so local development must use either a frontend dev-server proxy or a backend CORS update.

## Backend Enums

The UI must use the backend string values exactly.

User roles:

- `admin`
- `user`

Lead statuses:

- `novo`
- `a_contatar`
- `contatado`
- `nao_respondeu`
- `interessado`
- `proposta_enviada`
- `fechado`
- `perdido`
- `nao_contatar`

Digital presence:

- `sem_site`
- `site_ruim`
- `site_ok`
- `site_desconhecido`

Potential level:

- `baixo`
- `medio`
- `alto`

Search job status:

- `pending`
- `running`
- `completed`
- `failed`
- `canceled`
- `requires_manual_review`

Search result action:

- `created`
- `updated`
- `duplicate`
- `skipped`
- `failed`

Lead event type:

- `note`
- `status_change`
- `contact_attempt`
- `manual_update`

## Loading, Empty, And Error States

Every data page should include:

- Loading state.
- Empty state.
- Error state.
- Retry action when useful.

Specific states:

- `401`: clear session and redirect to login.
- `403`: show access denied.
- Job failed: show backend error message.
- CSV export error: show inline notification.
- Invalid JSON in settings: prevent submit and show validation error.

## Testing Strategy

Frontend testing should focus on:

- Auth flow.
- Protected route behavior.
- API client error handling.
- Lead filters and CRUD flows.
- Job polling behavior.
- Admin-only visibility.
- Settings JSON validation.

Initial implementation can use focused component and integration tests around these flows.

## Out Of Scope For First Version

- Public landing page.
- User activation/deactivation.
- Password reset.
- Real-time websocket updates.
- Complex visual charts beyond simple breakdown displays.
- Custom schema-driven settings UI.
