'use client';

import dynamic from 'next/dynamic';

const TrackerClient = dynamic(
  () => import('./TrackerClient'),
  { ssr: false, loading: () => (
    <div className="min-h-screen pt-16 flex items-center justify-center" style={{ backgroundColor: '#F8F6F1' }}>
      <p style={{ color: '#4a4a5a' }}>加载学习追踪…</p>
    </div>
  )}
);

export default function TrackerPage() {
  return <TrackerClient />;
}
