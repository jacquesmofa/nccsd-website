import { useState } from 'react';
import { canSend, sendForm } from '../lib/forms';

type Labels = { name: string; email: string; phone: string; message: string; send: string; sending?: string; sent: string; sentEmailApp?: string; unavailable?: string };

/** Accessible form with a honeypot. Sends via Web3Forms, else opens the visitor's email app. */
export default function ContactForm({
  labels,
  subject,
  choices,
  choiceLabel,
  dark = false,
}: {
  labels: Labels;
  subject: string;
  choices?: string[];
  choiceLabel?: string;
  dark?: boolean;
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'email' | 'error'>('idle');
  const [error, setError] = useState('');
  const field = `w-full border-2 px-4 py-3 outline-none transition-colors ${dark ? 'border-white/20 bg-white/5 text-white placeholder:text-white/40 focus:border-pitch-glow' : 'border-ink/15 bg-white focus:border-pitch'}`;
  const label = `mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] ${dark ? 'text-white/70' : 'text-smoke'}`;

  if (!canSend) return <p className={dark ? 'text-white/80' : 'text-smoke'}>{labels.unavailable}</p>;
  if (state === 'sent' || state === 'email')
    return (
      <p role="status" className={`border-l-4 border-pitch p-5 text-lg ${dark ? 'bg-white/5 text-white' : 'bg-white'}`}>
        {state === 'sent' ? labels.sent : labels.sentEmailApp || labels.sent}
      </p>
    );

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setState('sending');
        const form = e.currentTarget;
        const chosen = new FormData(form).get('topic');
        const r = await sendForm(form, chosen ? `${subject}: ${chosen}` : subject);
        if (r.ok) setState(r.via === 'web3forms' ? 'sent' : 'email');
        else {
          setError(r.error);
          setState('error');
        }
      }}
    >
      <div>
        <label htmlFor="f-name" className={label}>{labels.name}</label>
        <input id="f-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="f-email" className={label}>{labels.email}</label>
        <input id="f-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="f-phone" className={label}>{labels.phone}</label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      {choices && choices.length > 0 && (
        <div>
          <label htmlFor="f-topic" className={label}>{choiceLabel}</label>
          <select id="f-topic" name="topic" className={field}>
            {choices.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className={label}>{labels.message}</label>
        <textarea id="f-message" name="message" rows={5} required className={field} />
      </div>
      <input type="checkbox" name="botcheck" tabIndex={-1} className="hidden" aria-hidden="true" />
      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === 'sending'} className="btn-flare disabled:opacity-60">
          {state === 'sending' ? labels.sending || labels.send : labels.send} <i className="ri-send-plane-2-line" aria-hidden="true" />
        </button>
        {state === 'error' && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
      </div>
    </form>
  );
}
