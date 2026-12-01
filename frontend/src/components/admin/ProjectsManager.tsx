import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Loader2, Pencil, Plus, Search, ShieldCheck, Trash2 } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../../data/portfolioData';
import { useLuxuryTheme } from '../../hooks/useLuxuryTheme';
import { adminRequest } from './adminApi';
import { ProjectEditor } from './ProjectEditor';

interface ProjectsManagerProps {
  token: string | null;
  onCountChange?: (n: number) => void;
}

export const ProjectsManager: React.FC<ProjectsManagerProps> = ({ token, onCountChange }) => {
  const { accent } = useLuxuryTheme();
  const [projects, setProjects] = useState<ProjectItem[]>(PORTFOLIO_DATA.projects);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Partial<ProjectItem> | null>(null);
  const [saving, setSaving] = useState(false);
  const [editorError, setEditorError] = useState('');

  const applyProjects = useCallback((list: ProjectItem[]) => {
    setProjects(list);
    onCountChange?.(list.length);
  }, [onCountChange]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await adminRequest<{ projects: ProjectItem[] }>('/api/admin/projects', token);
      applyProjects(Array.isArray(data.projects) ? data.projects : []);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load projects.');
    } finally {
      setLoading(false);
    }
  }, [token, applyProjects]);

  useEffect(() => { void load(); }, [load]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) =>
      !q || [p.title, p.category, p.tagline, p.role, ...p.tags].some((v) => v?.toLowerCase().includes(q))
    );
  }, [projects, search]);

  const save = async (payload: Partial<ProjectItem>) => {
    setSaving(true);
    setEditorError('');
    try {
      const isEdit = Boolean(editing?.id);
      const path = isEdit ? `/api/admin/projects/${encodeURIComponent(editing!.id!)}` : '/api/admin/projects';
      await adminRequest(path, token, { method: isEdit ? 'PUT' : 'POST', body: JSON.stringify(payload) });
      await load();
      setEditing(null);
      setNotice(isEdit ? 'Project updated.' : 'Project added.');
      window.setTimeout(() => setNotice(''), 2500);
    } catch (e) {
      setEditorError(e instanceof Error ? e.message : 'Could not save project.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string, title: string) => {
    if (!window.confirm(`Delete project "${title}" permanently?`)) return;
    try {
      await adminRequest(`/api/admin/projects/${encodeURIComponent(id)}`, token, { method: 'DELETE' });
      await load();
      setNotice('Project deleted.');
      window.setTimeout(() => setNotice(''), 2500);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete project.');
    }
  };

  const move = async (id: string, direction: 'up' | 'down') => {
    try {
      const data = await adminRequest<{ projects: ProjectItem[] }>(`/api/admin/projects/${encodeURIComponent(id)}/move`, token, {
        method: 'POST', body: JSON.stringify({ direction }),
      });
      applyProjects(data.projects || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not reorder.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div>
          <p className="text-xs text-zinc-500">Admin-managed inventory — changes go live on the site. {projects.length} projects.</p>
          {notice && <p className="text-[11px] text-emerald-300 mt-1">{notice}</p>}
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <label className="relative block w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search projects…" className="field-luxury pl-9" />
          </label>
          <button onClick={() => { setEditorError(''); setEditing({}); }} className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-mono text-[10px] font-bold tracking-wide" style={{ background: accent.hex, color: '#0A0A0E' }}>
            <Plus className="w-3.5 h-3.5" /> Add project
          </button>
        </div>
      </div>

      {error && <div className="px-4 py-3 rounded-xl border border-red-400/20 bg-red-400/5 text-[11px] text-red-300">{error}</div>}

      {loading ? (
        <div className="py-12 text-center"><Loader2 className="w-5 h-5 animate-spin mx-auto text-zinc-500" /></div>
      ) : filtered.length === 0 ? (
        <div className="luxury-card p-14 text-center border-white/10">
          <p className="font-mono text-[11px] text-zinc-400">No projects match this view.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((project) => {
            const realIndex = projects.findIndex((p) => p.id === project.id);
            return (
              <div key={project.id} className="luxury-card p-5 border-white/10 relative overflow-hidden group flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="display-font text-3xl leading-none" style={{ color: accent.hex }}>{String(realIndex + 1).padStart(2, '0')}</span>
                  <div className="flex items-center gap-1.5">
                    {project.featured && <span className="px-2 py-1 rounded-full border font-mono text-[9px] text-luxury border-luxury/30">Featured</span>}
                  </div>
                </div>
                <h3 className="display-font text-xl text-[#F5F1E8] leading-tight">{project.title}</h3>
                <p className="mt-1 text-[10px] font-mono text-zinc-500">{project.category} · {project.year}</p>
                <p className="mt-2 text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">{project.summary}</p>
                <p className="mt-3 text-[10px] font-mono text-emerald-300/80 flex items-start gap-1.5"><ShieldCheck className="w-3 h-3 shrink-0 mt-0.5" /> {project.impactMetrics}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((t) => <span key={t} className="px-2 py-0.5 rounded-md bg-white/5 text-[9px] font-mono text-zinc-400">{t}</span>)}
                </div>
                <div className="mt-auto pt-4 flex items-center gap-2 border-t border-white/5">
                  <button onClick={() => { setEditorError(''); setEditing(project); }} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg glass-pill font-mono text-[10px] text-zinc-300 hover:text-white"><Pencil className="w-3.5 h-3.5" /> Edit</button>
                  <button onClick={() => void remove(project.id, project.title)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono text-[10px] text-red-300/70 hover:text-red-300"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                  <div className="ml-auto flex items-center gap-1">
                    <button title="Move up" disabled={realIndex <= 0 || search.trim() !== ''} onClick={() => void move(project.id, 'up')} className="p-1.5 rounded-lg text-zinc-500 hover:text-white disabled:opacity-30"><ArrowUp className="w-3.5 h-3.5" /></button>
                    <button title="Move down" disabled={realIndex >= projects.length - 1 || search.trim() !== ''} onClick={() => void move(project.id, 'down')} className="p-1.5 rounded-lg text-zinc-500 hover:text-white disabled:opacity-30"><ArrowDown className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editing && (
        <ProjectEditor initial={editing} saving={saving} error={editorError} onCancel={() => setEditing(null)} onSave={save} />
      )}
    </div>
  );
};
