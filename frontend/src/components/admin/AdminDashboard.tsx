import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  CheckCheck,
  ChevronRight,
  Clock,
  ExternalLink,
  Eye,
  FolderKanban,
  Globe2,
  Inbox,
  LayoutDashboard,
  Loader2,
  LockKeyhole,
  LogOut,
  Mail,
  Menu,
  RefreshCw,
  Reply,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { useLuxuryTheme } from '../../hooks/useLuxuryTheme';
import { ProjectsManager } from './ProjectsManager';
import { SettingsPanel } from './SettingsPanel';
import { apiUrl } from '../../lib/apiBase';

type InquiryStatus = 'unread' | 'read' | 'replied';
type AdminTab = 'overview' | 'inquiries' | 'projects' | 'settings';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  service?: string;
  message: string;
  createdAt: string;
  status: InquiryStatus;
}

interface AdminStats {
  total: number;
  unread: number;
  read: number;
  replied: number;
  last24h: number;
}

interface InquiriesResponse {
  inquiries: Inquiry[];
  stats: AdminStats;
}

const TOKEN_KEY = 'saad_admin_token';

const statusStyles: Record<InquiryStatus, { label: string; className: string; dot: string }> = {
  unread: { label: 'Unread', className: 'text-[#F5C26B] bg-[#F5C26B]/10 border-[#F5C26B]/25', dot: 'bg-[#F5C26B]' },
  read: { label: 'Read', className: 'text-zinc-300 bg-white/5 border-white/10', dot: 'bg-zinc-400' },
  replied: { label: 'Replied', className: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/25', dot: 'bg-emerald-400' },
};

async function request<T>(path: string, token: string | null, init: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', ...(init.headers as Record<string, string> || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(apiUrl(path), { ...init, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
  return data as T;
}

const timeAgo = (iso: string) => {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const initials = (name: string) =>
  name.split(' ').filter(Boolean).slice(0, 2).map((n) => n[0]?.toUpperCase()).join('') || '??';

export const AdminDashboard: React.FC = () => {
  const { accent } = useLuxuryTheme();

  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(TOKEN_KEY));
  const [checking, setChecking] = useState(true);
  const [authed, setAuthed] = useState(false);
  const [adminEmail, setAdminEmail] = useState('devsaadhp@gmail.com');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [mobileNav, setMobileNav] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [stats, setStats] = useState<AdminStats>({ total: 0, unread: 0, read: 0, replied: 0, last24h: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | InquiryStatus>('all');
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [projectsCount, setProjectsCount] = useState<number>(PORTFOLIO_DATA.projects.length);

  const loadInquiries = useCallback(async (activeToken: string) => {
    setLoading(true);
    setError('');
    try {
      const data = await request<InquiriesResponse>('/api/admin/inquiries', activeToken);
      setInquiries(data.inquiries);
      setStats(data.stats);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load inquiries.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const verify = async () => {
      if (!token) {
        setAuthed(false);
        setChecking(false);
        return;
      }
      try {
        const me = await request<{ email: string }>('/api/admin/me', token);
        if (cancelled) return;
        setAdminEmail(me.email);
        setAuthed(true);
        await loadInquiries(token);
      } catch {
        if (!cancelled) {
          sessionStorage.removeItem(TOKEN_KEY);
          setToken(null);
          setAuthed(false);
        }
      } finally {
        if (!cancelled) setChecking(false);
      }
    };
    verify();
    return () => { cancelled = true; };
  }, [token, loadInquiries]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    try {
      const data = await request<{ token: string; email: string }>('/api/admin/login', null, {
        method: 'POST',
        body: JSON.stringify({ password }),
      });
      sessionStorage.setItem(TOKEN_KEY, data.token);
      setAdminEmail(data.email);
      setToken(data.token);
      setPassword('');
    } catch (e) {
      setLoginError(e instanceof Error ? e.message : 'Login failed.');
    } finally {
      setLoginLoading(false);
    }
  };

  const logout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setAuthed(false);
    setSelected(null);
    setTab('overview');
  };

  const updateStatus = async (id: string, status: InquiryStatus) => {
    try {
      const data = await request<{ stats: AdminStats }>(`/api/admin/inquiries/${id}`, token, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
      setStats(data.stats);
      setSelected((prev) => (prev?.id === id ? { ...prev, status } : prev));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not update inquiry.');
    }
  };

  const deleteInquiry = async (id: string) => {
    if (!window.confirm('Delete this inquiry permanently?')) return;
    try {
      const data = await request<{ stats: AdminStats }>(`/api/admin/inquiries/${id}`, token, { method: 'DELETE' });
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      setStats(data.stats);
      setSelected(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete inquiry.');
    }
  };

  const openInquiry = (item: Inquiry) => {
    setSelected(item);
    if (item.status === 'unread') void updateStatus(item.id, 'read');
  };

  const filteredInquiries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((item) => {
      const matchesQuery = !q || [item.name, item.email, item.service, item.message].some((v) => v?.toLowerCase().includes(q));
      const matchesStatus = filter === 'all' || item.status === filter;
      return matchesQuery && matchesStatus;
    });
  }, [inquiries, search, filter]);

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard; hint: string }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, hint: 'Live pulse' },
    { id: 'inquiries', label: 'Inquiries', icon: Inbox, hint: String(stats.unread) },
    { id: 'projects', label: 'Projects', icon: FolderKanban, hint: String(projectsCount) },
    { id: 'settings', label: 'Settings', icon: Settings2, hint: 'SMTP' },
  ];

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050507]">
        <Loader2 className="w-6 h-6 animate-spin" style={{ color: accent.hex }} />
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="relative min-h-screen flex items-center justify-center bg-[#050507] px-4 overflow-hidden">
        <div className="site-vignette" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[140px] opacity-20 pointer-events-none"
          style={{ background: `radial-gradient(circle, ${accent.hex}, transparent 70%)` }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md luxury-card p-8 sm:p-10 border-white/10 shadow-2xl"
        >
          <div className="flex flex-col items-center text-center mb-8">
            <span
              className="w-12 h-12 rounded-full border flex items-center justify-center display-font text-xl mb-5"
              style={{ borderColor: accent.hex, color: accent.hex, boxShadow: `0 0 0 4px ${accent.hex}12` }}
            >
              {PORTFOLIO_DATA.personal.monogram.replace('.', '')}
            </span>
            <span className="eyebrow mb-2">Private Access</span>
            <h1 className="display-font text-4xl text-[#F5F1E8] leading-none">Admin Console</h1>
            <p className="mt-3 text-xs text-zinc-500 leading-relaxed">
              Securely manage portfolio inquiries, status and system pulse.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mono-label mb-2 flex items-center gap-2">
                <LockKeyhole className="w-3 h-3" /> Admin password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter console password"
                autoFocus
                className="field-luxury"
              />
            </div>
            {loginError && (
              <p className="flex items-center gap-2 text-[11px] text-red-300">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {loginError}
              </p>
            )}
            <button
              type="submit"
              disabled={loginLoading || !password}
              className={`w-full py-3 rounded-xl font-mono text-[10px] font-bold tracking-editorial uppercase transition-all disabled:opacity-40 ${accent.buttonClass}`}
            >
              {loginLoading ? <Loader2 className="w-4 h-4 mx-auto animate-spin" /> : 'Enter Console'}
            </button>
          </form>

          <div className="mt-8 pt-5 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-zinc-600">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3 h-3 text-emerald-400" /> Session secured</span>
            <a href="/" className="hover:text-luxury transition-colors flex items-center gap-1">
              Back to site <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total inquiries', value: String(stats.total), sub: `${stats.last24h} in last 24h`, icon: TrendingUp },
    { label: 'Unread', value: String(stats.unread), sub: 'Needs your attention', icon: Inbox },
    { label: 'Replied', value: String(stats.replied), sub: 'Conversations closed', icon: CheckCheck },
    { label: 'Live projects', value: String(projectsCount), sub: 'In showcase', icon: FolderKanban },
  ];

  return (
    <div className="relative min-h-screen bg-[#050507] text-zinc-100">
      <div className="site-vignette" />
      <div className="film-grain" />

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-white/10 bg-[#07070A]/90 backdrop-blur-xl z-30">
        <div className="px-6 py-7 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span
              className="w-9 h-9 rounded-full border flex items-center justify-center display-font text-lg"
              style={{ borderColor: accent.hex, color: accent.hex }}
            >
              {PORTFOLIO_DATA.personal.monogram.replace('.', '')}
            </span>
            <div>
              <p className="display-font text-lg leading-none text-[#F5F1E8]">Admin Console</p>
              <p className="font-mono text-[9px] tracking-editorial uppercase text-zinc-500 mt-1">Muhammad Saad</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map(({ id, label, icon: Icon, hint }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-mono text-[11px] tracking-wide transition-all ${
                tab === id ? 'text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
              style={tab === id ? { background: accent.hex } : undefined}
            >
              <Icon className="w-4 h-4" />
              <span className="flex-1 text-left">{label}</span>
              <span className={`text-[9px] ${tab === id ? 'opacity-70' : 'text-zinc-600'}`}>{hint}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <p className="mono-label mb-1">Signed in as</p>
            <p className="text-[10px] text-zinc-300 break-all">{adminEmail}</p>
          </div>
          <a
            href="/"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[11px] font-mono text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <Globe2 className="w-4 h-4" /> View live site <ArrowUpRight className="w-3 h-3 ml-auto" />
          </a>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-[11px] font-mono text-red-300/80 hover:text-red-300 hover:bg-red-400/5 transition-all"
          >
            <LogOut className="w-4 h-4" /> Sign out
          </button>
        </div>
      </aside>

      {/* Mobile sidebar drawer */}
      <AnimatePresence>
        {mobileNav && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileNav(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 w-72 bg-[#07070A] border-r border-white/10 z-50 p-5 lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="display-font text-2xl" style={{ color: accent.hex }}>MS.</span>
                <button onClick={() => setMobileNav(false)} className="p-2 rounded-lg glass-pill"><X className="w-4 h-4" /></button>
              </div>
              <div className="space-y-2">
                {navItems.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => { setTab(id); setMobileNav(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-mono text-[11px] ${
                      tab === id ? 'text-zinc-950 font-bold' : 'text-zinc-400'
                    }`}
                    style={tab === id ? { background: accent.hex } : undefined}
                  >
                    <Icon className="w-4 h-4" /> {label}
                  </button>
                ))}
              </div>
              <button onClick={logout} className="mt-auto flex items-center gap-2 px-4 py-3 rounded-xl font-mono text-[11px] text-red-300/80">
                <LogOut className="w-4 h-4" /> Sign out
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="lg:pl-64 relative z-10">
        <header className="sticky top-0 z-20 flex items-center gap-3 px-4 md:px-8 py-4 border-b border-white/10 bg-[#050507]/85 backdrop-blur-xl">
          <button onClick={() => setMobileNav(true)} className="lg:hidden p-2 rounded-xl glass-pill"><Menu className="w-4 h-4" /></button>
          <div className="flex-1 min-w-0">
            <p className="eyebrow">Administration</p>
            <h1 className="display-font text-2xl sm:text-3xl leading-none mt-1 truncate">
              {tab === 'overview' ? 'Overview' : tab === 'inquiries' ? 'Inquiries' : tab === 'projects' ? 'Project Inventory' : 'Settings'}
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full glass-pill font-mono text-[10px] text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            API online
          </div>
          <button
            onClick={() => { if (token) void loadInquiries(token); }}
            className="p-2.5 rounded-xl glass-pill text-zinc-400 hover:text-white transition-all"
            title="Refresh data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button onClick={logout} className="lg:hidden p-2.5 rounded-xl glass-pill text-red-300/80"><LogOut className="w-4 h-4" /></button>
        </header>

        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10">
          {error && (
            <div className="mb-6 flex items-center gap-2 px-4 py-3 rounded-xl border border-red-400/20 bg-red-400/5 text-[11px] text-red-300">
              <AlertCircle className="w-4 h-4 shrink-0" /> {error}
            </div>
          )}

          {tab === 'overview' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-8">
              <div>
                <p className="text-sm text-zinc-400">Welcome back. Here is the live pulse of your portfolio.</p>
              </div>

              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                {statCards.map(({ label, value, sub, icon: Icon }, idx) => (
                  <div key={label} className="luxury-card p-5 border-white/10 relative overflow-hidden">
                    <span className="absolute top-4 right-5 font-mono text-[9px] text-zinc-700">0{idx + 1}</span>
                    <Icon className="w-4 h-4 mb-4" style={{ color: accent.hex }} />
                    <p className="display-font text-5xl leading-none text-[#F5F1E8]">{value}</p>
                    <p className="mono-label mt-3">{label}</p>
                    <p className="text-[10px] text-zinc-600 mt-1">{sub}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="luxury-card p-6 border-white/10 lg:col-span-2">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <span className="eyebrow">Recent activity</span>
                      <h2 className="display-font text-2xl mt-2">Latest inquiries</h2>
                    </div>
                    <button onClick={() => setTab('inquiries')} className="flex items-center gap-1.5 font-mono text-[10px] text-luxury hover:underline">
                      View all <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {inquiries.length === 0 ? (
                    <div className="py-12 text-center border border-dashed border-white/10 rounded-xl">
                      <Inbox className="w-6 h-6 mx-auto text-zinc-600 mb-3" />
                      <p className="text-xs text-zinc-500">No inquiries yet. New verified messages will appear here.</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {inquiries.slice(0, 5).map((item) => (
                        <button
                          key={item.id}
                          onClick={() => { setTab('inquiries'); openInquiry(item); }}
                          className="w-full flex items-center gap-4 p-3 rounded-xl bg-white/[0.025] border border-white/5 hover:border-white/15 transition-all text-left group"
                        >
                          <span className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center font-mono text-[10px] text-zinc-300 shrink-0" style={{ borderColor: `${accent.hex}55` }}>
                            {initials(item.name)}
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="block text-xs text-zinc-100 truncate">{item.name} <span className="text-zinc-600">· {item.service}</span></span>
                            <span className="block text-[10px] text-zinc-500 truncate mt-0.5">{item.message}</span>
                          </span>
                          <span className={`shrink-0 px-2 py-1 rounded-full border font-mono text-[9px] ${statusStyles[item.status].className}`}>
                            {statusStyles[item.status].label}
                          </span>
                          <span className="hidden sm:block text-[10px] font-mono text-zinc-600 shrink-0 w-16 text-right">{timeAgo(item.createdAt)}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="luxury-card p-6 border-white/10">
                  <span className="eyebrow">System pulse</span>
                  <h2 className="display-font text-2xl mt-2 mb-5">Inquiry breakdown</h2>
                  <div className="space-y-4">
                    {(['unread', 'read', 'replied'] as InquiryStatus[]).map((status) => {
                      const count = stats[status];
                      const pct = stats.total ? Math.round((count / stats.total) * 100) : 0;
                      return (
                        <div key={status}>
                          <div className="flex items-center justify-between font-mono text-[10px] mb-2">
                            <span className="flex items-center gap-2 text-zinc-400">
                              <span className={`w-1.5 h-1.5 rounded-full ${statusStyles[status].dot}`} />
                              {statusStyles[status].label}
                            </span>
                            <span className="text-zinc-200">{count} <span className="text-zinc-600">· {pct}%</span></span>
                          </div>
                          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.6 }}
                              className="h-full rounded-full"
                              style={{ background: status === 'replied' ? '#34D399' : status === 'unread' ? '#F5C26B' : accent.hex }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-7 pt-5 border-t border-white/5 space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="flex items-center gap-2 text-zinc-500"><Activity className="w-3.5 h-3.5 text-emerald-400" /> API concierge</span>
                      <span className="text-emerald-300">Operational</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="flex items-center gap-2 text-zinc-500"><ShieldCheck className="w-3.5 h-3.5" style={{ color: accent.hex }} /> OTP verification</span>
                      <span className="text-zinc-300">Active</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="flex items-center gap-2 text-zinc-500"><BarChart3 className="w-3.5 h-3.5" /> Project previews</span>
                      <span className="text-zinc-300">{PORTFOLIO_DATA.projects.length} videos</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {tab === 'inquiries' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
                <div className="flex items-center gap-2 flex-wrap">
                  {(['all', 'unread', 'read', 'replied'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`px-3.5 py-2 rounded-full font-mono text-[10px] tracking-wide transition-all ${
                        filter === f ? 'text-zinc-950 font-bold' : 'glass-pill text-zinc-400 hover:text-white'
                      }`}
                      style={filter === f ? { background: accent.hex } : undefined}
                    >
                      {f === 'all' ? `All (${stats.total})` : `${f[0].toUpperCase() + f.slice(1)} (${stats[f]})`}
                    </button>
                  ))}
                </div>
                <label className="relative block w-full sm:w-72">
                  <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, email, message…"
                    className="field-luxury pl-9"
                  />
                </label>
              </div>

              {filteredInquiries.length === 0 ? (
                <div className="luxury-card p-14 text-center border-white/10">
                  <Inbox className="w-7 h-7 mx-auto text-zinc-600 mb-4" />
                  <p className="font-mono text-[11px] text-zinc-400">No inquiries match this view.</p>
                  <p className="text-[10px] text-zinc-600 mt-1">Verified contact-form submissions will appear here automatically.</p>
                </div>
              ) : (
                <div className="luxury-card border-white/10 overflow-hidden">
                  <div className="hidden md:grid grid-cols-[1.6fr_1fr_0.7fr_0.6fr_2rem] gap-4 px-6 py-3 border-b border-white/5 mono-label">
                    <span>Client</span><span>Scope</span><span>Status</span><span>Received</span><span />
                  </div>
                  {filteredInquiries.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => openInquiry(item)}
                      className="w-full grid grid-cols-1 md:grid-cols-[1.6fr_1fr_0.7fr_0.6fr_2rem] gap-2 md:gap-4 items-center px-6 py-4 border-b border-white/5 last:border-b-0 hover:bg-white/[0.03] transition-all text-left group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-full border flex items-center justify-center font-mono text-[10px] text-zinc-300 shrink-0" style={{ borderColor: `${accent.hex}55` }}>
                          {initials(item.name)}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs text-zinc-100 truncate">{item.name}</span>
                          <span className="block text-[10px] text-zinc-500 truncate">{item.email}</span>
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-zinc-400 truncate">{item.service}</span>
                      <span className={`justify-self-start px-2 py-1 rounded-full border font-mono text-[9px] ${statusStyles[item.status].className}`}>
                        {statusStyles[item.status].label}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] font-mono text-zinc-600"><Clock className="w-3 h-3" /> {timeAgo(item.createdAt)}</span>
                      <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-luxury group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {tab === 'projects' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <ProjectsManager token={token} onCountChange={setProjectsCount} />
            </motion.div>
          )}

          {tab === 'settings' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <SettingsPanel token={token} />
            </motion.div>
          )}
        </main>
      </div>

      {/* Inquiry detail drawer */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            />
            <motion.aside
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-[#08080C] border-l border-white/10 z-50 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                <div>
                  <span className="eyebrow">Inquiry detail</span>
                  <h2 className="display-font text-2xl mt-1.5">{selected.name}</h2>
                </div>
                <button onClick={() => setSelected(null)} className="p-2.5 rounded-xl glass-pill text-zinc-400 hover:text-white"><X className="w-4 h-4" /></button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-1 rounded-full border font-mono text-[9px] ${statusStyles[selected.status].className}`}>
                    {statusStyles[selected.status].label}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                    <Clock className="w-3 h-3" /> {new Date(selected.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="mono-label mb-2 flex items-center gap-1.5"><Mail className="w-3 h-3" /> Email</p>
                    <a href={`mailto:${selected.email}`} className="text-xs text-zinc-200 break-all hover:text-luxury transition-colors">{selected.email}</a>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="mono-label mb-2 flex items-center gap-1.5"><Settings2 className="w-3 h-3" /> Scope</p>
                    <p className="text-xs text-zinc-200">{selected.service || 'Backend Architecture'}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <p className="mono-label mb-3">Message</p>
                    <p className="text-[12px] text-zinc-300 leading-[1.9] whitespace-pre-wrap">{selected.message}</p>
                  </div>
                </div>

                <div className="font-mono text-[9px] text-zinc-600 break-all">ID: {selected.id}</div>
              </div>

              <div className="p-5 border-t border-white/10 space-y-2.5 bg-[#060608]">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => void updateStatus(selected.id, 'read')}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl glass-pill font-mono text-[10px] text-zinc-300 hover:text-white transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" /> Mark read
                  </button>
                  <button
                    onClick={() => void updateStatus(selected.id, 'replied')}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl font-mono text-[10px] font-bold tracking-wide ${accent.buttonClass}`}
                  >
                    <Reply className="w-3.5 h-3.5" /> Mark replied
                  </button>
                </div>
                <a
                  href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.service || 'Your portfolio inquiry')}`}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-white/10 font-mono text-[10px] text-zinc-300 hover:text-white hover:border-white/25 transition-all"
                >
                  <Send className="w-3.5 h-3.5" /> Reply via email <ArrowUpRight className="w-3 h-3" />
                </a>
                <button
                  onClick={() => void deleteInquiry(selected.id)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 font-mono text-[10px] text-red-300/70 hover:text-red-300 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete inquiry
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
