'use client';

import dynamic from 'next/dynamic';

const BuildClient = dynamic(
  () => import('./BuildClient'),
  { ssr: false, loading: () => (
    <div className="min-h-screen pt-16 flex items-center justify-center" style={{ backgroundColor: '#F8F6F1' }}>
      <p style={{ color: '#4a4a5a' }}>加载架构拆解器…</p>
    </div>
  )}
);

export default function BuildPage() {
  return <BuildClient />;
}
