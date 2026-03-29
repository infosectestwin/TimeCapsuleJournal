import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import Link from 'next/link';
import CreateCapsuleForm from '../../../components/CreateCapsuleForm';

export default async function NewCapsulePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <main className="min-h-screen bg-background px-6 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 shadow-lg">
          <h1 className="text-2xl font-semibold">Please sign in</h1>
          <p className="mt-4 text-slate-600">You must sign in with Google to create a time capsule.</p>
          <Link href="/" className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 text-white">Back to home</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <Link href="/dashboard" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-accent">
            <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to dashboard
          </Link>
        </div>
        <div className="rounded-3xl bg-white p-10 shadow-xl">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-muted">New Time Capsule</p>
            <h1 className="text-3xl font-semibold text-slate-950">Write to your future self</h1>
            <p className="text-slate-600">Choose a date at least 5 days from now, then return later to read what you wrote.</p>
          </div>
          <div className="mt-10">
            <CreateCapsuleForm />
          </div>
        </div>
      </div>
    </main>
  );
}
