/**
 * Base URL for backend API calls.
 * - Empty (default): same-origin `/api`, works with Vite dev proxy, Vercel rewrites,
 *   and unified Express deployment.
 * - Set `VITE_API_BASE` (e.g. https://your-backend.onrender.com) for a decoupled
 *   backend host; used on Vercel when the API lives on another domain.
 */
const raw = (import.meta.env.VITE_API_BASE || '').trim();
export const API_BASE = raw.replace(/\/+$/, '');

export const apiUrl = (path: string): string => {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE}${p}`;
};
