"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as d3 from "d3";
import { concepts, LAYER_COLORS, LAYER_NAMES, CORE_CONCEPT_IDS, Concept } from "@/data/concepts";
import ConceptCard from "./ConceptCard";

interface NodeDatum extends d3.SimulationNodeDatum {
  id: string;
  concept: Concept;
}

interface LinkDatum extends d3.SimulationLinkDatum<NodeDatum> {
  source: NodeDatum | string;
  target: NodeDatum | string;
}

export default function ConceptGraph() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedConcept, setSelectedConcept] = useState<Concept | null>(null);
  const [cardPos, setCardPos] = useState({ x: 0, y: 0 });
  const [activeLayer, setActiveLayer] = useState<number | null>(null);
  const simRef = useRef<d3.Simulation<NodeDatum, LinkDatum> | null>(null);

  const handleNodeClick = useCallback(
    (concept: Concept, x: number, y: number) => {
      setSelectedConcept(concept);
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      // clamp card inside container
      const cx = Math.min(x + 16, rect.width - 280);
      const cy = Math.min(y - 20, rect.height - 220);
      setCardPos({ x: Math.max(8, cx), y: Math.max(8, cy) });
    },
    []
  );

  useEffect(() => {
    const svg = svgRef.current;
    const container = containerRef.current;
    if (!svg || !container) return;

    const W = container.clientWidth || 900;
    const H = container.clientHeight || 650;

    d3.select(svg).selectAll("*").remove();

    const root = d3
      .select(svg)
      .attr("width", W)
      .attr("height", H)
      .attr("viewBox", `0 0 ${W} ${H}`);

    // Zoom / pan
    const g = root.append("g");
    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.3, 3])
      .on("zoom", (e) => g.attr("transform", e.transform));
    root.call(zoom);

    // Arrow marker
    root
      .append("defs")
      .append("marker")
      .attr("id", "arrow")
      .attr("viewBox", "0 -4 8 8")
      .attr("refX", 18)
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-4L8,0L0,4")
      .attr("fill", "#6366F1")
      .attr("opacity", 0.5);

    // Build nodes and links
    const nodes: NodeDatum[] = concepts.map((c) => ({ id: c.id, concept: c }));
    const links: LinkDatum[] = [];
    concepts.forEach((c) => {
      c.prerequisites.forEach((prereqId) => {
        links.push({ source: prereqId, target: c.id });
      });
    });

    // Force simulation
    const sim = d3
      .forceSimulation<NodeDatum>(nodes)
      .force(
        "link",
        d3
          .forceLink<NodeDatum, LinkDatum>(links)
          .id((d) => d.id)
          .distance(90)
          .strength(0.5)
      )
      .force("charge", d3.forceManyBody().strength(-280))
      .force("center", d3.forceCenter(W / 2, H / 2))
      .force(
        "layer",
        d3.forceY<NodeDatum>((d) => {
          const layerPositions: Record<number, number> = {
            1: H * 0.15,
            2: H * 0.33,
            3: H * 0.52,
            4: H * 0.70,
            5: H * 0.88,
          };
          return layerPositions[d.concept.layer] ?? H / 2;
        }).strength(0.4)
      )
      .force("collision", d3.forceCollide<NodeDatum>((d) => nodeRadius(d) + 8));

    simRef.current = sim;

    // Draw links
    const linkSel = g
      .append("g")
      .selectAll<SVGLineElement, LinkDatum>("line")
      .data(links)
      .join("line")
      .attr("stroke", "#6366F1")
      .attr("stroke-opacity", 0.25)
      .attr("stroke-width", 1.5)
      .attr("marker-end", "url(#arrow)");

    // Draw nodes
    const nodeSel = g
      .append("g")
      .selectAll<SVGGElement, NodeDatum>("g")
      .data(nodes)
      .join("g")
      .attr("cursor", "pointer")
      .call(
        d3
          .drag<SVGGElement, NodeDatum>()
          .on("start", (event, d) => {
            if (!event.active) sim.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on("drag", (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on("end", (event, d) => {
            if (!event.active) sim.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      )
      .on("click", (event, d) => {
        event.stopPropagation();
        const svgRect = svg.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        const offsetX = event.clientX - containerRect.left;
        const offsetY = event.clientY - containerRect.top;
        handleNodeClick(d.concept, offsetX, offsetY);
      });

    // Glow circle
    nodeSel
      .append("circle")
      .attr("r", (d) => nodeRadius(d) + 6)
      .attr("fill", (d) => LAYER_COLORS[d.concept.layer])
      .attr("opacity", 0.15);

    // Main circle
    nodeSel
      .append("circle")
      .attr("r", nodeRadius)
      .attr("fill", (d) => LAYER_COLORS[d.concept.layer])
      .attr("stroke", "white")
      .attr("stroke-width", 1.5)
      .attr("opacity", (d) =>
        activeLayer === null || d.concept.layer === activeLayer ? 1 : 0.2
      );

    // Label
    nodeSel
      .append("text")
      .text((d) => d.concept.nameZh)
      .attr("text-anchor", "middle")
      .attr("dy", (d) => nodeRadius(d) + 14)
      .attr("font-size", (d) => (CORE_CONCEPT_IDS.has(d.id) ? "11px" : "9.5px"))
      .attr("font-family", "var(--font-inter), sans-serif")
      .attr("fill", "#1a1a2e")
      .attr("font-weight", (d) => (CORE_CONCEPT_IDS.has(d.id) ? "600" : "400"))
      .attr("opacity", (d) =>
        activeLayer === null || d.concept.layer === activeLayer ? 1 : 0.2
      );

    // Tick
    sim.on("tick", () => {
      linkSel
        .attr("x1", (d) => (d.source as NodeDatum).x ?? 0)
        .attr("y1", (d) => (d.source as NodeDatum).y ?? 0)
        .attr("x2", (d) => (d.target as NodeDatum).x ?? 0)
        .attr("y2", (d) => (d.target as NodeDatum).y ?? 0);

      nodeSel.attr("transform", (d) => `translate(${d.x ?? 0},${d.y ?? 0})`);
    });

    // Click background to deselect
    root.on("click", () => setSelectedConcept(null));

    return () => {
      sim.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeLayer]);

  function nodeRadius(d: NodeDatum): number {
    if (CORE_CONCEPT_IDS.has(d.id)) return 16;
    return 10;
  }

  return (
    <div className="relative w-full h-full" ref={containerRef}>
      {/* Legend */}
      <div
        className="absolute top-4 left-4 z-20 rounded-xl p-3 text-xs space-y-1.5"
        style={{
          backgroundColor: "rgba(255,255,255,0.92)",
          border: "1px solid #E5E1D8",
          backdropFilter: "blur(8px)",
        }}
      >
        <p
          className="font-semibold text-xs mb-2"
          style={{ color: "#1a1a2e", fontFamily: "var(--font-space-grotesk)" }}
        >
          概念层级
        </p>
        {([1, 2, 3, 4, 5] as const).map((layer) => (
          <button
            key={layer}
            onClick={() =>
              setActiveLayer(activeLayer === layer ? null : layer)
            }
            className="flex items-center gap-2 w-full text-left rounded px-1.5 py-0.5 transition-colors"
            style={{
              backgroundColor:
                activeLayer === layer ? `${LAYER_COLORS[layer]}20` : "transparent",
            }}
          >
            <span
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: LAYER_COLORS[layer] }}
            />
            <span style={{ color: "#4a4a5a" }}>{LAYER_NAMES[layer]}</span>
          </button>
        ))}
        {activeLayer !== null && (
          <button
            onClick={() => setActiveLayer(null)}
            className="text-xs mt-1 w-full text-center"
            style={{ color: "#6366F1" }}
          >
            显示全部
          </button>
        )}
      </div>

      {/* Tip */}
      <div
        className="absolute bottom-4 left-4 z-20 text-xs px-3 py-1.5 rounded-lg"
        style={{
          backgroundColor: "rgba(255,255,255,0.85)",
          border: "1px solid #E5E1D8",
          color: "#4a4a5a",
        }}
      >
        点击节点查看详情 · 拖拽移动 · 滚轮缩放
      </div>

      {/* SVG */}
      <svg
        ref={svgRef}
        className="w-full h-full"
        style={{ display: "block" }}
      />

      {/* Concept Card popup */}
      {selectedConcept && (
        <div
          className="absolute z-30"
          style={{ left: cardPos.x, top: cardPos.y }}
        >
          <ConceptCard
            concept={selectedConcept}
            onClose={() => setSelectedConcept(null)}
          />
        </div>
      )}
    </div>
  );
}
