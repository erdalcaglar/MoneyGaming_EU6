import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, ScrollView, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { allStations, findStation } from '../course';
import { cardsOfStation, comeBack, gapSentence, stationExercises } from '../course/generate';
import { diagnose, gradeTyped, sameSentence } from '../course/text';
import { Exercise, isGraded } from '../course/types';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/SettingsContext';
import { Arrange, Match, OptionState, Options, Player, Task, TypeField } from '../components/exercises/parts';
import { SayPanel } from '../components/exercises/SayPanel';
import { Icon } from '../components/Icon';
import { ProgressTrack } from '../components/ProgressTrack';
import { canHearGerman, speakGerman, stopSpeaking } from '../components/speak';
import { Text } from '../components/Text';
import { Arrival } from '../components/Arrival';
import { Button, IconButton, Page, Sheet } from '../components/ui';
import { fonts, radius, space } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Lesson'>;

interface Step {
  ex: Exercise;
  /** 0 = first time, 1 = repeated soon after a mistake, 2 = the harder repeat at the end */
  round: 0 | 1 | 2;
}
interface Outcome {
  verdict: 'right' | 'typo' | 'wrong';
  given: string;
}

/** Repeats added to one session at most, so a hard day doesn't turn endless. */
const MAX_REPEATS = 8;

/** German sentence an exercise is about, for the feedback panel. */
function solution(ex: Exercise): { de: string; tr: string } {
  switch (ex.kind) {
    case 'meaning':
      return { de: ex.de, tr: ex.answer };
    case 'gap':
      return { de: gapSentence(ex.gap), tr: ex.gap.tr };
    case 'reply':
      return { de: ex.answer, tr: ex.tr };
    case 'build':
    case 'listen':
    case 'say':
    case 'type':
      return { de: ex.accepted[0], tr: ex.tr };
    default:
      return { de: '', tr: '' };
  }
}

/** Without a German voice a listening task can't be solved: turn it into its silent sibling. */
function audible(ex: Exercise): Exercise {
  if (ex.kind === 'listen' && !canHearGerman()) return { ...ex, kind: 'build' };
  return ex;
}

export const LessonScreen: React.FC<Props> = ({ route, navigation }) => {
  const t = useTheme();
  const progress = useProgress();
  const { stationId } = route.params;
  const station = findStation(stationId);
  const color = station?.unit.color ?? t.c.primary;

  const [queue, setQueue] = useState<Step[]>(() => {
    const finished = new Set(Object.keys(progress.stations));
    const list = station ? stationExercises(station, Math.random, finished) : progress.mistakes.slice(0, 12).map((m) => comeBack(m, false, Math.random));
    return list.map((ex) => ({ ex: audible(ex), round: 0 }));
  });
  const [at, setAt] = useState(0);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [draft, setDraft] = useState('');
  const [showText, setShowText] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [finished, setFinished] = useState<{ accuracy: number; xp: number; cards: number } | null>(null);
  const firstTry = useRef({ right: 0, total: 0 });
  const missed = useRef<Exercise[]>([]);
  const solvedMistakes = useRef<string[]>([]);
  const repeats = useRef(0);

  useEffect(() => stopSpeaking, []);

  const step = queue[at] as Step | undefined;
  const ex = useMemo<Exercise | undefined>(() => {
    if (!step) return undefined;
    // "I can't talk right now": typing exercises the same recall.
    return quiet && step.ex.kind === 'say' ? { ...step.ex, kind: 'type' } : step.ex;
  }, [step, quiet]);

  const finish = useCallback(() => {
    const { right, total } = firstTry.current;
    const accuracy = total ? right / total : 1;
    const xp = right + (accuracy === 1 ? 10 : 5);
    if (station) progress.completeStation(station.id, accuracy, xp, missed.current);
    else progress.completeMistakes(solvedMistakes.current, xp);
    setFinished({ accuracy, xp, cards: station ? cardsOfStation(station).filter((c) => !progress.cards[c.de]).length : 0 });
  }, [progress, station]);

  const next = useCallback(() => {
    stopSpeaking();
    setOutcome(null);
    setDraft('');
    setShowText(false);
    setReplyOpen(false);
    if (at + 1 >= queue.length) finish();
    else setAt(at + 1);
  }, [at, queue.length, finish]);

  const settle = useCallback(
    (o: Outcome) => {
      if (!step || !ex || outcome) return;
      const ok = o.verdict !== 'wrong';
      if (Platform.OS !== 'web') Haptics.notificationAsync(ok ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error).catch(() => {});
      if (step.round === 0) {
        firstTry.current.total += 1;
        if (ok) {
          firstTry.current.right += 1;
          if (!station) solvedMistakes.current.push(step.ex.key);
        } else {
          missed.current.push(step.ex);
          if (repeats.current < MAX_REPEATS && step.ex.kind !== 'match') {
            repeats.current += 2;
            setQueue((q) => {
              const copy = [...q];
              copy.splice(Math.min(at + 5, copy.length), 0, { ex: audible(comeBack(step.ex, false, Math.random)), round: 1 });
              copy.push({ ex: comeBack(step.ex, true, Math.random), round: 2 });
              return copy;
            });
          }
        }
      }
      setOutcome(o);
      if (ex.kind !== 'match' && ex.kind !== 'say') speakGerman(solution(ex).de);
    },
    [step, ex, outcome, station, at],
  );

  const check = useCallback(() => {
    if (!ex || outcome || !draft.trim()) return;
    if (ex.kind === 'type') settle({ verdict: gradeTyped(draft, ex.accepted), given: draft });
    if (ex.kind === 'build' || ex.kind === 'listen') settle({ verdict: sameSentence(draft, ex.accepted) ? 'right' : 'wrong', given: draft });
  }, [ex, outcome, draft, settle]);

  const pick = useCallback(
    (o: string) => {
      if (!ex || outcome || !('options' in ex)) return;
      settle({ verdict: o === (ex.kind === 'gap' ? ex.gap.answer : ex.answer) ? 'right' : 'wrong', given: o });
    },
    [ex, outcome, settle],
  );

  // Keyboard: 1–3 choose, Enter checks and continues.
  useEffect(() => {
    if (Platform.OS !== 'web' || finished || leaving) return;
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.tagName === 'INPUT';
      if (e.key === 'Enter') {
        if ((e.target as HTMLElement | null)?.tagName === 'BUTTON') return;
        if (outcome) next();
        else if (!typing) check();
      } else if (!typing && /^[1-3]$/.test(e.key) && ex && 'options' in ex && (ex.kind !== 'reply' || replyOpen)) pick(ex.options[Number(e.key) - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finished, leaving, outcome, next, check, ex, pick, replyOpen]);

  if (finished) {
    const index = allStations.findIndex((s) => s.id === stationId);
    const following = station ? allStations[index + 1] : undefined;
    return (
      <Arrival
        color={color}
        name={station ? station.title : 'Hatalar'}
        accuracy={finished.accuracy}
        xp={finished.xp}
        newCards={finished.cards}
        nextName={following?.title}
        onNext={following ? () => navigation.replace('Lesson', { stationId: following.id }) : undefined}
        onHome={() => navigation.popToTop()}
      />
    );
  }

  if (!step || !ex) {
    return (
      <Page edges={['top', 'bottom']}>
        <View style={{ flex: 1, justifyContent: 'center', padding: space(6), gap: space(4) }}>
          <Text style={{ fontSize: 22, fontWeight: '700', color: t.c.text }}>Tekrarlanacak hata yok.</Text>
          <Button label="Geri dön" onPress={() => navigation.goBack()} />
        </View>
      </Page>
    );
  }

  const optionState = (answer: string) => (o: string): OptionState => (!outcome ? 'idle' : o === answer ? 'right' : o === outcome.given ? 'wrong' : 'faded');
  const german = { fontFamily: fonts.deBold, fontSize: 26, lineHeight: 34, color: t.c.text };
  const needsCheck = ex.kind === 'build' || ex.kind === 'listen' || ex.kind === 'type';
  const silent = !canHearGerman();

  const body = () => {
    switch (ex.kind) {
      case 'intro':
        return (
          <>
            <Text style={{ fontFamily: fonts.sign, fontSize: 32, lineHeight: 38, color: t.c.text }}>{station?.title}</Text>
            <Task>Yeni kelimeler. Her birine dokun, dinle ve sesli tekrar et.</Task>
            <View style={{ gap: space(2.500) }}>
              {ex.words.map((w) => (
                <Pressable
                  key={w.de}
                  onPress={() => speakGerman(w.de)}
                  accessibilityRole="button"
                  accessibilityLabel={`${w.de}, ${w.tr}. Dinle`}
                  style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: space(3), minHeight: 58, paddingHorizontal: space(4), borderRadius: radius.control, backgroundColor: t.c.surfaceAlt, opacity: pressed ? 0.7 : 1 })}
                >
                  <Icon name="volume" size={20} color={t.c.textMuted} />
                  <Text style={{ flex: 1, fontFamily: fonts.deBold, fontSize: 19, color: t.c.text }}>{w.de}</Text>
                  <Text style={{ flexShrink: 1, textAlign: 'right', fontSize: 17, color: t.c.textMuted }}>{w.tr}</Text>
                </Pressable>
              ))}
            </View>
          </>
        );
      case 'tip':
        return (
          <View style={{ gap: space(4) }}>
            <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: t.c.primary, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="bulb" size={28} color={t.c.onPrimary} />
            </View>
            <Text style={{ fontFamily: fonts.sign, fontSize: 30, lineHeight: 36, color: t.c.text }}>{ex.title}</Text>
            <Text style={{ fontSize: 19, lineHeight: 29, color: t.c.text }}>{ex.body}</Text>
          </View>
        );
      case 'match':
        return (
          <>
            <Task>Eşleştir</Task>
            <Match key={ex.key} pairs={ex.pairs} onDone={(misses) => settle({ verdict: misses <= 1 ? 'right' : 'wrong', given: '' })} />
          </>
        );
      case 'meaning':
        return (
          <>
            <Task>Ne demek?</Task>
            {!silent ? <Player text={ex.de} auto /> : null}
            {silent || showText || outcome ? <Text style={german}>{ex.de}</Text> : <Button label="Yazıyı göster" variant="ghost" onPress={() => setShowText(true)} style={{ alignSelf: 'flex-start' }} />}
            <Options options={ex.options} stateOf={optionState(ex.answer)} onPick={pick} disabled={!!outcome} />
          </>
        );
      case 'gap':
        return (
          <>
            <Task>Boşluğa hangisi gelir?</Task>
            <View style={{ gap: space(2) }}>
              <Text style={german}>
                {ex.gap.before ? `${ex.gap.before} ` : ''}
                <Text style={{ ...german, color: outcome ? t.c.success : t.c.textMuted }}>{outcome ? ex.gap.answer : '_____'}</Text>
                {/^[.,!?]/.test(ex.gap.after) ? ex.gap.after : ` ${ex.gap.after}`}
              </Text>
              <Text style={{ fontSize: 18, lineHeight: 25, color: t.c.textMuted }}>{ex.gap.tr}</Text>
            </View>
            <Options options={ex.options} german stateOf={optionState(ex.gap.answer)} onPick={pick} disabled={!!outcome} />
          </>
        );
      case 'reply':
        return (
          <>
            <Task>{replyOpen ? 'Hangisi uygun bir cevap?' : 'Dinle ve sesli cevap ver.'}</Task>
            {!silent ? <Player text={ex.line} auto /> : null}
            {silent || showText || outcome ? (
              <View style={{ gap: space(1) }}>
                <Text style={german}>{ex.line}</Text>
                <Text style={{ fontSize: 18, color: t.c.textMuted }}>{ex.tr}</Text>
              </View>
            ) : (
              <Button label="Yazıyı göster" variant="ghost" onPress={() => setShowText(true)} style={{ alignSelf: 'flex-start' }} />
            )}
            {replyOpen ? <Options options={ex.options} german stateOf={optionState(ex.answer)} onPick={pick} disabled={!!outcome} /> : <Button label={quiet ? 'Cevapları göster' : 'Cevap verdim'} icon={quiet ? undefined : 'mic'} onPress={() => setReplyOpen(true)} />}
          </>
        );
      case 'build':
        return (
          <>
            <Task>Almanca kur</Task>
            <Text style={{ fontSize: 26, lineHeight: 34, fontWeight: '700', color: t.c.text }}>{ex.tr}</Text>
            <Arrange key={`${at}`} tiles={ex.tiles} onChange={setDraft} locked={!!outcome} />
          </>
        );
      case 'listen':
        return (
          <>
            <Task>Duyduğunu diz</Task>
            <Player text={ex.accepted[0]} auto />
            <Arrange key={`${at}`} tiles={ex.tiles} onChange={setDraft} locked={!!outcome} />
          </>
        );
      case 'type':
        return (
          <>
            <Task>Almanca yaz</Task>
            <Text style={{ fontSize: 26, lineHeight: 34, fontWeight: '700', color: t.c.text }}>{ex.tr}</Text>
            <TypeField value={draft} onChange={setDraft} onSubmit={() => (outcome ? next() : check())} locked={!!outcome} />
          </>
        );
      case 'say':
        return (
          <>
            <Task>Sesli olarak Almanca söyle</Task>
            <SayPanel key={`${at}`} tr={ex.tr} accepted={ex.accepted} onDone={(ok) => (ok ? (settle({ verdict: 'right', given: '' }), setTimeout(next, 0)) : settle({ verdict: 'wrong', given: '' }))} />
          </>
        );
      default:
        return null;
    }
  };

  const wrong = outcome?.verdict === 'wrong';
  const sol = solution(ex);
  const why = ex.kind === 'gap' ? ex.gap.why : wrong && needsCheck && 'accepted' in ex ? diagnose(outcome.given, ex.accepted) : null;
  const total = queue.length;

  return (
    <Page edges={['top', 'bottom']}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(3), paddingHorizontal: space(3), height: 60 }}>
        <IconButton icon="close" label="Dersten çık" color={t.c.text} onPress={() => setLeaving(true)} />
        <ProgressTrack value={(at + (outcome ? 1 : 0)) / total} color={color} mood={outcome ? (wrong ? 'oops' : 'proud') : 'happy'} />
        <IconButton icon={quiet ? 'keyboard' : 'mic'} label={quiet ? 'Şu an yazarak çalışıyorsun. Konuşmaya dön' : 'Şu an konuşamıyorum, yazayım'} color={t.c.text} onPress={() => !outcome && setQuiet((q) => !q)} />
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: space(5), paddingTop: space(6), gap: space(5) }} keyboardShouldPersistTaps="handled">
        {step.round > 0 ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(2) }}>
            <Icon name="repeat" size={18} color={t.c.info} />
            <Text style={{ fontSize: 16, color: t.c.info }}>Az önce takıldığın cümle</Text>
          </View>
        ) : null}
        {body()}
      </ScrollView>

      {outcome ? (
        <View style={{ backgroundColor: wrong ? t.c.errorBg : t.c.successBg, padding: space(5), gap: space(3) }} accessibilityLiveRegion="polite">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(2) }}>
            <Icon name={wrong ? 'alert' : 'checkCircle'} size={24} color={wrong ? t.c.error : t.c.success} />
            <Text style={{ flex: 1, fontSize: 21, fontWeight: '700', color: wrong ? t.c.error : t.c.success }}>
              {outcome.verdict === 'typo' ? 'Doğru, yazımına dikkat' : wrong ? (ex.kind === 'match' ? 'Bu kelimelere tekrar bakacağız' : 'Doğrusu şöyle') : 'Doğru'}
            </Text>
            {sol.de ? <IconButton icon="volume" label="Tekrar dinle" color={t.c.text} onPress={() => speakGerman(sol.de)} /> : null}
          </View>
          {sol.de && (wrong || outcome.verdict === 'typo' || ex.kind !== 'gap') ? (
            <View style={{ gap: 2 }}>
              <Text style={{ fontFamily: fonts.deBold, fontSize: 20, lineHeight: 27, color: t.c.text }}>{sol.de}</Text>
              {ex.kind !== 'reply' ? <Text style={{ fontSize: 16, lineHeight: 22, color: t.c.text }}>{sol.tr}</Text> : null}
            </View>
          ) : null}
          {why ? <Text style={{ fontSize: 16, lineHeight: 23, color: t.c.text }}>{why}</Text> : null}
          {ex.kind === 'reply' && !wrong ? <Text style={{ fontSize: 16, lineHeight: 23, color: t.c.text }}>Şimdi aynı soruya bir de kendin için cevap ver.</Text> : null}
          <Button label={wrong && sol.de ? (quiet ? 'Devam' : 'Sesli tekrar ettim, devam') : 'Devam'} onPress={next} />
        </View>
      ) : !isGraded(ex) ? (
        <View style={{ padding: space(5) }}>
          <Button label={ex.kind === 'intro' ? 'Başla' : 'Anladım'} onPress={next} />
        </View>
      ) : needsCheck ? (
        <View style={{ padding: space(5) }}>
          <Button label="Kontrol et" onPress={check} disabled={!draft.trim()} />
        </View>
      ) : null}

      <Sheet visible={leaving} onClose={() => setLeaving(false)}>
        <View style={{ gap: space(4) }}>
          <Text style={{ fontSize: 22, fontWeight: '700', color: t.c.text }}>Dersten çıkılsın mı?</Text>
          <Text style={{ fontSize: 17, lineHeight: 24, color: t.c.textMuted }}>Bu dersteki ilerlemen kaydedilmez.</Text>
          <Button label="Derse devam et" onPress={() => setLeaving(false)} />
          <Button label="Çık" variant="secondary" onPress={() => navigation.goBack()} />
        </View>
      </Sheet>
    </Page>
  );
};
