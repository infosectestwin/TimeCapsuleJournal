import Link from 'next/link';
import { formatDate, formatCountdown } from '@/lib/time';

interface CapsuleCardProps {
  id: string;
  title: string;
  writtenAt: string;
  unlockAt: string;
  countdown?: number;
  content?: string;
  isRead?: boolean;
  locked?: boolean;
  href?: string;
}

export default function CapsuleCard({ title, writtenAt, unlockAt, countdown, content, isRead, locked, href }: CapsuleCardProps) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">{locked ? title : <Link href={href ?? '#'} className="hover:text-accent">{title}</Link>}</h3>
          <p className="mt-1 text-sm text-slate-500">Written {formatDate(writtenAt)}</p>
        </div>
        <span className="rounded-full bg-accentSoft px-3 py-1 text-xs font-semibold text-accent">
          {locked ? 'Locked' : 'Unlocked'}
        </span>
      </div>
      <div className="mt-4 space-y-3">
        <p className="text-sm text-slate-500">Unlocks {formatDate(unlockAt)}</p>
        {locked ? (
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
            Unlocks in {countdown ? formatCountdown(countdown) : 'a few days'}
          </div>
        ) : (
          <div className="space-y-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
            {content ? <p>{content}</p> : <p className="italic text-slate-400">Content hidden until unlock date.</p>}
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-slate-600">{content ? 'Click the title to open the full capsule.' : ''}</span>
              {isRead === false ? <span className="inline-flex rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700">New</span> : null}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
