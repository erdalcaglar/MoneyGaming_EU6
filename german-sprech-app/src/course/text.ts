/** Text helpers shared by the exercise generator and the grader. */
import { units } from './index';

export const stripPunctuation = (s: string) => s.replace(/[.,!?;:…"„“”()]/g, ' ').replace(/\s+/g, ' ').trim();
export const normalize = (s: string) => stripPunctuation(s).replace(/['’]/g, '').toLocaleLowerCase('de-DE');
/** "gern" and "gerne" are the same word. */
const wordsOf = (s: string) => normalize(s).split(' ').filter(Boolean).map((w) => (w === 'gerne' ? 'gern' : w));

/** ä→ae, ß→ss … so answers typed on a Turkish keyboard are understood. */
export const foldUmlauts = (s: string) => s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const dropDots = (s: string) => s.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss');

export function editDistance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

/**
 * Words that exist in their own right. Writing one of them instead of the
 * target is a different word (keinen/einen, hatte/hätte), never a typo.
 */
const realWords: Set<string> = new Set(
  'hatte hätte konnte könnte musste müsste wurde würde mutter mütter bruder brüder vater väter schon schön mochte möchte apfel äpfel fahrt fährt schlaft schläft tochter töchter mein meine meinen meinem meiner dein deine deinen kein keine keinen keinem ein eine einen einem einer'.split(' '),
);
units.forEach((u) =>
  u.lessons.forEach((l) => {
    l.words.forEach((w) => wordsOf(w.de).forEach((x) => realWords.add(x)));
    l.phrases.forEach((p) => p.de.forEach((d) => wordsOf(d).forEach((x) => realWords.add(x))));
    l.gaps.forEach((g) => [g.before, g.after, ...g.options].forEach((d) => wordsOf(d).forEach((x) => realWords.add(x))));
  }),
);

type WordVerdict = 'same' | 'typo' | 'other';
function compareWord(want: string, typed: string): WordVerdict {
  if (want === typed || foldUmlauts(want) === foldUmlauts(typed)) return 'same';
  if (realWords.has(typed)) return 'other';
  if (dropDots(want) === dropDots(typed)) return 'typo';
  // One letter inside a long word is a slip; at the end of the word it is grammar.
  if (want.length >= 5 && editDistance(want, typed) === 1 && want.slice(-2) === typed.slice(-2)) return 'typo';
  return 'other';
}

export type Verdict = 'right' | 'typo' | 'wrong';

export function gradeTyped(input: string, accepted: string[]): Verdict {
  const typed = wordsOf(input);
  let best: Verdict = 'wrong';
  for (const candidate of accepted) {
    const want = wordsOf(candidate);
    if (want.length !== typed.length) continue;
    const verdicts = want.map((w, i) => compareWord(w, typed[i]));
    if (verdicts.every((v) => v === 'same')) return 'right';
    if (verdicts.every((v) => v !== 'other')) best = 'typo';
  }
  return best;
}

export const sameSentence = (a: string, accepted: string[]) => accepted.some((x) => normalize(x) === normalize(a));

const ARTICLES = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|kein|keine|keinen|keinem|mein|meine|meinen|meinem|meiner|dein|deine|deinen|deinem|deiner)$/;

/** Names the ONE thing to fix in a wrong sentence, or null when nothing specific can be said. */
export function diagnose(input: string, accepted: string[]): string | null {
  const got = wordsOf(input);
  if (!got.length) return null;
  const distance = (c: string) => {
    const w = wordsOf(c);
    return w.filter((x) => !got.includes(x)).length + got.filter((x) => !w.includes(x)).length;
  };
  const target = [...accepted].sort((a, b) => distance(a) - distance(b))[0];
  const want = wordsOf(target);
  const missing = want.filter((w) => !got.some((g) => compareWord(w, g) !== 'other'));
  const extra = got.filter((g) => !want.some((w) => compareWord(w, g) !== 'other'));

  if (!missing.length && !extra.length) {
    const hasSubject = want.some((w) => /^(ich|du|er|sie|es|wir|ihr|man)$/.test(w));
    if (/\?\s*$/.test(target)) return 'Kelimeler doğru, sıraları yanlış. Soruda fiil soru kelimesinden hemen sonra, soru kelimesi yoksa en başta gelir.';
    return `Kelimeler doğru, sıraları yanlış.${hasSubject ? ' Düz cümlede çekimli fiil 2. sırada, weil/dass gibi bağlaçlardan sonra en sondadır.' : ''}`;
  }
  if (missing.length === 1 && extra.length === 1) {
    const [m, e] = [missing[0], extra[0]];
    if (ARTICLES.test(m) && ARTICLES.test(e)) return `"${e}" değil "${m}": artikel ismin cinsiyetine ve cümledeki görevine uymalı.`;
    if (m.slice(0, 3) === e.slice(0, 3)) return `"${e}" değil "${m}": kelime doğru, eki yanlış.`;
    return `"${e}" yerine "${m}" gerekiyor.`;
  }
  if (!extra.length) return `Eksik: ${missing.map((m) => `"${m}"`).join(', ')}.`;
  if (!missing.length) return `Fazla: ${extra.map((m) => `"${m}"`).join(', ')}.`;
  return null;
}

export interface Heard {
  /** per target word: was it recognised, in the right order? */
  words: boolean[];
  /** everything was said, but not in this order */
  orderOff: boolean;
}

/** Compares what speech recognition heard with the target, respecting word order. */
export function heardWords(target: string, heard: string): Heard {
  const want = wordsOf(target).map(foldUmlauts);
  const got = wordsOf(heard).map(foldUmlauts);
  const eq = (w: string, h: string) => w === h || (w.length >= 5 && editDistance(w, h) <= 1);
  // longest common subsequence
  const L = Array.from({ length: want.length + 1 }, () => new Array<number>(got.length + 1).fill(0));
  for (let i = want.length - 1; i >= 0; i -= 1) for (let j = got.length - 1; j >= 0; j -= 1) L[i][j] = eq(want[i], got[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const words = want.map(() => false);
  for (let i = 0, j = 0; i < want.length && j < got.length; ) {
    if (eq(want[i], got[j])) {
      words[i] = true;
      i += 1;
      j += 1;
    } else if (L[i + 1][j] >= L[i][j + 1]) i += 1;
    else j += 1;
  }
  const allSaid = want.every((w) => got.some((h) => eq(w, h)));
  return { words, orderOff: allSaid && words.includes(false) };
}
