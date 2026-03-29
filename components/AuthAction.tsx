'use client';

import { useSession, signIn, signOut } from 'next-auth/react';

export default function AuthAction() {
  const { data: session } = useSession();

  if (!session) {
    return (
      <button
        type="button"
        onClick={() => {
          console.log('Sign-in button clicked');
          signIn('google', { callbackUrl: '/dashboard' });
        }}
        className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600 shadow-md active:scale-95"
      >
        Sign in
      </button>
    );
  }

  const userDisplayName = session.user?.name || session.user?.email || 'User';

  return (
    <div className="flex items-center gap-2">
      <div className="hidden sm:block">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Signed in as</p>
        <p className="max-w-[120px] truncate text-sm font-semibold text-slate-900 dark:text-white">
          {userDisplayName}
        </p>
      </div>
      <button
        type="button"
        title="Sign out"
        onClick={() => signOut({ callbackUrl: '/' })}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 active:scale-95"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      </button>
    </div>
  );
}
