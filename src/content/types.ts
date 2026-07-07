export type GlossaryTerm = {
  en: string;
  es: string;
  definition: string;
  levelId: number;
};

export type Fragment = {
  title: string;
  text: string;
  terms: GlossaryTerm[];
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type LevelTheme = {
  /** Color de acento del nodo (neón dominante). */
  accent: string;
  /** Color secundario para hologramas y paneles. */
  holo: string;
  /** Niebla / fondo del nodo. */
  fog: string;
  /** Variante de layout procedural: 0..3 */
  layout: number;
};

export type StudySection = {
  heading: string;
  paragraphs: string[];
};

export type LevelConfig = {
  id: number;
  codename: string;
  paperTitle: string;
  paperAuthors: string;
  paperUrl: string;
  topic: string;
  briefing: string;
  extraction: string;
  skillName: string;
  skillDescription: string;
  fragments: Fragment[];
  quiz: QuizQuestion[];
  theme: LevelTheme;
  boss?: boolean;
};
