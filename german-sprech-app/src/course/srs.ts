/**
 * Spaced repetition on day granularity. A card climbs one box per day it is
 * remembered; repeating it again on the same day doesn't move it further,
 * because cramming adds little to long-term memory.
 */
export interface Card {
  /** the German the learner should be able to say; also the card's id */
  de: string;
  tr: string;
  /** further correct ways to say it */
  alt?: string[];
  box: number;
  /** local calendar day (YYYY-MM-DD) on which the card is due again */
  due: string;
  /** day of the last rating */
  last?: string;
}
export type Rating = 'again' | 'hard' | 'good';

export const BOX_DAYS = [1, 1, 3, 7, 16, 35, 80];
/** from this box on a card counts as learned */
export const LEARNED_BOX = 4;
/** a review session is never longer than this */
export const SESSION_CARDS = 20;

export function dayKey(d: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}

export const newCard = (de: string, tr: string, today: string, alt?: string[]): Card => ({ de, tr, alt, box: 0, due: addDays(today, 1) });

export function rate(card: Card, rating: Rating, today: string): Card {
  const c = { ...card, last: today };
  if (rating === 'again') return { ...c, box: Math.floor(card.box / 2), due: today };
  if (rating === 'hard') {
    const box = Math.max(1, card.box - 1);
    return { ...c, box, due: addDays(today, BOX_DAYS[box]) };
  }
  if (card.last === today) return { ...c, due: addDays(today, 1) };
  const box = Math.min(card.box + 1, BOX_DAYS.length - 1);
  return { ...c, box, due: addDays(today, BOX_DAYS[box]) };
}

export const dueCards = (cards: Card[], today: string) => cards.filter((c) => c.due <= today).sort((a, b) => (a.due === b.due ? a.box - b.box : a.due < b.due ? -1 : 1));

/** Days in a row with practice, ending today — or yesterday, so it isn't lost before the day is over. */
export function streakOf(xpByDay: Record<string, number>, today: string): number {
  let day = xpByDay[today] ? today : addDays(today, -1);
  let n = 0;
  while (xpByDay[day]) {
    n += 1;
    day = addDays(day, -1);
  }
  return n;
}
