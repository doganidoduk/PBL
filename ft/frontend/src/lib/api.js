import { Capacitor } from '@capacitor/core';

const API_BASE = import.meta.env.VITE_API_BASE_URL ||
  (Capacitor.isNativePlatform() ? 'http://10.0.2.2:3001' : 'http://localhost:3001');
const TOKEN_KEY = 'nh_api_token';

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = localStorage.getItem(TOKEN_KEY);
  if (auth && token) headers.Authorization = `Bearer ${token}`;
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch {
    throw new Error('백엔드 서버에 연결할 수 없습니다. backend 폴더에서 npm start를 실행해주세요.');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `요청 실패 (${response.status})`);
  return data;
}

export const api = {
  login: credentials => request('/api/auth/login', { method: 'POST', body: credentials, auth: false }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  tasks: () => request('/api/tasks', { auth: false }),
  createTask: task => request('/api/tasks', { method: 'POST', body: task }),
  acceptTask: id => request(`/api/tasks/${encodeURIComponent(id)}/accept`, { method: 'POST', body: {} }),
  completeTask: id => request(`/api/tasks/${encodeURIComponent(id)}/complete`, { method: 'POST', body: {} }),
  messages: id => request(`/api/tasks/${encodeURIComponent(id)}/messages`),
  sendMessage: (id, body) => request(`/api/tasks/${encodeURIComponent(id)}/messages`, { method: 'POST', body: { body } })
};
