"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import DataFlowBackground from "@/components/ui/DataFlowBackground";
import { concepts } from "@/data/concepts";

const ConceptGraph = dynamic(
  () => import("@/components/constellation/ConceptGraph"),
  { ssr: false, loading: () => <GraphSkeleton /> }
);

function GraphSkeleton() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center space-y-4">
        <div
          className="w-16 h-16 rounded-full mx-auto animate-pulse"
          style={{ backgroundColor: "#6366F120" }}
        />
        <p style={{ color: "#4a4a5a" }}>加载知识图谱…</p>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div
      className="relative min-h-screen pt-16"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      <DataFlowBackground />

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
            style={{
              backgroundColor: "rgba(99,102,241,0.1)",
              color: "#6366F1",
              border: "1px solid rgba(99,102,241,0.3)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            {concepts.length} 个核心概念 · 五层知识体系
          </motion.div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6"
            style={{
              color: "#1a1a2e",
              fontFamily: "var(--font-space-grotesk)",
            }}
          >
            让你{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              看见
            </span>
            {" "}大语言模型
          </h1>

          <p
            className="text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#4a4a5a" }}
          >
            从向量到 Transformer 到 RLHF，以交互式图谱和动手实验，
            <br className="hidden sm:block" />
            获得对 LLM 的<strong style={{ color: "#1a1a2e" }}>直觉级理解</strong>。
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-8 mt-10"
        >
          {[
            { num: concepts.length + "+", label: "概念节点" },
            { num: "6", label: "交互实验" },
            { num: "5", label: "知识层级" },
            { num: "14+", label: "里程碑论文" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="text-3xl font-bold"
                style={{
                  color: "#6366F1",
                  fontFamily: "var(--font-space-grotesk)",
                }}
              >
                {stat.num}
              </p>
              <p className="text-sm mt-0.5" style={{ color: "#4a4a5a" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Graph Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="rounded-3xl overflow-hidden"
          style={{
            height: "clamp(500px, 70vh, 720px)",
            backgroundColor: "#F8F6F1",
            border: "1px solid #E5E1D8",
            boxShadow:
              "0 20px 60px rgba(99,102,241,0.08), 0 4px 20px rgba(0,0,0,0.06)",
          }}
        >
          <ConceptGraph />
        </motion.div>
      </section>

      {/* Feature cards */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl font-bold text-center mb-10"
          style={{ color: "#1a1a2e", fontFamily: "var(--font-space-grotesk)" }}
        >
          你将获得什么？
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: "◉",
              color: "#6366F1",
              title: "概念直觉",
              desc: '不只是定义，而是用类比和可视化让你真正"看见"每个抽象概念。',
              href: "/concepts",
            },
            {
              icon: "⬡",
              color: "#10B981",
              title: "动手实验",
              desc: "词向量运算、注意力热力图、Tokenizer 拆解——实际操作，即时反馈。",
              href: "/lab",
            },
            {
              icon: "◫",
              color: "#8B5CF6",
              title: "架构拆解",
              desc: "拖拽积木搭建 Transformer，理解为什么每个组件缺一不可。",
              href: "/build",
            },
            {
              icon: "◧",
              color: "#3B82F6",
              title: "论文导读",
              desc: "《Attention Is All You Need》逐节解析，读懂划时代论文。",
              href: "/papers",
            },
            {
              icon: "◷",
              color: "#F59E0B",
              title: "历史时间线",
              desc: "从 1943 年感知机到 2024 年 o1，完整 AI 发展脉络。",
              href: "/timeline",
            },
            {
              icon: "◎",
              color: "#6366F1",
              title: "学习追踪",
              desc: "记录掌握进度，Markdown 笔记，测验中心——系统化学习。",
              href: "/tracker",
            },
          ].map((card, i) => (
            <motion.a
              key={card.title}
              href={card.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="block rounded-2xl p-6 transition-shadow duration-300"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5E1D8",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4"
                style={{ backgroundColor: `${card.color}15` }}
              >
                <span>{card.icon}</span>
              </div>
              <h3
                className="font-bold text-lg mb-2"
                style={{
                  color: "#1a1a2e",
                  fontFamily: "var(--font-space-grotesk)",
                }}
              >
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#4a4a5a" }}>
                {card.desc}
              </p>
            </motion.a>
          ))}
        </div>
      </section>
    </div>
  );
}
