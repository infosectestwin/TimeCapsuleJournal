'use client';

import { useEffect, useState } from 'react';
import { formatDate } from '@/lib/time';

interface CapsuleDetailProps {
  id: string;
  title: string;
  content: string;
  writtenAt: string;
  unlockAt: string;
  isRead: boolean;
}

export default function CapsuleDetail({ id, content, writtenAt, unlockAt, isRead }: CapsuleDetailProps) {
  const [read, setRead] = useState(isRead);

  useEffect(() => {
    if (read) return;

    fetch(`/api/capsules/${id}`, {
      method: 'PATCH'
    })
      .then((response) => response.ok && setRead(true))
      .catch(() => undefined);
  }, [id, read]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-slate-50 p-6 text-slate-700 shadow-sm">
        <p className="text-sm text-slate-500">Written {formatDate(writtenAt)}</p>
        <p className="mt-2 text-sm text-slate-500">Unlocked {formatDate(unlockAt)}</p>
        {!read ? <span className="mt-4 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">New</span> : null}
      </div>
      <div className="prose prose-slate max-w-none rounded-3xl bg-white p-8 text-slate-900 shadow-sm">
        <p>{content}</p>
      </div>
    </div>
  );
}
