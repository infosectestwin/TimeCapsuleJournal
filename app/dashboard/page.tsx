import { getServerSession } from 'next-auth/next';
import Link from 'next/link';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import DashboardStats from '@/components/DashboardStats';
import CapsuleList from '@/components/CapsuleList';
import AuthAction from '@/components/AuthAction';
import DarkModeToggle from '@/components/DarkModeToggle';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.email) {
    return (
      <main className="min-h-screen bg-background px-6 py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 shadow-lg dark:bg-slate-900">
          <h1 className="text-2xl font-semibold dark:text-white">Please sign in</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400">You must sign in with Google to view your time capsules.</p>
          <Link href="/" className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 text-white">Back to home</Link>
        </div>
      </main>
    );
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { capsules: { orderBy: { unlockAt: 'asc' } } }
  });

  if (!user) {
    return (
      <main className="min-h-screen bg-background px-6 py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 shadow-lg dark:bg-slate-900">
          <h1 className="text-2xl font-semibold dark:text-white">User not found</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400">We couldn't find your account in our database.</p>
          <AuthAction />
        </div>
      </main>
    );
  }

  const entries = user.capsules;
  const now = new Date();
  
  const locked = entries.filter((entry) => entry.unlockAt > now).map((entry) => ({
    id: entry.id,
    title: entry.title,
    writtenAt: entry.writtenAt,
    unlockAt: entry.unlockAt,
    countdown: Math.max(0, Math.round((entry.unlockAt.getTime() - now.getTime()) / 86400000))
  }));

  const unlocked = entries.filter((entry) => entry.unlockAt <= now).map((entry) => ({
    id: entry.id,
    title: entry.title,
    content: entry.content,
    writtenAt: entry.writtenAt,
    unlockAt: entry.unlockAt,
    isRead: entry.isRead
  }));

  const stats = {
    total: entries.length,
    waiting: locked.length,
    unlocked: unlocked.length,
    nextUnlock: locked.length > 0 ? locked[0].unlockAt : null
  };

  return (
    <main className="min-h-screen bg-background dark:bg-slate-950 transition-colors duration-300">
      <nav className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-white/30 dark:bg-slate-950/30 border-b border-slate-200 dark:border-slate-800">
        <Link href="/" className="text-lg font-bold tracking-tight text-accent">TCJ</Link>
        <div className="flex items-center gap-3">
          <DarkModeToggle />
          <AuthAction />
        </div>
      </nav>
      
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-10">
        <header className="mb-10 flex flex-col gap-6 rounded-3xl bg-white p-6 sm:p-10 shadow-lg dark:bg-slate-900 border border-slate-100 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.3em] text-muted font-bold">Dashboard</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950 dark:text-white leading-tight">Your future journal</h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">Locked entries stay hidden until their unlock date. Return later for a calm, personal review.</p>
          </div>
          <div className="flex shrink-0">
            <Link href="/capsules/new" className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-sm font-bold text-white shadow-lg shadow-accent/25 transition hover:bg-indigo-600 active:scale-95">
              Write a new capsule
            </Link>
          </div>
        </header>

        <DashboardStats stats={stats} />

        <section className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-950">Locked Capsules</h2>
            <CapsuleList capsules={locked} locked />
          </div>
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-950">Unlocked Capsules</h2>
            <CapsuleList capsules={unlocked} />
          </div>
        </section>
      </div>
    </main>
  );
}
