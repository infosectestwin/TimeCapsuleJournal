import { getServerSession } from 'next-auth/next';
import Link from 'next/link';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { formatDate } from '@/lib/time';
import CapsuleDetail from '@/components/CapsuleDetail';

interface CapsulePageProps {
  params: { id: string };
}

export default async function CapsulePage({ params }: CapsulePageProps) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return (
      <main className="min-h-screen bg-background px-6 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 shadow-lg">
          <h1 className="text-2xl font-semibold">Please sign in</h1>
          <p className="mt-4 text-slate-600">You must sign in with Google to view this capsule.</p>
          <Link href="/" className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 text-white">Back to home</Link>
        </div>
      </main>
    );
  }

  const user = session.user?.email
    ? await prisma.user.findUnique({ where: { email: session.user.email } })
    : null;

  const entry = await prisma.capsuleEntry.findUnique({ where: { id: params.id } });
  if (!user || !entry || entry.userId !== user.id) {
    return (
      <main className="min-h-screen bg-background px-6 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 shadow-lg">
          <h1 className="text-2xl font-semibold">Capsule not found</h1>
          <p className="mt-4 text-slate-600">This capsule does not exist or you do not have access.</p>
          <Link href="/dashboard" className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 text-white">Go back to dashboard</Link>
        </div>
      </main>
    );
  }

  const now = new Date();
  const unlocked = entry.unlockAt <= now;
  if (!unlocked) {
    return (
      <main className="min-h-screen bg-background px-6 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 shadow-lg">
          <h1 className="text-2xl font-semibold">Capsule locked</h1>
          <p className="mt-4 text-slate-600">This capsule unlocks on {formatDate(entry.unlockAt)}.</p>
          <Link href="/dashboard" className="mt-6 inline-flex rounded-full bg-accent px-5 py-3 text-white">Back to dashboard</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-6 py-10">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-muted">Unlocked Capsule</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950">{entry.title}</h1>
            <p className="mt-2 text-sm text-slate-500">Written {formatDate(entry.writtenAt)} · unlocked {formatDate(entry.unlockAt)}</p>
          </div>
          <Link href="/dashboard" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            Back to dashboard
          </Link>
        </div>
        <CapsuleDetail
          id={entry.id}
          title={entry.title}
          content={entry.content}
          writtenAt={entry.writtenAt.toISOString()}
          unlockAt={entry.unlockAt.toISOString()}
          isRead={entry.isRead}
        />
      </div>
    </main>
  );
}
