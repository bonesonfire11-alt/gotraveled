'use client';

import { useState } from 'react';
import { FaBell, FaCheckCircle } from 'react-icons/fa';

// Inline deal-capture box for destination pages — collects emails of visitors
// who want price-drop alerts for a specific destination.
const DealAlert = ({ destination }: { destination: string }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'deal-alert', data: { email, destination } }),
      });
      setStatus(res.ok ? 'done' : 'error');
      if (res.ok) setEmail('');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div className="flex items-center gap-3 text-white/90">
        <FaCheckCircle className="text-accent text-xl shrink-0" />
        <span>You&apos;re on the list — we&apos;ll email you when {destination} fares drop.</span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <FaBell className="text-accent text-lg" />
        <h3 className="font-display text-xl font-semibold text-white">Get {destination} price drops</h3>
      </div>
      <p className="text-white/60 text-sm mb-4">
        One email when fares to {destination} drop below their usual range. No spam.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/15 text-white placeholder-white/40 focus:outline-none focus:border-accent/60 focus:bg-white/15 transition-all text-sm"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="bg-accent text-ink px-6 py-3 rounded-full font-semibold text-sm hover:bg-white transition-colors disabled:opacity-60 whitespace-nowrap"
        >
          {status === 'sending' ? 'Joining...' : 'Alert me'}
        </button>
      </form>
      {status === 'error' && (
        <p className="text-red-300 text-xs mt-2">Something went wrong — please try again.</p>
      )}
    </div>
  );
};

export default DealAlert;
