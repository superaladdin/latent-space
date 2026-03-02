"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

function NeuralNetworkPattern() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const nodeCount = 30;

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      });
    }

    let animId: number;

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update positions
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      });

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(99,102,241,${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(99,102,241,0.4)";
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden mt-20"
      style={{ backgroundColor: "#1a1a2e", color: "#f5f0e8" }}
    >
      <NeuralNetworkPattern />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 32 32" className="w-8 h-8">
                <circle cx="16" cy="16" r="6" fill="#6366F1" />
                <circle cx="6" cy="8" r="3" fill="#10B981" opacity="0.8" />
                <circle cx="26" cy="8" r="3" fill="#3B82F6" opacity="0.8" />
                <circle cx="6" cy="24" r="3" fill="#8B5CF6" opacity="0.8" />
                <circle cx="26" cy="24" r="3" fill="#F59E0B" opacity="0.8" />
                <line x1="16" y1="16" x2="6" y2="8" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
                <line x1="16" y1="16" x2="26" y2="8" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
                <line x1="16" y1="16" x2="6" y2="24" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
                <line x1="16" y1="16" x2="26" y2="24" stroke="#6366F1" strokeWidth="1" opacity="0.5" />
              </svg>
              <span
                className="font-bold text-xl"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Latent<span style={{ color: "#6366F1" }}>Space</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>
              以交互式可视化让你真正理解大语言模型。不是翻译，是直觉。
            </p>
          </div>

          {/* Links */}
          <div>
            <h4
              className="font-semibold text-sm mb-4 uppercase tracking-wider"
              style={{ color: "#6366F1" }}
            >
              学习路径
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: "#9ca3af" }}>
              {[
                { label: "概念知识图谱", href: "/" },
                { label: "概念详情页", href: "/concepts" },
                { label: "AI 发展时间线", href: "/timeline" },
                { label: "学习追踪", href: "/tracker" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="font-semibold text-sm mb-4 uppercase tracking-wider"
              style={{ color: "#6366F1" }}
            >
              交互实验
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: "#9ca3af" }}>
              {[
                { label: "词向量游乐场", href: "/lab/word-vectors" },
                { label: "注意力可视化", href: "/lab/attention" },
                { label: "Transformer 模拟器", href: "/lab/transformer" },
                { label: "Tokenizer 拆解器", href: "/lab/tokenizer" },
                { label: "Temperature 实验", href: "/lab/temperature" },
                { label: "梯度下降可视化", href: "/lab/gradient" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="font-semibold text-sm mb-4 uppercase tracking-wider"
              style={{ color: "#6366F1" }}
            >
              延伸阅读
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: "#9ca3af" }}>
              {[
                { label: "里程碑论文", href: "/papers" },
                { label: "架构拆解器", href: "/build" },
                { label: "The Illustrated Transformer", href: "https://jalammar.github.io/illustrated-transformer/" },
                { label: "3Blue1Brown: Attention", href: "https://www.3blue1brown.com/lessons/attention" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="hover:text-white transition-colors"
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{
            borderTop: "1px solid rgba(99,102,241,0.3)",
            color: "#6b7280",
          }}
        >
          <p>© 2025 Latent Space · 让你"看见"每个抽象概念</p>
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: "#10B981" }}
            />
            <span>神经网络信号流动中</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
