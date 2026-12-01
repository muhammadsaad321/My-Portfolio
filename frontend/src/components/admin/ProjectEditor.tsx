import React, { useEffect, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { ProjectItem } from '../../data/portfolioData';

const CATEGORIES = ['PHP / Laravel', '.NET / C#', 'Enterprise Systems'];
const METHODS = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];

type KeyEndpoint = ProjectItem['keyEndpoints'][number];

const emptyProject = (): Partial<ProjectItem> => ({
  id: '',
  title: '',
  tagline: '',
  category: 'Enterprise Systems',
  featured: false,
  role: '',
  year: '',
  impactMetrics: '',
  summary: '',
  architectureDetails: [],
  keyEndpoints: [],
  tags: [],
  image: '',
  gallery: [],
  videoPreview: '',
  liveUrl: '',
  githubUrl: '',
  caseStudy: { problemStatement: '', solutionArchitecture: '', databaseDesign: '', performanceHighlights: '' },
});

interface ProjectEditorProps {
  initial?: Partial<ProjectItem>;
  saving?: boolean;
  error?: string;
  onCancel: () => void;
  onSave: (payload: Partial<ProjectItem>) => void;
}

const toLines = (v: string[] | undefined) => (v || []).join('\n');
const toCsv = (v: string[] | undefined) => (v || []).join(', ');

export const ProjectEditor: React.FC<ProjectEditorProps> = ({ initial, saving, error, onCancel, onSave }) => {
  const [form, setForm] = useState<Partial<ProjectItem>>(emptyProject());
  const [tagsText, setTagsText] = useState('');
  const [archText, setArchText] = useState('');
  const [galleryText, setGalleryText] = useState('');
  const [endpoints, setEndpoints] = useState<KeyEndpoint[]>([]);

  useEffect(() => {
    const base = { ...emptyProject(), ...(initial || {}) };
    setForm(base);
    setTagsText(toCsv(base.tags));
    setArchText(toLines(base.architectureDetails));
    setGalleryText(toLines(base.gallery));
    setEndpoints(base.keyEndpoints ? base.keyEndpoints.map((e) => ({ ...e })) : []);
  }, [initial]);

  const set = <K extends keyof ProjectItem>(key: K, value: ProjectItem[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const setCase = (key: keyof ProjectItem['caseStudy'], value: string) =>
    setForm((prev) => ({
      ...prev,
      caseStudy: { ...(prev.caseStudy || emptyProject().caseStudy!), [key]: value },
    }));

  const setEndpoint = (idx: number, patch: Partial<KeyEndpoint>) =>
    setEndpoints((prev) => prev.map((e, i) => (i === idx ? { ...e, ...patch } : e)));

  const buildPayload = (): Partial<ProjectItem> => ({
    ...form,
    tags: tagsText.split(',').map((t) => t.trim()).filter(Boolean),
    architectureDetails: archText.split('\n').map((t) => t.trim()).filter(Boolean),
    gallery: galleryText.split('\n').map((t) => t.trim()).filter(Boolean),
    keyEndpoints: endpoints.filter((e) => e.path.trim()).map((e) => ({ ...e, path: e.path.trim() })),
    videoPreview: form.videoPreview || undefined,
    liveUrl: form.liveUrl || undefined,
    githubUrl: form.githubUrl || undefined,
    caseStudy: {
      problemStatement: form.caseStudy?.problemStatement || '',
      solutionArchitecture: form.caseStudy?.solutionArchitecture || '',
      databaseDesign: form.caseStudy?.databaseDesign || '',
      performanceHighlights: form.caseStudy?.performanceHighlights || '',
    },
  });

  const isEdit = Boolean(initial?.id);

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/70 backdrop-blur-sm p-4 md:p-8">
      <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-[#0A0A0E] shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 sticky top-0 bg-[#0A0A0E] rounded-t-2xl z-10">
          <div>
            <p className="eyebrow">{isEdit ? 'Edit project' : 'New project'}</p>
            <h2 className="display-font text-2xl mt-1">{form.title || 'Untitled project'}</h2>
          </div>
          <button onClick={onCancel} className="p-2.5 rounded-xl glass-pill text-zinc-400 hover:text-white"><X className="w-4 h-4" /></button>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); onSave(buildPayload()); }}
          className="p-6 space-y-5"
        >
          {error && <div className="px-4 py-3 rounded-xl border border-red-400/20 bg-red-400/5 text-[11px] text-red-300">{error}</div>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Title *" full>
              <input required className="field-luxury" value={form.title || ''} onChange={(e) => set('title', e.target.value)} placeholder="Project name" />
            </Field>
            <Field label="ID (slug, auto if empty)">
              <input className="field-luxury" value={form.id || ''} onChange={(e) => set('id', e.target.value)} placeholder="my-project" disabled={isEdit} />
            </Field>
            <Field label="Category">
              <select className="field-luxury" value={form.category || 'Enterprise Systems'} onChange={(e) => set('category', e.target.value as ProjectItem['category'])}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Year">
              <input className="field-luxury" value={form.year || ''} onChange={(e) => set('year', e.target.value)} placeholder="2024 — 2025" />
            </Field>
            <Field label="Role">
              <input className="field-luxury" value={form.role || ''} onChange={(e) => set('role', e.target.value)} placeholder="Lead Backend Architect" />
            </Field>
            <Field label="Tagline" full>
              <input className="field-luxury" value={form.tagline || ''} onChange={(e) => set('tagline', e.target.value)} placeholder="One-line hook" />
            </Field>
            <Field label="Impact metrics" full>
              <input className="field-luxury" value={form.impactMetrics || ''} onChange={(e) => set('impactMetrics', e.target.value)} placeholder="Sub-30ms response at scale" />
            </Field>
            <Field label="Summary" full>
              <textarea className="field-luxury min-h-[90px]" value={form.summary || ''} onChange={(e) => set('summary', e.target.value)} placeholder="Short description shown on the card" />
            </Field>
          </div>

          <label className="flex items-center gap-2 text-xs text-zinc-300">
            <input type="checkbox" checked={!!form.featured} onChange={(e) => set('featured', e.target.checked)} className="accent-[#D4AF37]" />
            Featured flagship (top spotlight)
          </label>

          <Section title="Architecture & media">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Cover image URL / path">
                <input className="field-luxury" value={form.image || ''} onChange={(e) => set('image', e.target.value)} placeholder="/projects/name.jpg" />
              </Field>
              <Field label="Video preview URL / path">
                <input className="field-luxury" value={form.videoPreview || ''} onChange={(e) => set('videoPreview', e.target.value)} placeholder="/videos/name.webm" />
              </Field>
              <Field label="Live URL">
                <input className="field-luxury" value={form.liveUrl || ''} onChange={(e) => set('liveUrl', e.target.value)} placeholder="https://…" />
              </Field>
              <Field label="GitHub URL">
                <input className="field-luxury" value={form.githubUrl || ''} onChange={(e) => set('githubUrl', e.target.value)} placeholder="https://github.com/…" />
              </Field>
              <Field label="Gallery images (one per line)" full>
                <textarea className="field-luxury min-h-[80px]" value={galleryText} onChange={(e) => setGalleryText(e.target.value)} placeholder={'/projects/a.jpg\n/projects/b.jpg'} />
              </Field>
              <Field label="Tags (comma separated)" full>
                <input className="field-luxury" value={tagsText} onChange={(e) => setTagsText(e.target.value)} placeholder="Laravel, Redis, API" />
              </Field>
              <Field label="Architecture pillars (one per line)" full>
                <textarea className="field-luxury min-h-[90px]" value={archText} onChange={(e) => setArchText(e.target.value)} placeholder={'Distributed locks…\nClean repository pattern…'} />
              </Field>
            </div>
          </Section>

          <Section title="Core API endpoints">
            <div className="space-y-2">
              {endpoints.map((ep, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-[110px_1fr_1.4fr_auto] gap-2 items-center">
                  <select className="field-luxury" value={ep.method} onChange={(e) => setEndpoint(idx, { method: e.target.value as KeyEndpoint['method'] })}>
                    {METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                  <input className="field-luxury" value={ep.path} onChange={(e) => setEndpoint(idx, { path: e.target.value })} placeholder="/api/v1/…" />
                  <input className="field-luxury" value={ep.description} onChange={(e) => setEndpoint(idx, { description: e.target.value })} placeholder="What it does" />
                  <button type="button" onClick={() => setEndpoints((p) => p.filter((_, i) => i !== idx))} className="p-2 rounded-lg text-red-300/70 hover:text-red-300"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
              <button type="button" onClick={() => setEndpoints((p) => [...p, { method: 'GET', path: '', description: '' }])}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg glass-pill text-[10px] font-mono text-zinc-300 hover:text-white">
                <Plus className="w-3.5 h-3.5" /> Add endpoint
              </button>
            </div>
          </Section>

          <Section title="Case study">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Problem statement">
                <textarea className="field-luxury min-h-[80px]" value={form.caseStudy?.problemStatement || ''} onChange={(e) => setCase('problemStatement', e.target.value)} />
              </Field>
              <Field label="Solution architecture">
                <textarea className="field-luxury min-h-[80px]" value={form.caseStudy?.solutionArchitecture || ''} onChange={(e) => setCase('solutionArchitecture', e.target.value)} />
              </Field>
              <Field label="Database design">
                <textarea className="field-luxury min-h-[80px]" value={form.caseStudy?.databaseDesign || ''} onChange={(e) => setCase('databaseDesign', e.target.value)} />
              </Field>
              <Field label="Performance highlights">
                <textarea className="field-luxury min-h-[80px]" value={form.caseStudy?.performanceHighlights || ''} onChange={(e) => setCase('performanceHighlights', e.target.value)} />
              </Field>
            </div>
          </Section>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10 sticky bottom-0 bg-[#0A0A0E]">
            <button type="button" onClick={onCancel} className="px-4 py-2.5 rounded-xl glass-pill font-mono text-[10px] text-zinc-300 hover:text-white">Cancel</button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl font-mono text-[10px] font-bold tracking-wide disabled:opacity-50 bg-[#D4AF37] text-zinc-950 hover:brightness-110">
              {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Add project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Field: React.FC<{ label: string; full?: boolean; children: React.ReactNode }> = ({ label, full, children }) => (
  <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
    <span className="mono-label mb-1.5 block">{label}</span>
    {children}
  </label>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
    <p className="mono-label">{title}</p>
    {children}
  </div>
);
