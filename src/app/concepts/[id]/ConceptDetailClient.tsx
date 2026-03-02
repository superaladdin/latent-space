"use client";

import ConceptOverview from "@/components/concepts/ConceptOverview";
import { vectorDetail } from "@/data/concept-details/vector";
import { embeddingDetail } from "@/data/concept-details/embedding";
import { selfAttentionDetail } from "@/data/concept-details/self-attention";
import { transformerBlockDetail } from "@/data/concept-details/transformer-block";
import { rlhfDetail } from "@/data/concept-details/rlhf";

const CONCEPT_DETAILS: Record<string, {
  id: string;
  nameZh: string;
  nameEn: string;
  layer: 1 | 2 | 3 | 4 | 5;
  definition: string;
  sections: { title: string; content: React.ReactNode }[];
}> = {
  vector: vectorDetail,
  embedding: embeddingDetail,
  "self-attention": selfAttentionDetail,
  "transformer-block": transformerBlockDetail,
  rlhf: rlhfDetail,
};

interface Props {
  id: string;
}

export default function ConceptDetailClient({ id }: Props) {
  const detail = CONCEPT_DETAILS[id];

  if (!detail) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center" style={{ backgroundColor: "#F8F6F1" }}>
        <div className="text-center">
          <p className="text-xl font-semibold mb-2" style={{ color: "#1a1a2e" }}>
            详情页开发中
          </p>
          <p style={{ color: "#4a4a5a" }}>该概念的详细解读将在 Phase 2 发布</p>
          <a href="/concepts" className="mt-4 inline-block text-sm" style={{ color: "#6366F1" }}>
            ← 返回概念列表
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFFFFF" }}>
      <ConceptOverview
        id={detail.id}
        nameZh={detail.nameZh}
        nameEn={detail.nameEn}
        layer={detail.layer}
        definition={detail.definition}
        sections={detail.sections}
      />
    </div>
  );
}
