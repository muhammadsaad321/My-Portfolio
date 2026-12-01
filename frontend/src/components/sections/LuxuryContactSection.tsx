import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { useLuxuryTheme } from '../../hooks/useLuxuryTheme';
import { SectionHeading } from '../ui/SectionHeading';
import { apiUrl } from '../../lib/apiBase';
import {
  Mail,
  Copy,
  Check,
  Send,
  KeyRound,
  ShieldCheck,
  MapPin,
  Clock,
  ArrowRight,
  AlertCircle
} from 'lucide-react';

export const LuxuryContactSection: React.FC = () => {
  const { accent } = useLuxuryTheme();
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Enterprise API Architecture');
  const [message, setMessage] = useState('');

  // 2-Step OTP Flow State
  const [step, setStep] = useState<1 | 2>(1);
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Step 1: Request 6-digit OTP
  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatusMessage({ type: 'error', text: 'Please fill out all required fields.' });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const res = await fetch(apiUrl('/api/contact/send-otp'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to dispatch verification code.');
      }

      setStep(2);
      setStatusMessage({
        type: 'info',
        text: data.devOtp
          ? `[Dev Mode] 6-digit verification code: ${data.devOtp}`
          : 'Verification code sent to your email. Please check your inbox.',
      });
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Error communicating with backend.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Step 2: Verify OTP and Dispatch Message
  const handleVerifyAndSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) {
      setStatusMessage({ type: 'error', text: 'Please enter the valid 6-digit code.' });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const res = await fetch(apiUrl('/api/contact/verify'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, service, message, otp }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Verification failed.');
      }

      setStatusMessage({
        type: 'success',
        text: 'Inquiry successfully verified and sent to Muhammad Saad! He will respond shortly.',
      });

      // Reset
      setName('');
      setEmail('');
      setMessage('');
      setOtp('');
      setStep(1);
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Verification error.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-28 px-4 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        index="06"
        eyebrow="Direct Engagement"
        title={<>Initiate an <span className="display-italic">architectural consultation.</span></>}
        description="Available for senior backend contracts, architecture consultancies and high-impact full-time roles."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Card: Direct Contact & Guarantees (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 luxury-card p-6 md:p-8 flex flex-col justify-between"
        >
          <div>
            <span className="eyebrow mb-4">Direct Communication</span>
            <h3 className="display-font text-3xl text-[#F5F1E8] leading-tight mb-4">
              Get in touch <span className="display-italic">directly.</span>
            </h3>
            <p className="text-xs text-zinc-400 leading-[1.8] font-light mb-6">
              Skip the queue or send your specifications directly. Every inquiry receives a thorough response within 24 hours.
            </p>

            {/* Email Box with Copy Button */}
            <div className="p-4 rounded-xl bg-[#060608] border border-white/5 flex items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5 truncate">
                <Mail className="w-4 h-4 text-luxury shrink-0" />
                <span className="text-xs font-mono text-zinc-200 truncate">
                  {PORTFOLIO_DATA.personal.email}
                </span>
              </div>
              <button
                onClick={copyEmail}
                className="p-2 rounded-lg bg-[#14141A] text-zinc-400 hover:text-white transition-colors"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Availability details */}
            <div className="space-y-3 text-xs font-mono text-zinc-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-luxury" />
                <span>Karachi, Sindh, Pakistan (UTC+5)</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-luxury" />
                <span>Response Time: &lt; 24 Hours</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Strict Non-Disclosure (NDA) Respected</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/5 text-[11px] font-mono text-zinc-500">
            Open for Remote Global Engagements & High-Volume Sprints
          </div>
        </motion.div>

        {/* Right Card: 2-Step OTP Verification Concierge Form (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-7 luxury-card p-6 md:p-8"
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
            <span className="text-xs font-mono text-zinc-400 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-luxury" />
              {step === 1 ? 'STEP 1: INQUIRY DETAILS' : 'STEP 2: 6-DIGIT EMAIL VERIFICATION'}
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#181820] text-zinc-400">
              {step === 1 ? '1 / 2' : '2 / 2'}
            </span>
          </div>

          {/* Feedback Status Alert */}
          {statusMessage && (
            <div
              className={`p-3.5 rounded-xl mb-6 text-xs font-mono flex items-start gap-2.5 ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : statusMessage.type === 'error'
                  ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  : 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
              }`}
            >
              {statusMessage.type === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <Check className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span className="leading-relaxed">{statusMessage.text}</span>
            </div>
          )}

          {/* Step 1: Name, Email, Service, Message */}
          {step === 1 && (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block mono-label mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alexander Vance"
                    className="field-luxury"
                  />
                </div>

                <div>
                  <label className="block mono-label mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alexander@company.com"
                    className="field-luxury"
                  />
                </div>
              </div>

              <div>
                <label className="block mono-label mb-2">
                  Architectural Scope / Engagement Focus
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="field-luxury appearance-none"
                >
                  <option value="Enterprise API Architecture">Enterprise API Architecture (.NET / Laravel)</option>
                  <option value="Payment Gateway & Fintech Integration">Payment Gateway & Fintech Integration</option>
                  <option value="Database Optimization & Caching">Database Optimization & Redis Caching</option>
                  <option value="Full-Time Senior Backend Role">Full-Time Senior Backend Role</option>
                </select>
              </div>

              <div>
                <label className="block mono-label mb-2">
                  Project Outline / Architecture Requirements *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Outline the scope, transaction volumes, tech stack requirements, or role specifications..."
                  className="field-luxury resize-none leading-relaxed"
                />
              </div>

              <div className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className={`shimmer-btn w-full py-3.5 rounded-xl font-bold text-xs tracking-wider transition-all duration-300 shadow-xl flex items-center justify-center gap-2 ${accent.buttonClass}`}
                >
                  <span>{isSubmitting ? 'Requesting Code...' : 'Proceed to Security Verification'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </form>
          )}

          {/* Step 2: 6-Digit OTP Verification Box */}
          {step === 2 && (
            <form onSubmit={handleVerifyAndSubmit} className="space-y-6">
              <div className="p-4 rounded-xl bg-[#060608] border border-white/5 text-center">
                <span className="text-xs font-mono text-zinc-400 block mb-1">
                  A 6-digit confirmation code was dispatched to:
                </span>
                <span className="text-xs font-mono text-white font-bold block mb-4">
                  {email}
                </span>

                <div className="max-w-xs mx-auto">
                  <label className="block text-[11px] font-mono text-zinc-500 uppercase tracking-widest mb-2">
                    Enter 6-Digit OTP
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    placeholder="••••••"
                    className="field-luxury text-center text-2xl font-mono font-bold tracking-[0.45em] py-4 text-luxury"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3.5 rounded-xl bg-[#14141A] text-zinc-400 hover:text-white border border-white/5 text-xs font-mono"
                >
                  Back
                </button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting || otp.length !== 6}
                  className={`shimmer-btn w-2/3 py-3.5 rounded-xl font-bold text-xs tracking-wider transition-all duration-300 shadow-xl flex items-center justify-center gap-2 ${accent.buttonClass}`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Verifying...' : 'Verify & Send Message'}</span>
                </motion.button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
