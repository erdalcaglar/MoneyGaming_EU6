import { Part } from '../exam/data';
import { CourseLevel } from '../course/types';

export type BuilderMode = 'simple' | 'question' | 'perfekt' | 'modal' | 'subordinate' | 'free';
export type WordCategory = 'fiil' | 'isim' | 'sifat';

export type RootStackParamList = {
  Main: undefined;
  /** a station of the course, or "mistakes" to repeat what went wrong */
  Lesson: { stationId: string };
  Review: undefined;
  Fluency: undefined;
  Exam: { level: CourseLevel; part: Part; index: number };
  Workshop: undefined;
  Builder: { mode: BuilderMode };
  Words: undefined;
  Expressions: undefined;
  AddWord: { initialCategory?: WordCategory };
};
