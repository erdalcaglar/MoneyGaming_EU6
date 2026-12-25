import { stationsOf, units, Station } from './index';
import { normalize, stripPunctuation } from './text';
import { Exercise, Gap, Lesson, Phrase, Reply, Unit, Word } from './types';

export type Rng = () => number;

/** Small seeded generator, so a lesson can be reproduced in tests. */
export function seeded(seed: number): Rng {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(list: readonly T[], rng: Rng): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
const sample = <T>(list: readonly T[], n: number, rng: Rng) => shuffle(list, rng).slice(0, n);
const unique = (list: string[]) => [...new Set(list)];

// --- tiles --------------------------------------------------------------------

const sentencesIn = (s: string) => s.split(/(?<=[.!?])\s+/);

/** Words that are written with a capital even inside a sentence (nouns, names, formal Sie). */
const capitalInside: Set<string> = new Set();
units.forEach((u) =>
  u.lessons.forEach((l) => {
    l.words.forEach((w) => w.de.split(' ').forEach((x) => /^[A-ZÄÖÜ]/.test(x) && capitalInside.add(x)));
    l.phrases.forEach((p) =>
      p.de.forEach((s) =>
        sentencesIn(s).forEach((one) =>
          stripPunctuation(one)
            .split(' ')
            .slice(1)
            .forEach((x) => /^[A-ZÄÖÜ]/.test(x) && capitalInside.add(x)),
        ),
      ),
    );
  }),
);
['Sie', 'Ihr', 'Ihre'].forEach((x) => capitalInside.delete(x)); // ambiguous at the start of a sentence

/** Sentence → tiles, without giving away which tile comes first. */
export function tilesOf(sentence: string): string[] {
  return sentencesIn(sentence).flatMap((one) =>
    stripPunctuation(one)
      .split(' ')
      .filter(Boolean)
      .map((w, i) => (i === 0 && !capitalInside.has(w) ? w.charAt(0).toLocaleLowerCase('de-DE') + w.slice(1) : w)),
  );
}

function withDistractors(p: Phrase, pool: Phrase[], n: number, rng: Rng): string[] {
  const own = tilesOf(p.de[0]);
  const have = new Set(own.map((x) => x.toLowerCase()));
  // Turkish "o" is er, sie and es: never offer another one of them next to it.
  if (have.has('er') || have.has('sie') || have.has('es')) ['er', 'sie', 'es'].forEach((x) => have.add(x));
  const extra = unique(pool.filter((q) => q !== p).flatMap((q) => tilesOf(q.de[0]))).filter((x) => !have.has(x.toLowerCase()));
  return shuffle([...own, ...sample(extra, n, rng)], rng);
}

// --- single exercises ---------------------------------------------------------

export function meaningEx(p: Phrase, pool: Phrase[], rng: Rng): Exercise {
  const wrong = sample(unique(pool.map((x) => x.tr)).filter((x) => x !== p.tr), 2, rng);
  return { key: `meaning:${p.de[0]}`, kind: 'meaning', de: p.de[0], answer: p.tr, options: shuffle([p.tr, ...wrong], rng) };
}
export const buildEx = (p: Phrase, pool: Phrase[], rng: Rng): Exercise => ({ key: `build:${p.de[0]}`, kind: 'build', tr: p.tr, accepted: p.de, tiles: withDistractors(p, pool, 3, rng) });
export const listenEx = (p: Phrase, pool: Phrase[], rng: Rng): Exercise => ({ key: `listen:${p.de[0]}`, kind: 'listen', tr: p.tr, accepted: [p.de[0]], tiles: withDistractors(p, pool, 2, rng) });
export const gapEx = (g: Gap, rng: Rng): Exercise => ({ key: `gap:${g.before}${g.answer}${g.after}`, kind: 'gap', gap: g, options: shuffle(g.options, rng) });
export const replyEx = (r: Reply, rng: Rng): Exercise => ({ key: `reply:${r.line}`, kind: 'reply', line: r.line, tr: r.tr, answer: r.answer, options: shuffle([r.answer, ...r.wrong], rng) });
export const sayEx = (tr: string, accepted: string[]): Exercise => ({ key: `say:${accepted[0]}`, kind: 'say', tr, accepted });
export const typeEx = (tr: string, accepted: string[]): Exercise => ({ key: `type:${accepted[0]}`, kind: 'type', tr, accepted });
const allWays = (p: Phrase) => [...p.de, ...p.alt];

const punctuate = (s: string) => s.replace(/\s+([.,!?])/g, '$1');
export const gapSentence = (g: Gap) => punctuate(`${g.before} ${g.answer} ${g.after}`.trim());

/**
 * What a missed exercise comes back as. Soon after: the same, reshuffled.
 * At the end: one step harder, so the position of a button is no help.
 */
export function comeBack(ex: Exercise, harder: boolean, rng: Rng): Exercise {
  if (!harder) {
    if ('options' in ex) return { ...ex, options: shuffle(ex.options, rng) };
    if ('tiles' in ex) return { ...ex, tiles: shuffle(ex.tiles, rng) };
    return ex;
  }
  switch (ex.kind) {
    case 'gap':
      return sayEx(ex.gap.tr, [gapSentence(ex.gap)]);
    case 'meaning':
      return sayEx(ex.answer, [ex.de]);
    case 'build':
    case 'listen':
    case 'type':
      return sayEx(ex.tr, ex.accepted);
    case 'reply':
      return { ...ex, options: shuffle(ex.options, rng) };
    default:
      return ex;
  }
}

// --- sessions -----------------------------------------------------------------

/** Exercises of one lesson (without the ungraded intro and tip). */
export const LESSON_LENGTH = 15;

/**
 * Every sentence is understood before it has to be produced, and a few other
 * items lie between meeting it and saying it. `earlier` is a gap from the last
 * finished lesson, mixed in to keep old grammar alive.
 */
export function lessonExercises(lesson: Lesson, unit: Unit, rng: Rng, earlier?: Gap): Exercise[] {
  const byLength = [...lesson.phrases].sort((a, b) => a.de[0].length - b.de[0].length);
  const short = byLength[0];
  const long = byLength[byLength.length - 1];
  const [p1, p2, p3] = shuffle(byLength.slice(1, -1), rng);
  const pool = unit.lessons.flatMap((l) => l.phrases);

  return [
    { key: `intro:${lesson.id}`, kind: 'intro', words: lesson.words },
    { key: `match:${lesson.id}`, kind: 'match', pairs: shuffle(lesson.words, rng) },
    meaningEx(p1, pool, rng),
    meaningEx(p2, pool, rng),
    ...(lesson.tip ? [{ key: `tip:${lesson.id}`, kind: 'tip' as const, ...lesson.tip }] : []),
    gapEx(lesson.gaps[0], rng),
    listenEx(p3, pool, rng),
    sayEx(p1.tr, allWays(p1)),
    meaningEx(short, pool, rng),
    listenEx(long, pool, rng),
    sayEx(p2.tr, allWays(p2)),
    gapEx(earlier ?? lesson.gaps[2], rng),
    buildEx(long, pool, rng),
    sayEx(p3.tr, allWays(p3)),
    gapEx(lesson.gaps[1], rng),
    typeEx(short.tr, allWays(short)),
    replyEx(lesson.replies[0], rng),
  ];
}

/** Keeps two exercises of the same kind apart where possible. */
function spread(list: Exercise[], rng: Rng): Exercise[] {
  const rest = shuffle(list, rng);
  const out: Exercise[] = [];
  while (rest.length) {
    const count = (k: string) => rest.filter((x) => x.kind === k).length;
    const candidates = rest.filter((x) => x.kind !== out[out.length - 1]?.kind);
    const next = (candidates.length ? candidates : rest).reduce((a, b) => (count(b.kind) > count(a.kind) ? b : a));
    out.push(next);
    rest.splice(rest.indexOf(next), 1);
  }
  return out;
}

/** End of a line: mostly speaking, with grammar from earlier lines mixed in. */
export function checkpointExercises(unit: Unit, rng: Rng, earlierGaps: Gap[]): Exercise[] {
  const phrases = unit.lessons.flatMap((l) => l.phrases);
  const p = shuffle(phrases, rng);
  const old = sample(earlierGaps, 2, rng);
  const own = [...shuffle(unit.lessons.map((l) => l.gaps[2]), rng), ...shuffle(unit.lessons.map((l) => l.gaps[1]), rng)].slice(0, 5 - old.length);
  return spread(
    [
      ...p.slice(0, 5).map((x) => sayEx(x.tr, allWays(x))),
      ...unit.lessons.map((l) => replyEx(l.replies[0], rng)),
      ...p.slice(5, 7).map((x) => listenEx(x, phrases, rng)),
      ...[...own, ...old].map((g) => gapEx(g, rng)),
    ],
    rng,
  );
}

/** `finished`: ids of stations already completed. */
export function stationExercises(station: Station, rng: Rng, finished: Set<string>): Exercise[] {
  const lessons = units.flatMap((u) => u.lessons);
  if (station.lesson) {
    const at = lessons.findIndex((l) => l.id === station.id);
    const previous = lessons.slice(0, at).reverse().find((l) => finished.has(l.id));
    return lessonExercises(station.lesson, station.unit, rng, previous?.gaps[2]);
  }
  const earlier = units.filter((u) => u.line < station.unit.line).flatMap((u) => u.lessons.filter((l) => finished.has(l.id)));
  return checkpointExercises(
    station.unit,
    rng,
    earlier.flatMap((l) => l.gaps),
  );
}

/** What a finished lesson adds to the review deck: its sentences, plus words they don't contain. */
export function cardsOfStation(station: Station): { de: string; tr: string; alt?: string[] }[] {
  const l = station.lesson;
  if (!l) return [];
  const text = ` ${l.phrases.map((p) => normalize(p.de[0])).join(' ')} `;
  const covered = (w: Word) => {
    const words = normalize(w.de.replace(/^(der|die|das|sich) /, '')).split(' ');
    return words.every((x) => text.includes(` ${x.slice(0, Math.max(3, Math.min(5, x.length - 2)))}`));
  };
  return [
    ...l.phrases.map((p) => ({ de: p.de[0], tr: p.tr, alt: [...p.de.slice(1), ...p.alt] })),
    ...l.words.filter((w) => !covered(w)).map((w) => ({ de: w.de, tr: w.tr })),
  ];
}

export { stationsOf };
