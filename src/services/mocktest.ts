const API_BASE_URL =
  'https://capps-backend-czeetkay2qris.delightfulcliff-bc4308b6.centralindia.azurecontainerapps.io';

export type MockTestGeneratePayload = {
  module_id: string;
  module_name: string;
  files: Array<{ url: string }>;
  num_questions: string;
  grade: string;
  difficulty: string;
};

export type MockTestQuestion = {
  answer_index: number;
  choices: string[];
  explanation?: string;
  hint?: string;
  question_text: string;
  question_type?: string;
  time?: number;
};

export type MockTestGenerateResponse = {
  status: string;
  questions: MockTestQuestion[];
  stats?: any;
  cache_status?: any;
};

export async function generateMockTest(payload: MockTestGeneratePayload): Promise<MockTestGenerateResponse> {
  const res = await fetch(`${API_BASE_URL}/api/module/mocktest/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: '*/*' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `Mocktest generate failed (${res.status})`);
  }
  return (await res.json()) as MockTestGenerateResponse;
}

