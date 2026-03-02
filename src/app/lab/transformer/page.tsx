'use client';

import dynamic from 'next/dynamic';

const TransformerClient = dynamic(
  () => import('./TransformerClient'),
  { ssr: false, loading: () => (
    <div className="min-h-screen pt-16 flex items-center justify-center" style={{ backgroundColor: '#F8F6F1' }}>
      <p style={{ color: '#4a4a5a' }}>加载 Transformer 模拟器…</p>
    </div>
  )}
);

export default function TransformerPage() {
  return <TransformerClient />;
}
