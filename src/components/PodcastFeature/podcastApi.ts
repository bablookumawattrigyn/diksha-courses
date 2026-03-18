export const PODCAST_API_BASE_URL =
  'https://capps-backend-czeetkay2qris.delightfulcliff-bc4308b6.centralindia.azurecontainerapps.io';

export type IngestPayload = {
  module_id: string;
  files: Array<{ url: string }>;
  voice_config?: { language_preset?: string };
  auto_regenerate?: boolean;
  force_regenerate?: boolean;
};

export type IngestModule = {
  module_id: string;
  status: string;
  updated_at?: string;
  last_processed_at?: string | null;
};

export async function ingestModule(payload: IngestPayload): Promise<void> {
  const res = await fetch(`${PODCAST_API_BASE_URL}/api/module/ingest`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `Ingest failed (${res.status})`);
  }
}

export async function listIngestModules(): Promise<IngestModule[]> {
  const res = await fetch(`${PODCAST_API_BASE_URL}/api/module/ingest`, { method: 'GET' });
  if (!res.ok) throw new Error(`Failed to fetch modules (${res.status})`);
  const data = (await res.json()) as { modules?: IngestModule[] };
  return Array.isArray(data.modules) ? data.modules : [];
}

export function podcastStreamUrl(moduleId: string): string {
  return `${PODCAST_API_BASE_URL}/api/module/podcast/audio/${encodeURIComponent(moduleId)}`;
}

export type SpeechTokenResponse = {
  token: string;
  region: string;
  expiresOnTimestamp: number;
};

export async function fetchSpeechToken(): Promise<SpeechTokenResponse> {
  const res = await fetch(`${PODCAST_API_BASE_URL}/speech_token`, { method: 'GET' });
  if (!res.ok) throw new Error(`Failed to get speech token (${res.status})`);
  return (await res.json()) as SpeechTokenResponse;
}

export type InteractiveQaResponse = {
  answer_ssml: string;
  transition_out_ssml?: string;
};

export async function interactiveQa(moduleId: string, question: string, languagePreset: string): Promise<InteractiveQaResponse> {
  const res = await fetch(`${PODCAST_API_BASE_URL}/api/podcast/interactive-qa`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      module_id: moduleId,
      user_question: question,
      language_preset: languagePreset,
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `Q&A failed (${res.status})`);
  }
  return (await res.json()) as InteractiveQaResponse;
}

export async function fetchTransitionAudio(languagePreset: string, transitionType: string): Promise<Blob> {
  const url = `${PODCAST_API_BASE_URL}/api/podcast/transition-audio/${encodeURIComponent(languagePreset)}?transition_type=${encodeURIComponent(
    transitionType,
  )}`;
  const res = await fetch(url, { method: 'GET' });
  if (!res.ok) throw new Error(`Failed transition audio (${res.status})`);
  return await res.blob();
}

