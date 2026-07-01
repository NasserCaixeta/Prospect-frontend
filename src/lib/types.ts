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
