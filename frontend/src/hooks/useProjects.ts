import { useCallback, useEffect, useState } from 'react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolioData';
import { apiUrl } from '../lib/apiBase';

const FALLBACK = PORTFOLIO_DATA.projects;

/**
 * Loads portfolio projects from the backend (`GET /api/projects`).
 * Falls back to the static `portfolioData.ts` list if the API is unreachable
 * or returns nothing, so the public site always renders.
 */
export function useProjects() {
  const [projects, setProjects] = useState<ProjectItem[]>(FALLBACK);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(apiUrl('/api/projects'));
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = await res.json();
      const list = Array.isArray(data?.projects) ? (data.projects as ProjectItem[]) : [];
      setProjects(list.length > 0 ? list : FALLBACK);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load projects.');
      setProjects(FALLBACK);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { projects, loading, error, reload: load };
}
