import { LEVELS } from '../content/levels';
import type { GlossaryTerm } from '../content/types';

const STORAGE_KEY = 'tesina-quest-v2';

export const XP_PER_FRAGMENT = 15;
export const XP_PER_CORRECT = 25;
export const PASS_RATIO = 0.7;

export const RANKS = [
  { xp: 0, name: 'RECLUTA' },
  { xp: 300, name: 'OPERATIVO' },
  { xp: 800, name: 'ESPECIALISTA' },
  { xp: 1500, name: 'AGENTE DE CAMPO' },
  { xp: 2400, name: 'ANALISTA SENIOR' },
  { xp: 3500, name: 'COMANDANTE' },
  { xp: 5000, name: 'ARQUITECTO DEL NEXO' },
];

type LevelRecord = {
  completed: boolean;
  bestScore: number;
  total: number;
  fragmentsRead: number[];
};

type SaveData = {
  xp: number;
  levels: Record<number, LevelRecord>;
  glossaryKeys: string[];
  answered: number;
  correct: number;
  failedQuestions?: string[];
  notes?: Record<number, string>;
};

/** Estado persistente: XP, progreso por nivel, glosario aprendido, estadísticas. */
export class Store {
  xp = 0;
  answered = 0;
  correct = 0;
  private readonly levels = new Map<number, LevelRecord>();
  private readonly glossary = new Map<string, GlossaryTerm>();
  private readonly allTerms = new Map<string, GlossaryTerm>();
  /** Preguntas falladas pendientes de repaso, como claves "levelId:questionIndex". */
  private readonly failed = new Set<string>();
  private readonly notes = new Map<number, string>();

  constructor() {
    for (const level of LEVELS) {
      for (const fragment of level.fragments) {
        for (const term of fragment.terms) {
          this.allTerms.set(term.en.toLowerCase(), term);
        }
      }
    }
    this.load();
  }

  get totalTerms(): number {
    return this.allTerms.size;
  }

  get rank(): string {
    let rank = RANKS[0].name;
    for (const r of RANKS) if (this.xp >= r.xp) rank = r.name;
    return rank;
  }

  get nextRank(): { name: string; xp: number } | null {
    for (const r of RANKS) if (this.xp < r.xp) return r;
    return null;
  }

  get prevRankXp(): number {
    let prev = 0;
    for (const r of RANKS) if (this.xp >= r.xp) prev = r.xp;
    return prev;
  }

  record(levelId: number): LevelRecord {
    let record = this.levels.get(levelId);
    if (!record) {
      record = { completed: false, bestScore: 0, total: 0, fragmentsRead: [] };
      this.levels.set(levelId, record);
    }
    return record;
  }

  isUnlocked(levelId: number): boolean {
    if (levelId === 0) return true;
    return this.record(levelId - 1).completed;
  }

  get completedCount(): number {
    return LEVELS.filter((level) => this.record(level.id).completed).length;
  }

  addXp(amount: number): void {
    this.xp += amount;
    this.save();
  }

  markFragmentRead(levelId: number, index: number): boolean {
    const record = this.record(levelId);
    if (record.fragmentsRead.includes(index)) return false;
    record.fragmentsRead.push(index);
    this.save();
    return true;
  }

  recordAnswer(correct: boolean): void {
    this.answered += 1;
    if (correct) this.correct += 1;
    this.save();
  }

  /** Registra el resultado de una pregunta concreta para el repaso inteligente. */
  recordQuestionResult(levelId: number, questionIndex: number, correct: boolean): void {
    const key = `${levelId}:${questionIndex}`;
    if (correct) this.failed.delete(key);
    else this.failed.add(key);
    this.save();
  }

  get failedQuestionKeys(): { levelId: number; questionIndex: number }[] {
    return [...this.failed].map((key) => {
      const [levelId, questionIndex] = key.split(':').map(Number);
      return { levelId, questionIndex };
    });
  }

  noteFor(levelId: number): string {
    return this.notes.get(levelId) ?? '';
  }

  setNote(levelId: number, text: string): void {
    if (text.trim()) this.notes.set(levelId, text);
    else this.notes.delete(levelId);
    this.save();
  }

  completeLevel(levelId: number, score: number, total: number): boolean {
    const record = this.record(levelId);
    const firstTime = !record.completed;
    record.completed = true;
    record.bestScore = Math.max(record.bestScore, score);
    record.total = total;
    this.save();
    return firstTime;
  }

  learnTerm(term: GlossaryTerm): boolean {
    const key = term.en.toLowerCase();
    if (this.glossary.has(key)) return false;
    this.glossary.set(key, term);
    this.save();
    return true;
  }

  get learnedTerms(): GlossaryTerm[] {
    return [...this.glossary.values()].sort((a, b) => a.es.localeCompare(b.es));
  }

  reset(): void {
    this.xp = 0;
    this.answered = 0;
    this.correct = 0;
    this.levels.clear();
    this.glossary.clear();
    this.failed.clear();
    this.notes.clear();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Persistencia opcional.
    }
  }

  private save(): void {
    const data: SaveData = {
      xp: this.xp,
      levels: Object.fromEntries(this.levels),
      glossaryKeys: [...this.glossary.keys()],
      answered: this.answered,
      correct: this.correct,
      failedQuestions: [...this.failed],
      notes: Object.fromEntries(this.notes),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Persistencia opcional (modo privado).
    }
  }

  private load(): void {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch {
      return;
    }
    if (!raw) return;
    try {
      const data = JSON.parse(raw) as SaveData;
      this.xp = data.xp ?? 0;
      this.answered = data.answered ?? 0;
      this.correct = data.correct ?? 0;
      for (const [id, record] of Object.entries(data.levels ?? {})) {
        this.levels.set(Number(id), {
          completed: !!record.completed,
          bestScore: record.bestScore ?? 0,
          total: record.total ?? 0,
          fragmentsRead: record.fragmentsRead ?? [],
        });
      }
      for (const key of data.glossaryKeys ?? []) {
        const term = this.allTerms.get(key);
        if (term) this.glossary.set(key, term);
      }
      for (const key of data.failedQuestions ?? []) this.failed.add(key);
      for (const [levelId, note] of Object.entries(data.notes ?? {})) {
        this.notes.set(Number(levelId), note);
      }
    } catch {
      // Save corrupto: empezar de cero.
    }
  }
}
