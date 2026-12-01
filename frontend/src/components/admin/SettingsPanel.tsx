import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, KeyRound, Loader2, Mail, Send, ShieldCheck, XCircle } from 'lucide-react';
import { useLuxuryTheme } from '../../hooks/useLuxuryTheme';
import { adminRequest } from './adminApi';

interface SmtpSettings {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  fromName: string;
  fromEmail: string;
  receiverEmail: string;
  pass: string;
  hasPass: boolean;
  passStoredInAdmin: boolean;
  configured: boolean;
}

const DEFAULT_SMTP: SmtpSettings = {
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  user: '',
  fromName: 'Muhammad Saad Concierge',
  fromEmail: '',
  receiverEmail: '',
  pass: '',
  hasPass: false,
  passStoredInAdmin: false,
  configured: false,
};

interface SettingsPanelProps {
  token: string | null;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ token }) => {
  const { accent } = useLuxuryTheme();
  const [smtp, setSmtp] = useState<SmtpSettings>(DEFAULT_SMTP);
  const [passInput, setPassInput] = useState('');
  const [clearPass, setClearPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [checking, setChecking] = useState<'verify' | 'test' | null>(null);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminRequest<{ smtp: SmtpSettings }>('/api/admin/settings', token);
      setSmtp({ ...DEFAULT_SMTP, ...data.smtp, pass: '' });
    } catch (e) {
      setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'Could not load settings.' });
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { void load(); }, [load]);

  const set = <K extends keyof SmtpSettings>(key: K, value: SmtpSettings[K]) => setSmtp((p) => ({ ...p, [key]: value }));

  const save = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const payload: Record<string, unknown> = {
        host: smtp.host,
        port: Number(smtp.port) || 587,
        secure: smtp.secure,
        user: smtp.user,
        fromName: smtp.fromName,
        fromEmail: smtp.fromEmail,
        receiverEmail: smtp.receiverEmail,
      };
      if (clearPass) payload.clearPass = true;
      else if (passInput.trim() !== '') payload.pass = passInput; // only send when user typed a new password

      const data = await adminRequest<{ smtp: SmtpSettings }>('/api/admin/settings/smtp', token, { method: 'PUT', body: JSON.stringify(payload) });
      setSmtp({ ...DEFAULT_SMTP, ...data.smtp, pass: '' });
      setPassInput('');
      setClearPass(false);
      setMsg({ kind: 'ok', text: 'SMTP settings saved.' });
    } catch (e) {
      setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'Could not save settings.' });
    } finally {
      setSaving(false);
    }
  };

  const verify = async () => {
    setChecking('verify');
    setMsg(null);
    try {
      const data = await adminRequest<{ message: string }>('/api/admin/settings/smtp/verify', token, { method: 'POST' });
      setMsg({ kind: 'ok', text: data.message || 'SMTP connection verified.' });
    } catch (e) {
      setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'SMTP verification failed.' });
    } finally {
      setChecking(null);
    }
  };

  const sendTest = async () => {
    setChecking('test');
    setMsg(null);
    try {
      const data = await adminRequest<{ message: string }>('/api/admin/settings/smtp/test', token, { method: 'POST', body: JSON.stringify({}) });
      setMsg({ kind: 'ok', text: data.message || 'Test email sent.' });
    } catch (e) {
      setMsg({ kind: 'err', text: e instanceof Error ? e.message : 'Failed to send test email.' });
    } finally {
      setChecking(null);
    }
  };

  if (loading) return <div className="py-12 text-center"><Loader2 className="w-5 h-5 animate-spin mx-auto text-zinc-500" /></div>;

  return (
    <div className="max-w-3xl space-y-6">
      <div className="luxury-card p-6 border-white/10">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div>
            <span className="eyebrow">Email delivery</span>
            <h2 className="display-font text-2xl mt-2">SMTP configuration</h2>
          </div>
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[9px] ${smtp.configured ? 'text-emerald-300 border-emerald-400/25 bg-emerald-400/10' : 'text-[#F5C26B] border-[#F5C26B]/25 bg-[#F5C26B]/10'}`}>
            {smtp.configured ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
            {smtp.configured ? 'Configured' : 'Not configured'}
          </span>
        </div>

        <p className="text-[11px] text-zinc-500 mb-5 leading-relaxed">
          Used for OTP verification emails and inquiry notifications. Settings saved here take priority; otherwise backend <code className="text-zinc-400">.env</code> values are used. Your SMTP password is stored securely server-side and is never shown again.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="SMTP host"><input className="field-luxury" value={smtp.host} onChange={(e) => set('host', e.target.value)} placeholder="smtp.gmail.com" /></Field>
          <Field label="Port"><input type="number" className="field-luxury" value={smtp.port} onChange={(e) => set('port', Number(e.target.value))} /></Field>
          <Field label="SMTP user / email"><input className="field-luxury" value={smtp.user} onChange={(e) => set('user', e.target.value)} placeholder="you@gmail.com" autoComplete="off" /></Field>
          <Field label="SMTP password / app password">
            <input type="password" className="field-luxury" value={passInput} onChange={(e) => setPassInput(e.target.value)} placeholder={smtp.hasPass ? '•••••••• (set — leave blank to keep)' : 'Enter SMTP password'} autoComplete="new-password" />
          </Field>
          <Field label="From name"><input className="field-luxury" value={smtp.fromName} onChange={(e) => set('fromName', e.target.value)} /></Field>
          <Field label="From email"><input className="field-luxury" value={smtp.fromEmail} onChange={(e) => set('fromEmail', e.target.value)} placeholder="defaults to SMTP user" /></Field>
          <Field label="Notifications receiver"><input className="field-luxury" value={smtp.receiverEmail} onChange={(e) => set('receiverEmail', e.target.value)} placeholder="where inquiries are sent" /></Field>
          <label className="flex items-center gap-2 text-xs text-zinc-300 sm:mt-6">
            <input type="checkbox" checked={smtp.secure} onChange={(e) => set('secure', e.target.checked)} className="accent-[#D4AF37]" />
            Use TLS/SSL (secure) — usually on for port 465
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-5">
          {smtp.hasPass && (
            <label className="flex items-center gap-2 text-[11px] text-zinc-400">
              <input type="checkbox" checked={clearPass} onChange={(e) => setClearPass(e.target.checked)} className="accent-red-400" />
              Clear saved password
            </label>
          )}
          <span className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-600">
            <KeyRound className="w-3 h-3" /> {smtp.hasPass ? (smtp.passStoredInAdmin ? 'Password stored in admin' : 'Password from backend .env') : 'No password set'}
          </span>
        </div>

        {msg && (
          <div className={`mt-4 flex items-start gap-2 px-4 py-3 rounded-xl border text-[11px] ${msg.kind === 'ok' ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300' : 'border-red-400/20 bg-red-400/5 text-red-300'}`}>
            {msg.kind === 'ok' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
            <span className="break-all">{msg.text}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-5 mt-5 border-t border-white/10">
          <button onClick={() => void verify()} disabled={checking !== null} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass-pill font-mono text-[10px] text-zinc-300 hover:text-white disabled:opacity-50">
            {checking === 'verify' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />} Verify connection
          </button>
          <button onClick={() => void sendTest()} disabled={checking !== null} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass-pill font-mono text-[10px] text-zinc-300 hover:text-white disabled:opacity-50">
            {checking === 'test' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />} Send test email
          </button>
          <button onClick={() => void save()} disabled={saving} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-mono text-[10px] font-bold tracking-wide disabled:opacity-50" style={{ background: accent.hex, color: '#0A0A0E' }}>
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Mail className="w-3.5 h-3.5" />} Save SMTP settings
          </button>
        </div>
      </div>
    </div>
  );
};

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <label className="block">
    <span className="mono-label mb-1.5 block">{label}</span>
    {children}
  </label>
);
