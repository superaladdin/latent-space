# Latent Space — LLM 互动学习平台

> 以交互式可视化和动手实验为核心，让你从向量空间到 Transformer 到 RLHF，真正获得对大语言模型的直觉级理解。

## 功能列表

### 模块 1：概念知识图谱
- D3.js 力导向图，展示 51 个 LLM 核心概念及其依赖关系
- 五层着色（数学地基 → 神经网络 → Transformer → LLM → 前沿应用）
- 点击节点跳转详情页

### 模块 2：概念详情页（51 个）
- 每个概念含：直觉类比、数学公式（KaTeX）、Python 代码示例、常见误解、关联概念
- 覆盖从 Vector 到 Agent 的完整知识体系

### 模块 3：里程碑论文导读（14 篇）
- 逐节导读：Transformer ("Attention Is All You Need")
- 全文导读：Word2Vec、Bahdanau Attention、BERT、GPT-2、InstructGPT、Scaling Laws
- 概览：GPT-3、ViT、Chinchilla、LLaMA、CoT、RAG

### 模块 4：交互实验室（6 个实验）
- **词向量游乐场**：80词 2D 散点图，向量运算（king-man+woman=queen），余弦相似度
- **注意力可视化器**：6句话 × 4注意力头热力图，Q/K/V 矩阵展示
- **Tokenizer 拆解器**：前端 BPE 实现，逐步动画，6个预设对比实验
- **Transformer 模拟器**：8步逐步动画（分词→嵌入→位置编码→注意力→残差→FFN→堆叠→输出）
- **Temperature 采样**：3个 prompt，实时 softmax，temperature/top-k/top-p 滑块，采样可视化
- **梯度下降可视化**：Canvas 2D 等高线图，SGD/Momentum/Adam 对比，3种损失函数

### 模块 5：Build-a-Transformer (/build)
- 拖拽 9 个组件搭建 Transformer 架构
- 实时验证规则（连线变红+错误提示）
- GPT/BERT 挑战模式，数据流动画

### 模块 6：AI 里程碑时间线 (/timeline)
- 1943–2024 共 37 个关键事件
- 四轨道：基础理论、语言模型、关键突破、产品应用
- 点击展开详情，关联论文和概念

### 模块 7：学习追踪 (/tracker)
- 51个概念掌握进度（按层分组）
- 学习笔记编辑器（Markdown + localStorage 持久化）
- 3套测验，各10题，含解析和错题回顾
- 实验完成记录

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Next.js 16 (App Router) + TypeScript |
| 样式 | Tailwind CSS 4 |
| 动画 | Framer Motion |
| 可视化 | D3.js (概念图谱、散点图、注意力热图) |
| 数学 | KaTeX (公式渲染) |
| 状态 | Zustand + localStorage 持久化 |
| 字体 | Space Grotesk / Inter / JetBrains Mono / Noto Sans SC |

## 本地开发

```bash
# 安装依赖
npm install --legacy-peer-deps

# 启动开发服务器
npm run dev

# 访问
open http://localhost:3000
```

## 构建与部署

```bash
# 生产构建
npm run build

# 本地预览
npm start
```

### 部署到 Vercel

1. 推送代码到 GitHub
2. 在 Vercel 导入仓库
3. 部署命令已在 `vercel.json` 中配置：`npm install --legacy-peer-deps`
4. 点击 Deploy

## 数据来源与致谢

本项目所有内容均为教育目的，数据来源：

- **论文原文**：arXiv.org 公开论文
- **概念解释灵感**：
  - Jay Alammar — [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/)
  - Jay Alammar — [The Illustrated GPT-2](https://jalammar.github.io/illustrated-gpt2/)
  - 3Blue1Brown — [Transformers Deep Dive](https://www.3blue1brown.com/lessons/gpt)
  - 3Blue1Brown — [Attention Explained](https://www.3blue1brown.com/lessons/attention)
  - Brendan Bycroft — [LLM Visualization (3D)](https://bbycroft.net/llm)
  - Polo Club — [Transformer Explainer](https://poloclub.github.io/transformer-explainer/)
  - Lilian Weng — [The Transformer Family](https://lilianweng.github.io/posts/2023-01-27-the-transformer-family-v2/)

## License

MIT
