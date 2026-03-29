import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { capsuleInputSchema } from '@/lib/validators';

async function getUser(session: any) {
  if (!session?.user?.email) return null;
  return prisma.user.findUnique({ where: { email: session.user.email } });
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const user = await getUser(session);
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  const entries = await prisma.capsuleEntry.findMany({
    where: { userId: user.id },
    orderBy: { unlockAt: 'asc' }
  });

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

  return NextResponse.json({ locked, unlocked, stats });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const user = await getUser(session);
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  const body = await request.json();
  const validation = capsuleInputSchema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json({ error: validation.error.flatten() }, { status: 400 });
  }

  const { title, content, unlockAt } = validation.data;
  const unlockDate = new Date(unlockAt);
  const entry = await prisma.capsuleEntry.create({
    data: {
      title,
      content,
      unlockAt: unlockDate,
      userId: user.id
    }
  });

  return NextResponse.json({ entry });
}
