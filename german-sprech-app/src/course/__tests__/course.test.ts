import { allStations, stationsOf, units } from '../index';
import { cardsOfStation, comeBack, gapSentence, LESSON_LENGTH, seeded, stationExercises, tilesOf } from '../generate';
import { soundHint } from '../sounds';
import { isGraded } from '../types';
import { diagnose, gradeTyped, heardWords, normalize, sameSentence } from '../text';
import { addDays, dueCards, newCard, rate, streakOf } from '../srs';

describe('course content', () => {
  const lessons = units.flatMap((u) => u.lessons);

  it('has 24 lines, numbered through, with unique station ids', () => {
    expect(units).toHaveLength(24);
    expect(units.map((u) => u.line)).toEqual(units.map((_, i) => i + 1));
    expect(units.map((u) => u.id)).toEqual(units.map((_, i) => `u${i + 1}`));
    expect(new Set(allStations.map((s) => s.id)).size).toBe(allStations.length);
    units.forEach((u) => expect(stationsOf(u)).toHaveLength(4));
  });

  it.each(lessons.map((l) => [l.id, l] as const))('%s is complete', (_id, l) => {
    expect(l.title && l.tr && l.tip?.title && l.tip.body).toBeTruthy();
    expect(l.words).toHaveLength(6);
    expect(l.phrases).toHaveLength(5);
    expect(l.gaps).toHaveLength(3);
    expect(l.replies).toHaveLength(1);
    l.words.forEach((w) => expect(w.de && w.tr).toBeTruthy());
    l.gaps.forEach((g) => {
      expect(new Set(g.options).size).toBe(3);
      expect(g.tr && g.why).toBeTruthy();
      expect(`${g.before}${g.after}`).not.toMatch(/[{}|]/);
    });
    l.replies.forEach((r) => expect(new Set([r.answer, ...r.wrong]).size).toBe(3));
    // every alternative word order must be buildable from the same tiles
    l.phrases.forEach((p) => {
      const sorted = (s: string) => normalize(s).split(' ').sort().join(' ');
      p.de.forEach((alt) => expect(sorted(alt)).toBe(sorted(p.de[0])));
      expect(p.tr).toBeTruthy();
    });
  });
});

it('never teaches the same sentence twice or gives one Turkish prompt two answers', () => {
  const phrases = units.flatMap((u) => u.lessons.flatMap((l) => l.phrases));
  const twice = (list: string[]) => list.filter((x, i) => list.indexOf(x) !== i);
  expect(twice(phrases.map((p) => normalize(p.de[0])))).toEqual([]);
  expect(twice(phrases.map((p) => p.tr))).toEqual([]);
});

describe('exercise generator', () => {
  const all = new Set(allStations.map((s) => s.id));

  it.each(allStations.map((s) => [s.id, s] as const))('%s: every exercise is solvable and unambiguous', (_id, station) => {
    for (let seed = 0; seed < 8; seed += 1) {
      const list = stationExercises(station, seeded(seed), seed % 2 ? all : new Set());
      expect(list.filter(isGraded)).toHaveLength(station.lesson ? LESSON_LENGTH : 15);
      expect(new Set(list.map((x) => x.key)).size).toBe(list.length);
      list.forEach((ex) => {
        if ('options' in ex) {
          expect(ex.options).toHaveLength(3);
          expect(new Set(ex.options).size).toBe(3);
          expect(ex.options).toContain(ex.kind === 'gap' ? ex.gap.answer : ex.answer);
        }
        if (ex.kind === 'match') {
          expect(ex.pairs).toHaveLength(6);
          expect(new Set(ex.pairs.map((p) => p.tr)).size).toBe(6);
        }
        if (ex.kind === 'build' || ex.kind === 'listen') {
          const pool = [...ex.tiles];
          tilesOf(ex.accepted[0]).forEach((t) => {
            expect(pool).toContain(t);
            pool.splice(pool.indexOf(t), 1);
          });
          expect(sameSentence(tilesOf(ex.accepted[0]).join(' '), ex.accepted)).toBe(true);
        }
      });
    }
  });

  it('shows or plays every sentence before asking the learner to produce it', () => {
    allStations.forEach((station) => {
      if (!station.lesson) return;
      const met = new Set<string>();
      stationExercises(station, seeded(3), new Set()).forEach((ex) => {
        if (ex.kind === 'meaning') met.add(ex.de);
        if (ex.kind === 'listen') met.add(ex.accepted[0]);
        if (ex.kind === 'say' || ex.kind === 'type' || ex.kind === 'build') expect(met).toContain(ex.accepted[0]);
      });
    });
  });

  it('brings missed items back, finally as something to say', () => {
    const gap = stationExercises(allStations[0], seeded(1), new Set()).find((x) => x.kind === 'gap');
    if (gap?.kind !== 'gap') throw new Error('no gap');
    expect(comeBack(gap, false, seeded(2)).kind).toBe('gap');
    const last = comeBack(gap, true, seeded(2));
    expect(last).toMatchObject({ kind: 'say', accepted: [gapSentence(gap.gap)] });
  });

  it('turns a lesson into review cards: all sentences plus words they do not contain', () => {
    const cards = cardsOfStation(allStations[0]);
    expect(cards.length).toBeGreaterThanOrEqual(5);
    expect(cards.map((c) => c.de)).toContain('Guten Morgen, Anna!');
    expect(cards.map((c) => c.de)).toContain('bitte');
    expect(cards.map((c) => c.de)).not.toContain('der Morgen');
  });

  it('does not give the first word away by its capital letter', () => {
    expect(tilesOf('Wie heißt du?')).toEqual(['wie', 'heißt', 'du']);
    expect(tilesOf('Es ist teuer. Trotzdem kaufe ich es.')).toEqual(['es', 'ist', 'teuer', 'trotzdem', 'kaufe', 'ich', 'es']);
  });
});

describe('typed answers', () => {
  const ok = ['Ich möchte einen Kaffee, bitte.'];
  it('ignores case, punctuation and umlaut spelling', () => {
    expect(gradeTyped('ich möchte einen kaffee bitte', ok)).toBe('right');
    expect(gradeTyped('Ich moechte einen Kaffee bitte', ok)).toBe('right');
    expect(gradeTyped('Ich heisse Deniz', ['Ich heiße Deniz.'])).toBe('right');
  });
  it('forgives a slip in a long word but not a wrong ending', () => {
    expect(gradeTyped('ich möchte einen kafee bitte', ok)).toBe('typo');
    expect(gradeTyped('ich möchte eine kaffee bitte', ok)).toBe('wrong');
    expect(gradeTyped('ich möchte ein kaffee bitte', ok)).toBe('wrong');
    expect(gradeTyped('den Bus', ['der Bus'])).toBe('wrong');
  });
  it('does not mistake a different word for a typo', () => {
    expect(gradeTyped('Ich habe einen Hunger', ['Ich habe keinen Hunger.'])).toBe('wrong');
    expect(gradeTyped('Ich hatte gern einen Hund', ['Ich hätte gern einen Hund.'])).toBe('wrong');
    expect(gradeTyped('Konnten Sie mir helfen', ['Könnten Sie mir helfen?'])).toBe('wrong');
  });
  it('takes gern and gerne as the same word', () => {
    expect(gradeTyped('Ich helfe Ihnen gerne', ['Ich helfe Ihnen gern.'])).toBe('right');
    expect(diagnose('Ich helfe Sie gerne', ['Ich helfe Ihnen gern.'])).toMatch(/Ihnen/i);
  });
  it('names the one thing to fix', () => {
    expect(diagnose('heute ich bin müde', ['Heute bin ich müde.'])).toMatch(/sıra/);
    expect(diagnose('Ich möchte ein Kaffee', ['Ich möchte einen Kaffee'])).toMatch(/"ein" değil "einen"/);
    expect(diagnose('Er kommen heute', ['Er kommt heute'])).toMatch(/eki yanlış/);
    expect(diagnose('Ich müde', ['Ich bin müde'])).toMatch(/Eksik: "bin"/);
    expect(diagnose('Hallo', ['Wie viel kostet das?'])).toBeNull();
  });
  it('marks which spoken words were heard, in order', () => {
    expect(heardWords('Mir geht es gut, danke.', 'mir geht gut danke')).toEqual({ words: [true, true, false, true, true], orderOff: false });
    expect(heardWords('Heute bin ich sehr müde', 'heute ich bin sehr müde').orderOff).toBe(true);
  });
  it('gives one pronunciation cue at a time', () => {
    const seen = new Set<string>();
    const first = soundHint('Ich stehe um zehn Uhr auf.', seen)!;
    expect(first.id).toBe('st');
    seen.add('st');
    expect(soundHint('Ich stehe um zehn Uhr auf.', seen)!.id).toBe('z');
    expect(soundHint('das Visum', new Set())).toBeNull();
  });
});

describe('spaced repetition', () => {
  const d = '2026-12-30';
  it('first asks tomorrow, then climbs one box per day', () => {
    let c = newCard('der Tag', 'gün', d);
    expect([c.box, c.due]).toEqual([0, '2026-12-31']);
    c = rate(c, 'good', c.due);
    expect([c.box, c.due]).toEqual([1, '2027-01-01']);
    c = rate(c, 'good', c.due);
    expect([c.box, c.due]).toEqual([2, '2027-01-04']);
    // a second success on the same day doesn't count twice
    expect(rate(c, 'good', c.last!)).toMatchObject({ box: 2, due: '2027-01-02' });
  });
  it('steps back gently instead of starting over', () => {
    const c = { ...newCard('x', 'x', d), box: 5 };
    expect(rate(c, 'hard', d)).toMatchObject({ box: 4, due: addDays(d, 16) });
    expect(rate(c, 'again', d)).toMatchObject({ box: 2, due: d });
  });
  it('lists only cards that are due, oldest first', () => {
    const cards = [newCard('a', 'a', addDays(d, -1)), newCard('b', 'b', addDays(d, -3)), newCard('c', 'c', d)];
    expect(dueCards(cards, d).map((c) => c.de)).toEqual(['b', 'a']);
  });
  it('counts a streak that survives until the end of today and breaks after a gap', () => {
    const xp = { [addDays(d, -1)]: 10, [addDays(d, -2)]: 5, [addDays(d, -4)]: 5 };
    expect(streakOf(xp, d)).toBe(2);
    expect(streakOf({ ...xp, [d]: 1 }, d)).toBe(3);
    expect(streakOf(xp, addDays(d, 1))).toBe(0);
  });
});
