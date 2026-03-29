import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

async function getUser(session: any) {
  if (!session?.user?.email) return null;
  return prisma.user.findUnique({ where: { email: session.user.email } });
}

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const user = await getUser(session);
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  const entry = await prisma.capsuleEntry.findUnique({
    where: { id: params.id }
  });

  if (!entry || entry.userId !== user.id) {
    return NextResponse.json({ error: 'Capsule not found' }, { status: 404 });
  }

  const now = new Date();
  const unlocked = entry.unlockAt <= now;

  return NextResponse.json({
    id: entry.id,
    title: entry.title,
    writtenAt: entry.writtenAt,
    unlockAt: entry.unlockAt,
    isRead: entry.isRead,
    locked: !unlocked,
    content: unlocked ? entry.content : null
  });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const user = await getUser(session);
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  const entry = await prisma.capsuleEntry.findUnique({ where: { id: params.id } });
  if (!entry || entry.userId !== user.id) {
    return NextResponse.json({ error: 'Capsule not found' }, { status: 404 });
  }

  if (entry.unlockAt > new Date()) {
    return NextResponse.json({ error: 'Capsule is still locked' }, { status: 400 });
  }

  if (entry.isRead) {
    return NextResponse.json({ entry });
  }

  const updated = await prisma.capsuleEntry.update({
    where: { id: params.id },
    data: { isRead: true }
  });

  return NextResponse.json({ entry: updated });
}
