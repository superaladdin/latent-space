'use client';

import ConceptDetailPage from '@/components/concepts/ConceptDetailPage';
import ConceptSidebar from '@/components/concepts/ConceptSidebar';
import { conceptMap } from '@/data/concepts';
import { conceptsFullMap } from '@/data/concepts-full';

interface Props { id: string }

export default function ConceptPageWrapper({ id }: Props) {
  const base = conceptMap.get(id);
  const full = conceptsFullMap.get(id);

  if (!base) return null;

  // If we have full data, use it
  if (full) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex gap-8 pt-8">
            {/* Main content */}
            <div className="flex-1 min-w-0">
              <ConceptDetailPage data={full} />
            </div>
            {/* Sidebar */}
            <div className="hidden lg:block w-64 flex-shrink-0 pt-28">
              <div className="sticky top-24">
                <ConceptSidebar conceptId={id} prerequisites={base.prerequisites} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Fallback: minimal page for concepts without full data
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F6F1' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 pt-28">
        <div className="text-center py-12">
          <p className="text-xl font-semibold mb-2" style={{ color: '#1a1a2e', fontFamily: 'var(--font-space-grotesk)' }}>
            {base.nameZh} ({base.nameEn})
          </p>
          <p className="mb-4" style={{ color: '#4a4a5a' }}>{base.definition}</p>
          <p className="text-sm" style={{ color: '#6366F1' }}>详细导读内容加载中…</p>
        </div>
      </div>
    </div>
  );
}
