'use client';

import { useState, type FormEvent } from 'react';

const presetDays = [
  { label: '30 days', value: 30 },
  { label: '70 days', value: 70 },
  { label: '6 months', value: 183 },
  { label: '1 year', value: 365 }
];

function buildDate(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export default function CreateCapsuleForm() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [unlockAt, setUnlockAt] = useState(() => buildDate(30));
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 5);
  const minDateValue = minDate.toISOString().slice(0, 10);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const response = await fetch('/api/capsules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content, unlockAt })
    });

    const result = await response.json();
    setIsSubmitting(false);

    if (!response.ok) {
      setMessage('Unable to save capsule. Check your values and try again.');
      return;
    }

    setTitle('');
    setContent('');
    // We keep the unlockAt choice as is for feedback, or we could reset it. 
    // The user said "it still showed initial default 30 days", 
    // likely because of setUnlockAt(buildDate(30)).
    
    setMessage(`Successfully saved! Your capsule will unlock on ${new Date(result.entry.unlockAt).toLocaleDateString()}.`);
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div>
        <label className="block text-sm font-medium text-slate-700">Title</label>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          placeholder="A note to future me"
          required
          minLength={3}
          maxLength={120}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Content</label>
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          className="mt-2 min-h-[180px] w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          placeholder="Write something honest, encouraging, or reflective."
          required
          minLength={10}
          maxLength={5000}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700">Unlock Date</label>
          <input
            type="date"
            value={unlockAt}
            min={minDateValue}
            onChange={(event) => setUnlockAt(event.target.value)}
            className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Quick Presets</label>
          <select
            onChange={(event) => {
              const value = parseInt(event.target.value);
              if (value > 0) setUnlockAt(buildDate(value));
            }}
            className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
          >
            <option value="0">Choose a preset...</option>
            {presetDays.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">Entries remain locked until the unlock date. The earliest unlock date is 5 days from now.</p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Saving…' : 'Save capsule'}
        </button>
      </div>
      {message ? <p className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">{message}</p> : null}
    </form>
  );
}
