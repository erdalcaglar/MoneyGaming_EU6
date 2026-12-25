import { A1 } from './a1';
import { A2 } from './a2';
import { B1 } from './b1';
import { B2 } from './b2';
import { C1 } from './c1';
import { CourseLevel, Gap, Lesson, Unit } from './types';

interface RawUnit {
  id: string;
  title: string;
  tr: string;
  color: string;
  lessons: readonly string[];
}

const split = (s: string) => s.split('|').map((x) => x.trim());

function parseGap(body: string): Gap {
  // The options themselves contain "|", so cut the {…} out before splitting.
  const open = body.indexOf('{');
  const close = body.indexOf('}');
  const options = split(body.slice(open + 1, close));
  const [after, tr, why] = split(body.slice(close + 1));
  return { before: body.slice(0, open).trim(), after, answer: options[0], options, tr, why };
}

export function parseLesson(raw: string, id: string): Lesson {
  const [head, ...lines] = raw.split('\n');
  const [title, tr] = split(head);
  const lesson: Lesson = { id, title, tr, words: [], phrases: [], gaps: [], replies: [] };
  for (const line of lines) {
    const kind = line[0];
    const body = line.slice(2);
    if (kind === 't') {
      const cut = body.indexOf('::');
      lesson.tip = { title: body.slice(0, cut).trim(), body: body.slice(cut + 2).trim() };
    } else if (kind === 'w') {
      const [de, wtr] = split(body);
      lesson.words.push({ de, tr: wtr });
    } else if (kind === 'p') {
      const [de, ptr, alt] = split(body);
      lesson.phrases.push({ de: de.split(' / ').map((x) => x.trim()), tr: ptr, alt: alt ? alt.split(';').map((x) => x.trim()) : [] });
    } else if (kind === 'g') {
      lesson.gaps.push(parseGap(body));
    } else if (kind === 'r') {
      const [l, ltr, answer, ...wrong] = split(body);
      lesson.replies.push({ line: l, tr: ltr, answer, wrong });
    }
  }
  return lesson;
}

function build(level: CourseLevel, raw: readonly RawUnit[], firstLine: number): Unit[] {
  return raw.map((u, i) => ({
    id: u.id,
    line: firstLine + i,
    level,
    title: u.title,
    tr: u.tr,
    color: u.color,
    lessons: u.lessons.map((l, j) => parseLesson(l, `${u.id}-${j + 1}`)),
  }));
}

const COURSE: [CourseLevel, readonly RawUnit[]][] = [
  ['A1', A1],
  ['A2', A2],
  ['B1', B1],
  ['B2', B2],
  ['C1', C1],
];
export const LEVELS: CourseLevel[] = COURSE.map(([level]) => level);
/** Lines are numbered through all levels. */
export const units: Unit[] = COURSE.flatMap(([level, raw], i) => build(level, raw, 1 + COURSE.slice(0, i).reduce((n, [, r]) => n + r.length, 0)));

/** The last stop of every line: a mixed check over the whole unit. */
export const checkpointId = (unit: Unit) => `${unit.id}-check`;

export interface Station {
  id: string;
  unit: Unit;
  title: string;
  tr: string;
  lesson?: Lesson;
}
export function stationsOf(unit: Unit): Station[] {
  return [
    ...unit.lessons.map((l) => ({ id: l.id, unit, title: l.title, tr: l.tr, lesson: l })),
    { id: checkpointId(unit), unit, title: 'Endstation', tr: 'Hat sonu sınavı' },
  ];
}
export const allStations: Station[] = units.flatMap(stationsOf);
export const findStation = (id: string) => allStations.find((s) => s.id === id);
