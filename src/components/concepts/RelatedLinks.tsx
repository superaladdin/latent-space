"use client";

import Link from "next/link";
import { conceptMap, LAYER_COLORS } from "@/data/concepts";

interface ReadingLink {
  label: string;
  href: string;
  note?: string;
}

interface Props {
  relatedIds: string[];
  readings?: ReadingLink[];
}

export default function RelatedLinks({ relatedIds, readings = [] }: Props) {
  return (
    <div className="space-y-6">
      {relatedIds.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold mb-3" style={{ color: "#4a4a5a" }}>
            关联概念
          </h4>
          <div className="flex flex-wrap gap-2">
            {relatedIds.map((id) => {
              const concept = conceptMap.get(id);
              if (!concept) return null;
              const color = LAYER_COLORS[concept.layer];
              return (
                <Link
                  key={id}
                  href={`/concepts/${id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all hover:opacity-80 hover:scale-105"
                  style={{
                    backgroundColor: `${color}15`,
                    color,
                    border: `1px solid ${color}30`,
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  {concept.nameZh}
                  <span className="opacity-60 text-xs">({concept.nameEn})</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {readings.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold mb-3" style={{ color: "#4a4a5a" }}>
            延伸阅读
          </h4>
          <ul className="space-y-2">
            {readings.map((r, i) => (
              <li key={i}>
                <a
                  href={r.href}
                  target={r.href.startsWith("http") ? "_blank" : undefined}
                  rel={r.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-2 text-sm group"
                  style={{ color: "#6366F1" }}
                >
                  <span className="mt-1 flex-shrink-0">→</span>
                  <span>
                    <span className="group-hover:underline">{r.label}</span>
                    {r.note && (
                      <span className="ml-1.5 text-xs" style={{ color: "#4a4a5a" }}>
                        — {r.note}
                      </span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
