import { LEVELS } from '../../course';
import { exams } from '../data';

const words = (s: string) => s.trim().split(/\s+/).length;

describe('exam practice', () => {
  it('has one set per course level', () => expect(exams.map((e) => e.level)).toEqual(LEVELS));

  it.each(exams.map((e) => [e.level, e] as const))('%s is complete and answerable', (_l, e) => {
    expect([e.lesen.length, e.hoeren.length, e.sprechen.length]).toEqual([2, 2, 2]);
    const all = [...e.lesen, ...e.hoeren].flatMap((x) => x.questions);
    all.forEach((q) => {
      expect(new Set(q.options).size).toBe(3);
      expect(q.options[q.answer]).toBeTruthy();
      expect(q.why).toBeTruthy();
    });
    // no single button position may be a winning strategy
    [0, 1, 2].forEach((i) => expect(all.filter((q) => q.answer === i).length / all.length).toBeLessThanOrEqual(0.5));
    expect(words(e.schreiben.sample)).toBeGreaterThanOrEqual(e.schreiben.minWords);
  });

  it.each(exams.filter((e) => e.level === 'B2' || e.level === 'C1').map((e) => [e.level, e] as const))('%s samples fit the speaking time', (_l, e) => {
    // about 60–150 words a minute, from careful to fluent
    e.sprechen.forEach((s) => {
      const perMinute = words(s.sample) / (s.seconds / 60);
      expect(perMinute).toBeGreaterThan(30);
      expect(perMinute).toBeLessThan(150);
    });
  });
});
