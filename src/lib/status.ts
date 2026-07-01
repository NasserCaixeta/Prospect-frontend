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
