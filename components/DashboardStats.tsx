import { formatDate } from '@/lib/time';

interface DashboardStatsProps {
  stats: {
    total: number;
    waiting: number;
    unlocked: number;
    nextUnlock: string | null;
  };
}

export default function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <section className="grid gap-4 md:grid-cols-4">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-muted">Total capsules</p>
        <p className="mt-4 text-3xl font-semibold text-slate-950">{stats.total}</p>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-muted">Waiting to unlock</p>
        <p className="mt-4 text-3xl font-semibold text-slate-950">{stats.waiting}</p>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-muted">Unlocked</p>
        <p className="mt-4 text-3xl font-semibold text-slate-950">{stats.unlocked}</p>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-muted">Next unlock</p>
        <p className="mt-4 text-lg font-medium text-slate-900">
          {stats.nextUnlock ? formatDate(stats.nextUnlock) : 'No upcoming unlocks'}
        </p>
      </div>
    </section>
  );
}
