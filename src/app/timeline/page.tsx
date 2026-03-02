'use client';

import dynamic from 'next/dynamic';

const TimelineClient = dynamic(
  () => import('./TimelineClient'),
  { ssr: false, loading: () => (
    <div className="min-h-screen pt-16 flex items-center justify-center" style={{ backgroundColor: '#F8F6F1' }}>
      <p style={{ color: '#4a4a5a' }}>加载 AI 时间线…</p>
    </div>
  )}
);

export default function TimelinePage() {
  return <TimelineClient />;
}
