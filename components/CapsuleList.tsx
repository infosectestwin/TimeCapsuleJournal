import CapsuleCard from './CapsuleCard';

interface LockEntry {
  id: string;
  title: string;
  writtenAt: string;
  unlockAt: string;
  countdown?: number;
  content?: string;
  isRead?: boolean;
}

interface CapsuleListProps {
  capsules: LockEntry[];
  locked?: boolean;
}

export default function CapsuleList({ capsules, locked }: CapsuleListProps) {
  if (capsules.length === 0) {
    return <p className="rounded-3xl bg-white p-6 text-slate-600 shadow-sm">No capsules found.</p>;
  }

  return (
    <div className="space-y-4">
      {capsules.map((capsule) => (
        <CapsuleCard
          key={capsule.id}
          id={capsule.id}
          title={capsule.title}
          writtenAt={capsule.writtenAt}
          unlockAt={capsule.unlockAt}
          countdown={capsule.countdown}
          content={capsule.content}
          isRead={capsule.isRead}
          locked={locked}
          href={!locked ? `/capsules/${capsule.id}` : undefined}
        />
      ))}
    </div>
  );
}
