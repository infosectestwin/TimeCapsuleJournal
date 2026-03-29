import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user?.email ?? '' } });
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  const total = await prisma.capsuleEntry.count({ where: { userId: user.id } });
  const waiting = await prisma.capsuleEntry.count({
    where: { userId: user.id, unlockAt: { gt: new Date() } }
  });
  const unlocked = await prisma.capsuleEntry.count({
    where: { userId: user.id, unlockAt: { lte: new Date() } }
  });
  const nextUnlockEntry = await prisma.capsuleEntry.findFirst({
    where: { userId: user.id, unlockAt: { gt: new Date() } },
    orderBy: { unlockAt: 'asc' }
  });

  return NextResponse.json({ total, waiting, unlocked, nextUnlock: nextUnlockEntry?.unlockAt ?? null });
}
