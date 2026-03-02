import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Note {
  id: string;
  title: string;
  content: string;
  relatedConceptId?: string;
  createdAt: string;
  updatedAt: string;
}

interface LabRecord {
  completedAt: string;
  score?: number;
}

interface QuizScore {
  score: number;
  total: number;
  date: string;
}

interface LearningState {
  masteredConcepts: Set<string>;
  visitedConcepts: Set<string>;
  completedLabs: Record<string, LabRecord>;
  notes: Note[];
  quizScores: Record<string, QuizScore>;

  markMastered: (id: string) => void;
  unmarkMastered: (id: string) => void;
  toggleMastered: (id: string) => void;
  markVisited: (id: string) => void;
  completeLab: (id: string, score?: number) => void;
  isMastered: (id: string) => boolean;
  isVisited: (id: string) => boolean;
  isLabCompleted: (id: string) => boolean;

  // Notes
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, patch: Partial<Omit<Note, 'id' | 'createdAt'>>) => void;
  deleteNote: (id: string) => void;

  // Quiz
  saveQuizScore: (quizId: string, score: number, total: number) => void;
}

// Serializable form for localStorage
interface PersistedState {
  masteredConcepts: string[];
  visitedConcepts: string[];
  completedLabs: Record<string, LabRecord>;
  notes: Note[];
  quizScores: Record<string, QuizScore>;
}

export const useLearningStore = create<LearningState>()(
  persist(
    (set, get) => ({
      masteredConcepts: new Set<string>(),
      visitedConcepts: new Set<string>(),
      completedLabs: {},
      notes: [],
      quizScores: {},

      markMastered: (id) =>
        set((s) => ({ masteredConcepts: new Set([...s.masteredConcepts, id]) })),

      unmarkMastered: (id) =>
        set((s) => {
          const next = new Set(s.masteredConcepts);
          next.delete(id);
          return { masteredConcepts: next };
        }),

      toggleMastered: (id) => {
        const { masteredConcepts, markMastered, unmarkMastered } = get();
        masteredConcepts.has(id) ? unmarkMastered(id) : markMastered(id);
      },

      markVisited: (id) =>
        set((s) => ({ visitedConcepts: new Set([...s.visitedConcepts, id]) })),

      completeLab: (id, score) =>
        set((s) => ({
          completedLabs: {
            ...s.completedLabs,
            [id]: { completedAt: new Date().toISOString(), score },
          },
        })),

      isMastered: (id) => get().masteredConcepts.has(id),
      isVisited: (id) => get().visitedConcepts.has(id),
      isLabCompleted: (id) => !!get().completedLabs[id],

      addNote: (data) =>
        set((s) => {
          const now = new Date().toISOString();
          const note: Note = {
            id: `note-${Date.now()}`,
            createdAt: now,
            updatedAt: now,
            ...data,
          };
          return { notes: [note, ...s.notes] };
        }),

      updateNote: (id, patch) =>
        set((s) => ({
          notes: s.notes.map(n =>
            n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n
          ),
        })),

      deleteNote: (id) =>
        set((s) => ({ notes: s.notes.filter(n => n.id !== id) })),

      saveQuizScore: (quizId, score, total) =>
        set((s) => ({
          quizScores: {
            ...s.quizScores,
            [quizId]: { score, total, date: new Date().toISOString() },
          },
        })),
    }),
    {
      name: 'latent-space-learning',
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const parsed: PersistedState = JSON.parse(str);
          return {
            state: {
              masteredConcepts: new Set(parsed.masteredConcepts ?? []),
              visitedConcepts: new Set(parsed.visitedConcepts ?? []),
              completedLabs: parsed.completedLabs ?? {},
              notes: parsed.notes ?? [],
              quizScores: parsed.quizScores ?? {},
            },
          };
        },
        setItem: (name, value) => {
          const state = value.state as LearningState;
          const serializable: PersistedState = {
            masteredConcepts: [...state.masteredConcepts],
            visitedConcepts: [...state.visitedConcepts],
            completedLabs: state.completedLabs,
            notes: state.notes,
            quizScores: state.quizScores,
          };
          localStorage.setItem(name, JSON.stringify(serializable));
        },
        removeItem: (name) => localStorage.removeItem(name),
      },
    }
  )
);
