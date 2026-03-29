import Link from 'next/link';
import AuthAction from '@/components/AuthAction';
import DarkModeToggle from '@/components/DarkModeToggle';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      <nav className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-white/30 dark:bg-slate-950/30 border-b border-slate-200 dark:border-slate-800">
        <div className="text-lg font-bold tracking-tight text-accent">TCJ</div>
        <div className="flex items-center gap-3">
          <DarkModeToggle />
          <AuthAction />
        </div>
      </nav>
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-20 text-center">
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 sm:p-12 shadow-xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90">
          <p className="text-sm uppercase tracking-[0.35em] text-muted">Time Capsule Journal</p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Write today for a better future self.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400">
            Create locked journal capsules, choose when they unlock, and return later to read your own words.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-base font-semibold text-white transition hover:bg-indigo-600">
              Go to my capsules
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
