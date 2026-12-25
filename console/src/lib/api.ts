/**
 * كل نداءات الشبكة في مكان واحد.
 *
 * ليه ملف لوحده: الواجهة كلها بتتكلم مع نفس الـfunctions، ولو كل مكوّن عمل
 * fetch بنفسه، أي تغيير في شكل الخطأ هيتكرر في عشرة أماكن.
 *
 * كل الدوال بترمي `ApiError` فيه `code` (ثابت) و`message` (عربي للعرض).
 */

/** خطأ من الـAPI. الكود الثابت هو اللي الكود بيتفرّع عليه، والرسالة للعرض. */
export class ApiError extends Error {
  code: string;
  status: number;
  /** الرد الكامل — فيه أحيانًا handoff (كارت تواصل) مع رسالة الخطأ */
  payload: any;
  constructor(code: string, message: string, status: number, payload?: any) {
    super(message);
    this.code = code;
    this.status = status;
    this.payload = payload;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, {
      // الكوكي لازم تتبعت مع كل طلب — الجلسة HttpOnly مش بتتقرأ من JS
      credentials: 'same-origin',
      headers: init?.body ? { 'content-type': 'application/json' } : undefined,
      ...init,
    });
  } catch {
    throw new ApiError('network', 'مش قادر أوصل للسيرفر. اتأكد من النت وجرّب تاني.', 0);
  }

  let payload: any = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || payload?.ok === false) {
    throw new ApiError(
      payload?.error || 'unknown',
      payload?.message || 'حصل خطأ غير متوقع.',
      response.status,
      payload
    );
  }
  return payload as T;
}

/* ------------------------------ الأنواع ------------------------------ */

export type PublicConfig = {
  agentName: string;
  welcomeMessage: string;
  demoNotice: string;
  dailyLimit: number;
  remaining: number;
  providerConfigured: boolean;
  demoMode: boolean;
  contact: { email: string; phone: string };
};

export type ChatReply = {
  conversationId: string;
  reply: string;
  blocked?: boolean;
  stage?: 'chatting' | 'contact_requested';
  handoff?: Handoff | null;
  remaining: number;
  limit: number;
};

export type Handoff = {
  email: string;
  whatsappUrl: string;
  summary: string;
  /** اللينك المحفوظ — الزائر بيرجع بيه لمحادثته من غير إيميل ولا تسجيل */
  resumeUrl?: string | null;
};

/** محادثة مسترجعة من لينك محفوظ */
export type ResumedConversation = {
  conversationId: string;
  createdAt: string;
  messages: { role: 'user' | 'assistant'; text: string; at: string }[];
};

export type Lead = {
  id: number;
  conversation_id: string;
  status: 'draft' | 'submitted' | 'contacted' | 'won' | 'lost';
  requested_at: string | null;
  name: string | null;
  contact: string | null;
  contact_kind: string | null;
  company: string | null;
  service: string | null;
  problem: string | null;
  timeline: string | null;
  budget_band: string | null;
  summary: string | null;
  score: number;
  created_at: string;
};

export type Settings = {
  agentName: string;
  welcomeMessage: string;
  welcomeMessageB?: string | null;
  systemPrompt: string;
  provider: string;
  baseUrl: string;
  model: string;
  apiKeyEnv: string;
  temperature: number;
  maxOutputTokens: number;
  historyTurns: number;
  dailyMessageLimit: number;
  globalDailyLimit: number;
  guardrailsEnabled: boolean;
  knowledgeEnabled: boolean;
  guardrailRules: string;
  updatedAt: string;
  updatedBy: string | null;
};

export type Stats = {
  day: string;
  today: { messages: number; userMessages: number; blocked: number; tokens: number };
  totals: { conversations: number; messages: number };
  limits: { perIp: number; global: number; usedToday: number; globalUsedToday: number };
  provider: { name: string; model: string; keyConfigured: boolean; keyEnv: string };
  /** قمع التحويل لكل نسخة من اختبار الافتتاحية */
  funnel?: {
    variant: string;
    conversations: number;
    talked: number;
    contactRequests: number;
    leads: number;
    rate: number;
  }[];
};

export type ConversationRow = {
  id: string;
  created_at: string;
  last_seen_at: string;
  message_count: number;
  country: string | null;
  last_message: string | null;
  last_at: string | null;
  blocked_count: number;
  tokens: number;
};

export type MessageRow = {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  blocked: number;
  blocked_reason: string | null;
  provider: string | null;
  model: string | null;
  prompt_tokens: number | null;
  completion_tokens: number | null;
  latency_ms: number | null;
  created_at: string;
};

export type KnowledgeFile = {
  slug: string;
  title: string;
  source: string;
  updated: string;
  chars: number;
  body: string;
};

/* ------------------------------ النداءات ------------------------------ */

export const api = {
  getConfig: () => request<PublicConfig>('/api/config'),

  resume: (token: string) => request<ResumedConversation>(`/api/resume?c=${encodeURIComponent(token)}`),

  sendMessage: (message: string, conversationId?: string | null) =>
    request<ChatReply>('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ message, conversationId }),
    }),

  session: () =>
    request<{ authenticated: boolean; email?: string; expiresAt?: string }>('/api/auth/session'),

  login: (email: string, password: string) =>
    request<{ email: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  logout: () => request<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }),

  getSettings: () =>
    request<{ settings: Settings; providers: Record<string, { label: string; baseUrl: string; model: string }> }>(
      '/api/admin/settings'
    ),

  saveSettings: (patch: Partial<Settings>) =>
    request<{ settings: Settings; changed: string[] }>('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(patch),
    }),

  getStats: () => request<Stats>('/api/admin/stats'),

  getLogs: (limit = 30, offset = 0) =>
    request<{ conversations: ConversationRow[]; total: number }>(
      `/api/admin/logs?limit=${limit}&offset=${offset}`
    ),

  getConversation: (id: string) =>
    request<{ conversation: ConversationRow; messages: MessageRow[] }>(
      `/api/admin/logs?conversationId=${encodeURIComponent(id)}`
    ),

  clearLogs: () =>
    request<{ cleared: boolean }>('/api/admin/logs?confirm=delete-all', { method: 'DELETE' }),

  getLiveKnowledge: () =>
    request<{ pages: { url: string; title: string; bytes: number; fetchedAt: string }[]; fetchedAt: string | null }>(
      '/api/admin/knowledge-sync'
    ),

  syncKnowledge: () =>
    request<{
      llmsOk: boolean;
      pages: { url: string; title: string; bytes: number }[];
      failures: { url: string; status?: number }[];
      fetchedAt: string;
    }>('/api/admin/knowledge-sync', { method: 'POST' }),

  saveLead: (payload: {
    conversationId: string;
    name: string;
    contact: string;
    company?: string;
    service: string;
    problem?: string;
    timeline: string;
    budgetBand: string;
    consent: boolean;
  }) =>
    request<{ leadId: number; summary: string; whatsappUrl: string }>('/api/lead', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getLead: (conversationId: string) =>
    request<{ lead: { id: number; status: string; summary: string; whatsappUrl: string } | null }>(
      `/api/lead?conversationId=${encodeURIComponent(conversationId)}`
    ),

  getLeads: () => request<{ leads: Lead[]; counts: { status: string; n: number }[] }>('/api/admin/leads'),

  getLeadDetail: (id: number) =>
    request<{ lead: Lead; messages: { role: string; content: string; created_at: string }[] }>(
      `/api/admin/leads?id=${id}`
    ),

  setLeadStatus: (id: number, status: string) =>
    request<{ lead: Lead }>(`/api/admin/leads?id=${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  deleteLead: (id: number) =>
    request<{ deleted: boolean }>(`/api/admin/leads?id=${id}`, { method: 'DELETE' }),

  getVisitors: () =>
    request<{ visitors: any[]; totals: { visitors: number; conversations: number; leads: number } }>(
      '/api/admin/visitors'
    ),

  getVisitor: (id: string) => request<{ visitor: any; conversations: any[]; leads: any[] }>(
    `/api/admin/visitors?id=${encodeURIComponent(id)}`
  ),

  getKnowledge: () =>
    request<{ enabled: boolean; files: KnowledgeFile[] }>('/api/admin/knowledge'),
};
