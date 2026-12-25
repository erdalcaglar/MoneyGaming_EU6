import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { exams, PARTS, Question, WRITING_CHECKS } from '../exam/data';
import { Options, OptionState } from '../components/exercises/parts';
import { Icon } from '../components/Icon';
import { canHearGerman, speakGerman, speakLines, stopSpeaking } from '../components/speak';
import { Text } from '../components/Text';
import { Button, Page, TopBar } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/SettingsContext';
import { fonts, radius, space } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Exam'>;
const PLAYS = 2;

const Passage: React.FC<{ children: string }> = ({ children }) => {
  const t = useTheme();
  return (
    <View style={{ backgroundColor: t.c.surfaceAlt, borderRadius: radius.card, padding: space(5) }}>
      <Text style={{ fontFamily: fonts.de, fontSize: 18, lineHeight: 28, color: t.c.text }}>{children}</Text>
    </View>
  );
};

const Quiz: React.FC<{ questions: Question[]; onDone: (score: number) => void; done: boolean }> = ({ questions, onDone, done }) => {
  const t = useTheme();
  const [picked, setPicked] = useState<Record<number, string>>({});
  const complete = Object.keys(picked).length === questions.length;
  return (
    <View style={{ gap: space(8) }}>
      {questions.map((q, i) => (
        <View key={q.q} style={{ gap: space(3) }}>
          <Text style={{ fontFamily: fonts.deBold, fontSize: 20, lineHeight: 27, color: t.c.text }}>
            {i + 1}. {q.q}
          </Text>
          <Options
            german
            options={q.options}
            disabled={done}
            onPick={(o) => setPicked((p) => ({ ...p, [i]: o }))}
            stateOf={(o): OptionState => (done ? (o === q.options[q.answer] ? 'right' : o === picked[i] ? 'wrong' : 'faded') : o === picked[i] ? 'picked' : 'idle')}
          />
          {done ? <Text style={{ fontSize: 17, lineHeight: 24, color: t.c.text }}>{q.why}</Text> : null}
        </View>
      ))}
      {!done ? <Button label="Cevapları kontrol et" disabled={!complete} onPress={() => onDone(questions.filter((q, i) => picked[i] === q.options[q.answer]).length / questions.length)} /> : null}
    </View>
  );
};

const CheckRow: React.FC<{ label: string; on: boolean; onPress: () => void }> = ({ label, on, onPress }) => {
  const t = useTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="checkbox" accessibilityState={{ checked: on }} style={{ flexDirection: 'row', alignItems: 'center', gap: space(3), minHeight: 48 }}>
      <View style={{ width: 28, height: 28, borderRadius: 8, borderWidth: 2, borderColor: on ? t.c.success : t.c.border, backgroundColor: on ? t.c.successBg : 'transparent', alignItems: 'center', justifyContent: 'center' }}>{on ? <Icon name="check" size={18} color={t.c.success} strokeWidth={3} /> : null}</View>
      <Text style={{ flex: 1, fontSize: 17, lineHeight: 23, color: t.c.text }}>{label}</Text>
    </Pressable>
  );
};

export const ExamScreen: React.FC<Props> = ({ route, navigation }) => {
  const t = useTheme();
  const { recordExam } = useProgress();
  const { level, part, index } = route.params;
  const set = exams.find((e) => e.level === level)!;
  const id = `${level}-${part}-${index}`;
  const [score, setScore] = useState<number | null>(null);
  const [plays, setPlays] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<'work' | 'review' | 'sample'>('work');
  const [ticks, setTicks] = useState<Record<string, boolean>>({});
  const [left, setLeft] = useState<number | null>(null);
  const cancel = useRef<(() => void) | null>(null);
  const top = useRef<React.ComponentRef<typeof ScrollView>>(null);

  useEffect(
    () => () => {
      cancel.current?.();
      stopSpeaking();
    },
    [],
  );
  const running = left !== null && left > 0;
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setLeft((s) => (s === null ? null : s - 1)), 1000);
    return () => clearInterval(timer);
  }, [running]);

  const finish = (s: number) => {
    setScore(s);
    recordExam(id, s, Math.round(5 + s * 10));
    top.current?.scrollTo({ y: 0, animated: true });
  };
  const h = { fontFamily: fonts.sign, fontSize: 30, lineHeight: 36, color: t.c.text };
  const body = { fontSize: 18, lineHeight: 26, color: t.c.text };
  const muted = { fontSize: 16, lineHeight: 23, color: t.c.textMuted };
  const words = text.trim().split(/\s+/).filter(Boolean).length;

  const result = score !== null && (part === 'lesen' || part === 'hoeren') ? (
    <View style={{ backgroundColor: score >= 0.6 ? t.c.successBg : t.c.errorBg, borderRadius: radius.card, padding: space(4) }}>
      <Text style={{ fontSize: 19, lineHeight: 26, fontWeight: '700', color: t.c.text }}>
        %{Math.round(score * 100)} doğru. {score >= 0.6 ? 'Sınavda geçmek için gereken %60 sınırının üstündesin.' : 'Sınavda geçmek için %60 gerekir. Açıklamaları oku ve yeniden dene.'}
      </Text>
    </View>
  ) : null;

  const selfCheck = (points: string[], sample: string) => {
    const all = part === 'schreiben' ? [...points, ...WRITING_CHECKS] : points;
    const got = all.filter((x) => ticks[x]).length;
    return (
      <>
        <Text style={{ fontSize: 20, fontWeight: '700', color: t.c.text }}>{part === 'schreiben' ? 'Metnini kontrol et' : 'Bunlardan hangilerini söyledin?'}</Text>
        <View>
          {all.map((x) => (
            <CheckRow key={x} label={x} on={!!ticks[x]} onPress={() => setTicks((s) => ({ ...s, [x]: !s[x] }))} />
          ))}
        </View>
        {phase === 'review' ? (
          <Button
            label="Örnek cevabı göster"
            onPress={() => {
              setPhase('sample');
              setScore(got / all.length);
              recordExam(id, got / all.length, 10);
            }}
          />
        ) : (
          <>
            <Text style={{ fontSize: 20, fontWeight: '700', color: t.c.text }}>Örnek cevap</Text>
            <Passage>{sample}</Passage>
            {part === 'sprechen' ? <Button label="Örneği dinle" icon="volume" variant="secondary" onPress={() => speakGerman(sample)} /> : null}
            <Text style={muted}>Bu tek doğru cevap değil. Kendi metninde olmayan iki kalıbı seç ve yeniden dene.</Text>
            <Button label="Bitir" onPress={() => navigation.goBack()} />
          </>
        )}
      </>
    );
  };

  const content = () => {
    if (part === 'lesen') {
      const x = set.lesen[index];
      return (
        <>
          <Text style={h}>{x.title}</Text>
          {result}
          <Passage>{x.text}</Passage>
          <Quiz questions={x.questions} onDone={finish} done={score !== null} />
        </>
      );
    }
    if (part === 'hoeren') {
      const x = set.hoeren[index];
      const silent = !canHearGerman();
      const over = plays >= PLAYS && score === null;
      return (
        <>
          <Text style={h}>{x.title}</Text>
          {result}
          {silent ? <Text style={body}>Bu cihazda Almanca ses bulunamadı, bu yüzden metin yazılı gösteriliyor.</Text> : <Text style={muted}>Önce soruları oku, sonra dinle. Sınavdaki gibi en fazla iki kez dinleyebilirsin.</Text>}
          {!silent ? (
            <Button
              label={playing ? 'Çalıyor…' : over ? 'İki dinleme hakkın bitti' : plays === 0 ? 'Dinle' : 'Bir kez daha dinle'}
              icon="headphones"
              disabled={playing || over}
              onPress={() => {
                setPlaying(true);
                setPlays((n) => n + 1);
                cancel.current = speakLines(x.lines, () => setPlaying(false));
              }}
            />
          ) : null}
          {score !== null || silent ? <Passage>{x.lines.map((l) => (x.lines.length > 1 ? `– ${l.de}` : l.de)).join('\n')}</Passage> : null}
          <Quiz questions={x.questions} onDone={finish} done={score !== null} />
        </>
      );
    }
    if (part === 'schreiben') {
      const x = set.schreiben;
      return (
        <>
          <Text style={body}>{x.situation}</Text>
          <View style={{ gap: space(1) }}>
            {x.points.map((p) => (
              <Text key={p} style={body}>
                • {p}
              </Text>
            ))}
          </View>
          <TextInput
            value={text}
            onChangeText={setText}
            multiline
            editable={phase === 'work'}
            placeholder="Metnini buraya yaz"
            placeholderTextColor={t.c.textMuted}
            accessibilityLabel="Metnin"
            style={{ minHeight: 220, textAlignVertical: 'top', borderWidth: 2, borderColor: t.c.border, borderRadius: radius.control, padding: space(4), fontFamily: fonts.de, fontSize: 18, lineHeight: 27, color: t.c.text, backgroundColor: t.c.surface }}
          />
          <Text style={{ ...muted, color: words >= x.minWords ? t.c.success : t.c.textMuted }}>
            {words}/{x.minWords} kelime
          </Text>
          {phase === 'work' ? (
            <>
              <Text style={{ fontSize: 20, fontWeight: '700', color: t.c.text }}>Kullanabileceğin kalıplar</Text>
              <View>
                {x.phrases.map((p) => (
                  <Pressable key={p.de} onPress={() => setText((s) => (s ? `${s.trimEnd()}${/[,.!?]$/.test(s.trimEnd()) ? '\n' : ' '}${p.de}` : p.de))} accessibilityRole="button" accessibilityLabel={`${p.de} kalıbını ekle`} style={({ pressed }) => ({ paddingVertical: space(2.500), borderBottomWidth: 1, borderBottomColor: t.c.border, opacity: pressed ? 0.6 : 1 })}>
                    <Text style={{ fontFamily: fonts.deBold, fontSize: 18, lineHeight: 24, color: t.c.text }}>{p.de}</Text>
                    <Text style={muted}>{p.tr}</Text>
                  </Pressable>
                ))}
              </View>
              <Button label="Yazmayı bitirdim" disabled={words < Math.ceil(x.minWords / 2)} onPress={() => setPhase('review')} />
            </>
          ) : (
            selfCheck(x.points, x.sample)
          )}
        </>
      );
    }
    const x = set.sprechen[index];
    return (
      <>
        <Text style={h}>{x.title}</Text>
        <Text style={body}>{x.task}</Text>
        {phase === 'work' ? (
          <>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space(2) }}>
              {x.hints.map((k) => (
                <View key={k} style={{ backgroundColor: t.c.surfaceAlt, borderRadius: 10, paddingHorizontal: space(3), paddingVertical: space(2) }}>
                  <Text style={{ fontFamily: fonts.deBold, fontSize: 17, color: t.c.text }}>{k}</Text>
                </View>
              ))}
            </View>
            <Text style={{ fontFamily: fonts.sign, fontSize: 84, lineHeight: 96, textAlign: 'center', color: left === 0 ? t.c.success : t.c.text }}>{left ?? x.seconds}</Text>
            {left === null ? <Button label="Konuşmaya başla" icon="mic" onPress={() => setLeft(x.seconds)} /> : <Button label={left === 0 ? 'Süre doldu, devam' : 'Bitirdim'} onPress={() => setPhase('review')} />}
          </>
        ) : (
          selfCheck(x.hints, x.sample)
        )}
      </>
    );
  };

  const name = PARTS.find((p) => p.key === part)!;
  return (
    <Page edges={['top', 'bottom']}>
      <TopBar title={`${level} ${name.de}`} onBack={() => navigation.goBack()} />
      <ScrollView ref={top} contentContainerStyle={{ padding: space(5), gap: space(5), paddingBottom: space(10) }} keyboardShouldPersistTaps="handled">
        {content()}
      </ScrollView>
    </Page>
  );
};
