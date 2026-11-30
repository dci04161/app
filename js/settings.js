import { get, put } from './db.js';
import { MY_SURVEY } from './questions.js';

export const DEFAULTS = {
  apiKey: '',
  feedbackModel: 'gemini-3.8-flash',   // 설정 화면의 '모델 목록 불러오기'로 바꿀 수 있음
  lookupModel: 'gemini-3.5-flash-lite',
  difficulty: 5,
  autoRecord: true,
  ttsRate: 0.95,
  ttsVoice: '',
  voiceMode: 'ai',                     // 'ai' = Gemini AI 음성으로 질문 읽기, 'device' = 폰 내장 음성
  aiVoice: 'Erinome',
  ttsModel: 'gemini-3.8-flash-tts',
  profileNote: '',
  survey: { ...MY_SURVEY, activities: [...MY_SURVEY.activities] }, // Background Survey 답 (기본값 = 내 실제 선택)
};

let cache = { ...DEFAULTS };

export async function loadSettings() {
  const saved = await get('kv', 'settings');
  cache = { ...DEFAULTS, ...(saved || {}) };
  if (!cache.survey) cache.survey = DEFAULTS.survey; // 예전 버전에서 저장된 '서베이 없음'은 내 기본 선택으로
  return cache;
}

export function settings() {
  return cache;
}

export async function saveSettings(patch) {
  cache = { ...cache, ...patch };
  await put('kv', cache, 'settings');
  return cache;
}
