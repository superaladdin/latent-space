'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useLearningStore, type Note } from '@/store/learningStore';
import { concepts as CONCEPTS, type Concept } from '@/data/concepts';
import { QUIZZES, type Quiz, type QuizQuestion } from '@/data/quizzes';

const TOTAL_CONCEPTS = 51;
const TOTAL_LABS = 6;

const LAB_LIST = [
  { id: 'word-vectors',  href: '/lab/word-vectors',  name: '词向量游乐场' },
  { id: 'attention',     href: '/lab/attention',     name: '注意力可视化器' },
  { id: 'tokenizer',     href: '/lab/tokenizer',     name: 'Tokenizer 拆解器' },
  { id: 'transformer',   href: '/lab/transformer',   name: 'Transformer 模拟器' },
  { id: 'temperature',   href: '/lab/temperature',   name: 'Temperature 采样' },
  { id: 'gradient',      href: '/lab/gradient',      name: '梯度下降可视化' },
];

// Layer info matching concepts.ts
const LAYERS = [
  { id: 1, name: '数学地基',     color: '#10B981' },
  { id: 2, name: '神经网络基础', color: '#3B82F6' },
  { id: 3, name: 'Transformer',  color: '#6366F1' },
  { id: 4, name: '大型语言模型', color: '#8B5CF6' },
  { id: 5, name: '前沿与应用',   color: '#F59E0B' },
];

// ── Ring progress ────────────────────────────────────────────────────────────
function RingProgress({ value, total, color, size = 64 }: {
  value: number; total: number; color: string; size?: number;
}) {
  const pct = total > 0 ? value / total : 0;
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e5e7eb" strokeWidth={5} />
      <circle
        cx={size/2} cy={size/2} r={r}
        fill="none" stroke={color} strokeWidth={5}
        strokeDasharray={circ}
        strokeDashoffset={circ * (1 - pct)}
        strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`}
        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
      />
      <text x={size/2} y={size/2 + 5} textAnchor="middle" fontSize={11} fontWeight="bold" fill={color}>
        {Math.round(pct * 100)}%
      </text>
    </svg>
  );
}

// ── Stat card ─────────────────────────────────────────────────────────────────
function StatCard({ icon, label, value, total, color }: {
  icon: string; label: string; value: number; total?: number; color: string;
}) {
  return (
    <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
      <RingProgress value={value} total={total ?? value} color={color} />
      <div>
        <p className="text-2xl font-bold" style={{ color: '#1a1a2e' }}>
          {value}{total !== undefined ? <span className="text-sm font-normal" style={{ color: '#888' }}>/{total}</span> : ''}
        </p>
        <p className="text-sm" style={{ color: '#888' }}>{icon} {label}</p>
      </div>
    </div>
  );
}

// ── Quiz component ─────────────────────────────────────────────────────────────
function QuizView({ quiz, onComplete }: { quiz: Quiz; onComplete: (score: number, total: number) => void }) {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(quiz.questions.length).fill(null));
  const [showResult, setShowResult] = useState(false);

  const q: QuizQuestion = quiz.questions[questionIdx];
  const answered = selected !== null;
  const isCorrect = selected === q.correctIndex;

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    const next = [...answers];
    next[questionIdx] = idx;
    setAnswers(next);
  };

  const handleNext = () => {
    if (questionIdx < quiz.questions.length - 1) {
      setQuestionIdx(i => i + 1);
      setSelected(answers[questionIdx + 1]);
    } else {
      const score = answers.filter((a, i) => a === quiz.questions[i].correctIndex).length;
      onComplete(score, quiz.questions.length);
      setShowResult(true);
    }
  };

  if (showResult) {
    const score = answers.filter((a, i) => a === quiz.questions[i].correctIndex).length;
    return (
      <div className="text-center space-y-4 py-6">
        <div className="text-5xl">{score === quiz.questions.length ? '🏆' : score >= 7 ? '🎉' : '📚'}</div>
        <p className="text-2xl font-bold" style={{ color: '#1a1a2e' }}>{score} / {quiz.questions.length}</p>
        <p style={{ color: '#888' }}>{score === quiz.questions.length ? '完美！全部答对！' : score >= 7 ? '非常好！' : '继续加油！'}</p>
        {/* Wrong answers review */}
        {answers.some((a, i) => a !== quiz.questions[i].correctIndex) && (
          <div className="text-left space-y-3 mt-4">
            <p className="font-semibold text-sm" style={{ color: '#888' }}>错题回顾：</p>
            {quiz.questions.map((qq, i) => {
              if (answers[i] === qq.correctIndex) return null;
              return (
                <div key={qq.id} className="p-3 rounded-xl text-sm" style={{ background: '#FEF2F2', borderLeft: '3px solid #EF4444' }}>
                  <p className="font-medium" style={{ color: '#1a1a2e' }}>{qq.question}</p>
                  <p className="text-xs mt-1" style={{ color: '#888' }}>你的答案：{answers[i] !== null ? qq.options[answers[i]] : '未作答'}</p>
                  <p className="text-xs" style={{ color: '#10B981' }}>正确答案：{qq.options[qq.correctIndex]}</p>
                  <p className="text-xs mt-1" style={{ color: '#4a4a5a' }}>解析：{qq.explanation}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Progress */}
      <div className="flex justify-between items-center text-xs" style={{ color: '#888' }}>
        <span>第 {questionIdx + 1} / {quiz.questions.length} 题</span>
        <div className="flex gap-1">
          {quiz.questions.map((_, i) => (
            <div key={i} className="w-2 h-2 rounded-full" style={{
              background: i === questionIdx ? '#6366F1' : answers[i] !== null ? (answers[i] === quiz.questions[i].correctIndex ? '#10B981' : '#EF4444') : '#e5e7eb',
            }} />
          ))}
        </div>
      </div>

      <p className="font-semibold text-base" style={{ color: '#1a1a2e' }}>{q.question}</p>

      <div className="space-y-2">
        {q.options.map((opt, i) => {
          let bg = '#f3f4f6';
          let border = '#e5e7eb';
          let color = '#4a4a5a';
          if (answered) {
            if (i === q.correctIndex) { bg = '#F0FDF4'; border = '#10B981'; color = '#10B981'; }
            else if (i === selected) { bg = '#FEF2F2'; border = '#EF4444'; color = '#EF4444'; }
          } else if (i === selected) {
            bg = 'rgba(99,102,241,0.08)'; border = '#6366F1'; color = '#6366F1';
          }
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              className="w-full text-left px-4 py-3 rounded-xl text-sm transition-all"
              style={{ background: bg, border: `1px solid ${border}`, color }}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {answered && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 rounded-xl text-sm"
          style={{ background: isCorrect ? '#F0FDF4' : '#FEF2F2', borderLeft: `3px solid ${isCorrect ? '#10B981' : '#EF4444'}` }}>
          <p className="font-semibold" style={{ color: isCorrect ? '#10B981' : '#EF4444' }}>
            {isCorrect ? '✓ 正确！' : '✗ 错误'}
          </p>
          <p className="text-xs mt-1" style={{ color: '#4a4a5a' }}>{q.explanation}</p>
          {q.relatedConceptId && (
            <Link href={`/concepts/${q.relatedConceptId}`} className="text-xs mt-1 block" style={{ color: '#6366F1' }}>
              → 查看相关概念
            </Link>
          )}
        </motion.div>
      )}

      <button
        onClick={handleNext}
        disabled={!answered}
        className="w-full py-2 rounded-full text-sm font-medium text-white disabled:opacity-30"
        style={{ background: '#6366F1' }}
      >
        {questionIdx < quiz.questions.length - 1 ? '下一题 →' : '完成测验'}
      </button>
    </div>
  );
}

// ── Note editor ─────────────────────────────────────────────────────────────
function NoteEditor({
  note,
  onSave,
  onCancel,
}: {
  note?: Note;
  onSave: (data: { title: string; content: string; relatedConceptId?: string }) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(note?.title ?? '');
  const [content, setContent] = useState(note?.content ?? '');
  const [concept, setConcept] = useState(note?.relatedConceptId ?? '');

  return (
    <div className="space-y-3">
      <input
        className="w-full px-3 py-2 rounded-lg text-sm border"
        style={{ borderColor: '#ddd', color: '#1a1a2e' }}
        placeholder="笔记标题…"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <select
        className="w-full px-3 py-2 rounded-lg text-sm border"
        style={{ borderColor: '#ddd', color: '#1a1a2e' }}
        value={concept}
        onChange={e => setConcept(e.target.value)}
      >
        <option value="">关联概念（可选）</option>
        {CONCEPTS.map((c: Concept) => (
          <option key={c.id} value={c.id}>{c.nameZh} — {c.nameEn}</option>
        ))}
      </select>
      <textarea
        className="w-full px-3 py-2 rounded-lg text-sm border resize-none font-mono"
        style={{ borderColor: '#ddd', color: '#1a1a2e', minHeight: 160 }}
        placeholder="支持 Markdown 格式…"
        value={content}
        onChange={e => setContent(e.target.value)}
      />
      <div className="flex gap-2">
        <button
          onClick={() => onSave({ title, content, relatedConceptId: concept || undefined })}
          disabled={!title.trim()}
          className="px-4 py-2 rounded-full text-sm text-white disabled:opacity-40"
          style={{ background: '#6366F1' }}
        >
          保存
        </button>
        <button onClick={onCancel} className="px-4 py-2 rounded-full text-sm" style={{ background: '#f3f4f6', color: '#888' }}>
          取消
        </button>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function TrackerClient() {
  const store = useLearningStore();
  const [activeTab, setActiveTab] = useState<'notes' | 'labs' | 'quiz'>('quiz');
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [creatingNote, setCreatingNote] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [expandedLayer, setExpandedLayer] = useState<number | null>(null);

  const masteredCount = store.masteredConcepts.size;
  const labsCompleted = Object.keys(store.completedLabs).length;
  const notesCount = store.notes.length;
  const quizAvg = Object.values(store.quizScores).length > 0
    ? Math.round(
        Object.values(store.quizScores).reduce((s, q) => s + q.score / q.total, 0)
        / Object.values(store.quizScores).length * 100
      )
    : 0;

  const handleSaveNote = useCallback((data: { title: string; content: string; relatedConceptId?: string }) => {
    if (editingNote) {
      store.updateNote(editingNote.id, data);
      setEditingNote(null);
    } else {
      store.addNote(data);
      setCreatingNote(false);
    }
  }, [editingNote, store]);

  const handleQuizComplete = useCallback((quizId: string, score: number, total: number) => {
    store.saveQuizScore(quizId, score, total);
  }, [store]);

  return (
    <div className="min-h-screen pt-16" style={{ backgroundColor: '#F8F6F1' }}>
      {/* Header */}
      <div style={{ background: '#1a1a2e' }} className="px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-white">学习追踪</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)' }} className="text-sm mt-1">
            记录你的学习进度、笔记和测验成绩
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon="📚" label="已掌握概念" value={masteredCount} total={TOTAL_CONCEPTS} color="#6366F1" />
          <StatCard icon="🧪" label="已完成实验" value={labsCompleted} total={TOTAL_LABS} color="#10B981" />
          <StatCard icon="📝" label="学习笔记" value={notesCount} color="#3B82F6" />
          <StatCard icon="🏆" label="测验均分" value={quizAvg} total={100} color="#F59E0B" />
        </div>

        {/* Concept progress by layer */}
        <div className="rounded-2xl p-5" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <h2 className="font-bold mb-4" style={{ color: '#1a1a2e' }}>概念掌握进度</h2>
          <div className="space-y-3">
            {LAYERS.map(layer => {
              const layerConcepts = CONCEPTS.filter((c: Concept) => c.layer === layer.id);
              const mastered = layerConcepts.filter((c: Concept) => store.isMastered(c.id)).length;
              const pct = layerConcepts.length > 0 ? mastered / layerConcepts.length : 0;
              const isExpanded = expandedLayer === layer.id;
              return (
                <div key={layer.id}>
                  <button
                    className="w-full text-left"
                    onClick={() => setExpandedLayer(isExpanded ? null : layer.id)}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ background: layer.color, display: 'inline-block' }} />
                        <span className="text-sm font-medium" style={{ color: '#1a1a2e' }}>L{layer.id}: {layer.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs" style={{ color: '#888' }}>{mastered}/{layerConcepts.length}</span>
                        <span className="text-xs" style={{ color: '#888' }}>{isExpanded ? '▲' : '▼'}</span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full" style={{ background: '#e5e7eb' }}>
                      <motion.div
                        animate={{ width: `${pct * 100}%` }}
                        className="h-full rounded-full"
                        style={{ background: layer.color }}
                      />
                    </div>
                  </button>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-1.5"
                      >
                        {layerConcepts.map((c: Concept) => {
                          const isMastered = store.isMastered(c.id);
                          return (
                            <Link
                              key={c.id}
                              href={`/concepts/${c.id}`}
                              className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs transition-all hover:opacity-80"
                              style={{
                                background: isMastered ? `${layer.color}15` : '#f9f9f9',
                                color: isMastered ? layer.color : '#888',
                                border: `1px solid ${isMastered ? layer.color + '30' : '#eee'}`,
                              }}
                            >
                              <span>{isMastered ? '✓' : '○'}</span>
                              <span className="truncate">{c.nameZh}</span>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tabs */}
        <div>
          <div className="flex gap-2 mb-4">
            {([
              { id: 'quiz',  label: '🏆 测验中心' },
              { id: 'notes', label: '📝 学习笔记' },
              { id: 'labs',  label: '🧪 实验记录' },
            ] as { id: typeof activeTab; label: string }[]).map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="px-4 py-2 rounded-full text-sm transition-all"
                style={{
                  background: activeTab === tab.id ? '#6366F1' : '#fff',
                  color: activeTab === tab.id ? '#fff' : '#4a4a5a',
                  border: `1px solid ${activeTab === tab.id ? '#6366F1' : '#ddd'}`,
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quiz tab */}
          {activeTab === 'quiz' && (
            <div>
              {activeQuiz ? (
                <div className="rounded-2xl p-5" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold" style={{ color: '#1a1a2e' }}>{activeQuiz.title}</h3>
                    <button
                      onClick={() => setActiveQuiz(null)}
                      className="text-xs px-3 py-1 rounded-full"
                      style={{ background: '#f3f4f6', color: '#888' }}
                    >
                      ← 返回
                    </button>
                  </div>
                  <QuizView
                    quiz={activeQuiz}
                    onComplete={(score, total) => handleQuizComplete(activeQuiz.id, score, total)}
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {QUIZZES.map(quiz => {
                    const prevScore = store.quizScores[quiz.id];
                    return (
                      <div key={quiz.id} className="rounded-2xl p-5" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                        <h3 className="font-bold mb-1" style={{ color: '#1a1a2e' }}>{quiz.title}</h3>
                        <p className="text-xs mb-3" style={{ color: '#888' }}>{quiz.description}</p>
                        <p className="text-xs mb-3" style={{ color: '#888' }}>{quiz.questions.length} 题</p>
                        {prevScore && (
                          <p className="text-xs mb-2" style={{ color: '#6366F1' }}>
                            上次得分：{prevScore.score}/{prevScore.total} ({Math.round(prevScore.score/prevScore.total*100)}%)
                          </p>
                        )}
                        <button
                          onClick={() => setActiveQuiz(quiz)}
                          className="w-full py-2 rounded-full text-sm text-white"
                          style={{ background: '#6366F1' }}
                        >
                          {prevScore ? '重新测验' : '开始测验'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Notes tab */}
          {activeTab === 'notes' && (
            <div className="space-y-4">
              {!creatingNote && !editingNote && (
                <button
                  onClick={() => setCreatingNote(true)}
                  className="px-4 py-2 rounded-full text-sm text-white"
                  style={{ background: '#6366F1' }}
                >
                  + 新建笔记
                </button>
              )}
              {(creatingNote || editingNote) && (
                <div className="rounded-2xl p-5" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                  <h3 className="font-bold mb-3" style={{ color: '#1a1a2e' }}>
                    {editingNote ? '编辑笔记' : '新建笔记'}
                  </h3>
                  <NoteEditor
                    note={editingNote ?? undefined}
                    onSave={handleSaveNote}
                    onCancel={() => { setCreatingNote(false); setEditingNote(null); }}
                  />
                </div>
              )}
              {store.notes.length === 0 && !creatingNote && (
                <div className="text-center py-12" style={{ color: '#bbb' }}>
                  <p className="text-4xl mb-2">📝</p>
                  <p>还没有笔记，点击"新建笔记"开始记录吧</p>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {store.notes.map(note => (
                  <div key={note.id} className="rounded-2xl p-4" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-sm" style={{ color: '#1a1a2e' }}>{note.title}</h4>
                      <div className="flex gap-2">
                        <button
                          onClick={() => { setEditingNote(note); setCreatingNote(false); }}
                          className="text-xs px-2 py-0.5 rounded"
                          style={{ background: '#f3f4f6', color: '#888' }}
                        >
                          编辑
                        </button>
                        <button
                          onClick={() => store.deleteNote(note.id)}
                          className="text-xs px-2 py-0.5 rounded"
                          style={{ background: '#FEF2F2', color: '#EF4444' }}
                        >
                          删除
                        </button>
                      </div>
                    </div>
                    {note.relatedConceptId && (
                      <Link href={`/concepts/${note.relatedConceptId}`} className="text-xs mb-2 block" style={{ color: '#6366F1' }}>
                        → {note.relatedConceptId}
                      </Link>
                    )}
                    <p className="text-xs leading-relaxed whitespace-pre-wrap" style={{ color: '#4a4a5a' }}>
                      {note.content.slice(0, 200)}{note.content.length > 200 ? '…' : ''}
                    </p>
                    <p className="text-xs mt-2" style={{ color: '#ddd' }}>
                      {new Date(note.updatedAt).toLocaleDateString('zh-CN')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Labs tab */}
          {activeTab === 'labs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LAB_LIST.map(lab => {
                const rec = store.completedLabs[lab.id];
                return (
                  <div key={lab.id} className="rounded-2xl p-4 flex items-center gap-4"
                    style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: rec ? '#F0FDF4' : '#f3f4f6' }}
                    >
                      <span className="text-lg">{rec ? '✓' : '○'}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm" style={{ color: rec ? '#10B981' : '#888' }}>{lab.name}</p>
                      {rec && (
                        <p className="text-xs" style={{ color: '#bbb' }}>
                          完成于 {new Date(rec.completedAt).toLocaleDateString('zh-CN')}
                          {rec.score !== undefined && ` · 得分 ${rec.score}%`}
                        </p>
                      )}
                    </div>
                    <Link
                      href={lab.href}
                      className="text-xs px-3 py-1 rounded-full flex-shrink-0"
                      style={{ background: 'rgba(99,102,241,0.1)', color: '#6366F1' }}
                    >
                      前往
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
