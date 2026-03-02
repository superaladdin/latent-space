'use client';

import dynamic from 'next/dynamic';

const GradientClient = dynamic(
  () => import('./GradientClient'),
  { ssr: false, loading: () => (
    <div className="min-h-screen pt-16 flex items-center justify-center" style={{ backgroundColor: '#F8F6F1' }}>
      <p style={{ color: '#4a4a5a' }}>加载梯度下降可视化…</p>
    </div>
  )}
);

export default function GradientPage() {
  return <GradientClient />;
}
