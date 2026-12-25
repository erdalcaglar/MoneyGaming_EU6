export type CourseLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface Word {
  de: string;
  tr: string;
}
export interface Phrase {
  /** accepted German word orders; the first is the one we show */
  de: string[];
  tr: string;
  /** other correct wordings (different words), accepted when typing or speaking */
  alt: string[];
}
export interface Gap {
  before: string;
  after: string;
  answer: string;
  options: string[];
  tr: string;
  why: string;
}
export interface Reply {
  line: string;
  tr: string;
  answer: string;
  wrong: string[];
}
export interface Lesson {
  id: string;
  title: string;
  tr: string;
  tip?: { title: string; body: string };
  words: Word[];
  phrases: Phrase[];
  gaps: Gap[];
  replies: Reply[];
}
export interface Unit {
  id: string;
  /** line number on the network map, 1-based */
  line: number;
  level: CourseLevel;
  title: string;
  tr: string;
  color: string;
  lessons: Lesson[];
}

interface Base {
  /** stable within a session, used as React key and for the mistakes list */
  key: string;
}
export type Exercise =
  /** ungraded: listen to the new words once */
  | (Base & { kind: 'intro'; words: Word[] })
  /** ungraded: the grammar tip, right before it is needed */
  | (Base & { kind: 'tip'; title: string; body: string })
  /** connect German words with their meanings */
  | (Base & { kind: 'match'; pairs: Word[] })
  /** hear a German sentence, pick its meaning */
  | (Base & { kind: 'meaning'; de: string; answer: string; options: string[] })
  /** Turkish sentence → arrange German tiles */
  | (Base & { kind: 'build'; tr: string; accepted: string[]; tiles: string[] })
  /** hear German → arrange tiles; the translation only appears afterwards */
  | (Base & { kind: 'listen'; tr: string; accepted: string[]; tiles: string[] })
  | (Base & { kind: 'gap'; gap: Gap; options: string[] })
  /** hear a question, answer out loud, then compare with three answers */
  | (Base & { kind: 'reply'; line: string; tr: string; answer: string; options: string[] })
  /** Turkish → say it in German from memory */
  | (Base & { kind: 'say'; tr: string; accepted: string[] })
  /** Turkish → type it in German */
  | (Base & { kind: 'type'; tr: string; accepted: string[] });

export const isGraded = (ex: Exercise) => ex.kind !== 'intro' && ex.kind !== 'tip';
