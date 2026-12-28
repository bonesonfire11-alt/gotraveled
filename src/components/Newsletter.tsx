'use client';

import { useState } from 'react';
import { FaPaperPlane, FaCheckCircle } from 'react-icons/fa';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'newsletter', data: { email } }),
      });
      setStatus(res.ok ? 'done' : 'error');
      if (res.ok) setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="container-custom text-center text-white">
      <p className="eyebrow !text-accent mb-4">Deals in your inbox</p>
      <h2 className="text-3xl md:text-5xl font-semibold font-display mb-4 max-w-2xl mx-auto leading-tight">
        The best fares sell out in hours, not days.
      </h2>
      <p className="text-lg text-white/60 mb-10 max-w-xl mx-auto font-light">
        One short email when we find genuinely good deals. No spam, ever.
      </p>

      {status === 'done' ? (
        <div className="flex items-center justify-center gap-3 text-lg text-white/90">
          <FaCheckCircle className="text-accent text-2xl" />
          <span>You&apos;re in. Watch your inbox for the next deal drop.</span>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto flex gap-3"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/15 text-white placeholder-white/40 focus:outline-none focus:border-accent/60 focus:bg-white/15 transition-all"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="bg-accent text-ink px-7 py-4 rounded-full font-semibold hover:bg-white transition-colors flex items-center gap-2 disabled:opacity-60"
          >
            <FaPaperPlane />
            <span className="hidden sm:inline">{status === 'sending' ? 'Joining...' : 'Subscribe'}</span>
          </button>
        </form>
      )}
    </div>
  );
};

export default Newsletter;
