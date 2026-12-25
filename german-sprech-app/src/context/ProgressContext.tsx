import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { findStation } from '../course';
import { cardsOfStation } from '../course/generate';
import { Card, dayKey, dueCards, LEARNED_BOX, newCard, rate, Rating, streakOf } from '../course/srs';
import { CourseLevel, Exercise } from '../course/types';

export interface StationResult {
  /** best share of exercises answered right the first time, 0…1 */
  best: number;
  times: number;
}

interface ProgressState {
  onboarded: boolean;
  level: CourseLevel;
  /** XP the learner wants to collect per day */
  goal: number;
  xpByDay: Record<string, number>;
  stations: Record<string, StationResult>;
  cards: Record<string, Card>;
  /** exercises answered wrong, newest first, waiting to be repeated */
  mistakes: Exercise[];
  /** best score per exam part, e.g. "A1-lesen-0" → 0…1 */
  exams: Record<string, number>;
  favorites: Record<string, boolean>;
  sentences: { right: number; wrong: number };
}

interface ProgressContextValue extends ProgressState {
  loaded: boolean;
  today: string;
  xpToday: number;
  streak: number;
  due: Card[];
  learnedCount: number;
  finishOnboarding: (level: CourseLevel, goal: number) => void;
  setLevel: (level: CourseLevel) => void;
  setGoal: (goal: number) => void;
  completeStation: (id: string, accuracy: number, xp: number, wrong: Exercise[]) => void;
  completeMistakes: (solvedKeys: string[], xp: number) => void;
  rateCard: (de: string, rating: Rating) => void;
  recordExam: (id: string, score: number, xp: number) => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  /** a sentence checked in the free workshop */
  recordResult: (correct: boolean) => void;
  resetProgress: () => void;
}

const STORAGE_KEY = 'deutsch-sprechen:progress:v3';
const V1_KEY = 'deutsch-sprechen:progress:v1';
const MAX_MISTAKES = 40;

const defaultState: ProgressState = {
  onboarded: false,
  level: 'A1',
  goal: 30,
  xpByDay: {},
  stations: {},
  cards: {},
  mistakes: [],
  exams: {},
  favorites: {},
  sentences: { right: 0, wrong: 0 },
};

/** Carries over what version 1 of the app stored: favourites and sentence counts. */
function fromV1(raw: string): ProgressState {
  const old = JSON.parse(raw);
  return { ...defaultState, favorites: old.favorites ?? {}, sentences: { right: old.correctCount ?? 0, wrong: old.wrongCount ?? 0 } };
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ProgressState>(defaultState);
  const [loaded, setLoaded] = useState(false);
  const today = dayKey();

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) return setState({ ...defaultState, ...JSON.parse(raw) });
      const v1 = await AsyncStorage.getItem(V1_KEY);
      if (v1) setState(fromV1(v1));
    })()
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state, loaded]);

  const addXp = (s: ProgressState, xp: number) => {
    const day = dayKey();
    return { ...s.xpByDay, [day]: (s.xpByDay[day] ?? 0) + xp };
  };

  const finishOnboarding = useCallback((level: CourseLevel, goal: number) => setState((s) => ({ ...s, onboarded: true, level, goal })), []);
  const setLevel = useCallback((level: CourseLevel) => setState((s) => ({ ...s, level })), []);
  const setGoal = useCallback((goal: number) => setState((s) => ({ ...s, goal })), []);

  const completeStation = useCallback((id: string, accuracy: number, xp: number, wrong: Exercise[]) => {
    setState((s) => {
      const before = s.stations[id];
      const cards = { ...s.cards };
      const station = findStation(id);
      if (station) {
        cardsOfStation(station).forEach((c) => {
          if (!cards[c.de]) cards[c.de] = newCard(c.de, c.tr, dayKey(), c.alt);
        });
      }
      const keys = new Set(wrong.map((w) => w.key));
      return {
        ...s,
        cards,
        xpByDay: addXp(s, xp),
        stations: { ...s.stations, [id]: { best: Math.max(before?.best ?? 0, accuracy), times: (before?.times ?? 0) + 1 } },
        mistakes: [...wrong, ...s.mistakes.filter((m) => !keys.has(m.key))].slice(0, MAX_MISTAKES),
      };
    });
  }, []);

  const completeMistakes = useCallback((solvedKeys: string[], xp: number) => {
    setState((s) => ({ ...s, xpByDay: addXp(s, xp), mistakes: s.mistakes.filter((m) => !solvedKeys.includes(m.key)) }));
  }, []);

  const rateCard = useCallback((de: string, rating: Rating) => {
    setState((s) => {
      const card = s.cards[de];
      if (!card) return s;
      return { ...s, xpByDay: addXp(s, rating === 'again' ? 0 : 1), cards: { ...s.cards, [de]: rate(card, rating, dayKey()) } };
    });
  }, []);

  const recordExam = useCallback((id: string, score: number, xp: number) => {
    setState((s) => ({ ...s, xpByDay: addXp(s, xp), exams: { ...s.exams, [id]: Math.max(s.exams[id] ?? 0, score) } }));
  }, []);

  const toggleFavorite = useCallback((id: string) => setState((s) => ({ ...s, favorites: { ...s.favorites, [id]: !s.favorites[id] } })), []);
  const isFavorite = useCallback((id: string) => !!state.favorites[id], [state.favorites]);

  const recordResult = useCallback((correct: boolean) => {
    setState((s) => ({
      ...s,
      xpByDay: addXp(s, correct ? 3 : 1),
      sentences: { right: s.sentences.right + (correct ? 1 : 0), wrong: s.sentences.wrong + (correct ? 0 : 1) },
    }));
  }, []);

  const resetProgress = useCallback(() => setState((s) => ({ ...defaultState, onboarded: true, level: s.level, goal: s.goal, favorites: s.favorites })), []);

  const value = useMemo<ProgressContextValue>(() => {
    const cards = Object.values(state.cards);
    return {
      ...state,
      loaded,
      today,
      xpToday: state.xpByDay[today] ?? 0,
      streak: streakOf(state.xpByDay, today),
      due: dueCards(cards, today),
      learnedCount: cards.filter((c) => c.box >= LEARNED_BOX).length,
      finishOnboarding,
      setLevel,
      setGoal,
      completeStation,
      completeMistakes,
      rateCard,
      recordExam,
      toggleFavorite,
      isFavorite,
      recordResult,
      resetProgress,
    };
  }, [state, loaded, today, finishOnboarding, setLevel, setGoal, completeStation, completeMistakes, rateCard, recordExam, toggleFavorite, isFavorite, recordResult, resetProgress]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
