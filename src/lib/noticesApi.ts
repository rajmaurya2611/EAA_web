import { track } from "./analytics";
// Talks to the eaa-notices-backend read-only API -- never Firebase directly.
// Keeps all Firebase credentials server-side.
const RAW_API_BASE_URL = import.meta.env.VITE_EAA_API_BASE_URL as string | undefined;

export type AiSummaryStatus = "processing" | "ready" | "failed";
export type SummaryProvider = "gemini" | "openai";

export type AiSummary = {
  status?: AiSummaryStatus | null;
  heading?: string | null;
  subheading?: string | null;
  summary?: string | null;
  category?: string | null;
  audience?: string | null;
  action_required?: string | null;
  important_dates?: string[];
  key_points?: string[];
  truncated?: boolean;
  source_text_chars?: number | null;
  used_chars?: number | null;
  provider?: SummaryProvider | null;
  model?: string | null;
  generated_at?: string | null;
  error?: string | null;
};

export type OcrInfo = {
  page_count: number;
  char_count: number;
};

export type Notice = {
  id: string;
  title?: string | null;
  pdf_url?: string | null;
  posted_on?: string | null;
  ocr: OcrInfo;
  summary?: AiSummary | null;
};

type NoticeListResponse = {
  count: number;
  items: Notice[];
};

function apiBaseUrl(): string {
  if (!RAW_API_BASE_URL) {
    throw new Error("Missing VITE_EAA_API_BASE_URL in .env");
  }
  return RAW_API_BASE_URL.replace(/\/+$/, "");
}

async function request(url: string, endpoint: string): Promise<Response> {
  try {
    const response = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!response.ok && response.status !== 404) track('api_error', { endpoint, status_code: response.status });
    return response;
  } catch (error) {
    track('api_error', { endpoint, error_type: 'network' });
    throw error;
  }
}

export async function fetchNotices(): Promise<Notice[]> {
  const res = await request(`${apiBaseUrl()}/api/v1/notices`, "notices_list");
  if (!res.ok) {
    throw new Error(`Failed to load notices: HTTP ${res.status} ${res.statusText}`);
  }
  const data = (await res.json()) as NoticeListResponse;
  return data.items;
}

export async function fetchNotice(id: string): Promise<Notice | null> {
  const res = await request(`${apiBaseUrl()}/api/v1/notices/${encodeURIComponent(id)}`, "notice_detail");
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`Failed to load notice: HTTP ${res.status} ${res.statusText}`);
  }
  return (await res.json()) as Notice;
}

// AKTU's PDFs are served over plain http, so a browser blocks them as mixed
// content inside an <iframe> on our https site. This points at our own
// backend's pass-through proxy instead, which fetches and re-serves the
// same bytes over https -- nothing is stored, just forwarded per request.
export function noticePdfEmbedUrl(id: string): string {
  return `${apiBaseUrl()}/api/v1/notices/${encodeURIComponent(id)}/pdf`;
}
