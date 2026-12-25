import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import { heardWords, stripPunctuation } from '../../course/text';
import { soundHint } from '../../course/sounds';
import { useTheme } from '../../context/SettingsContext';
import { fonts, radius, space } from '../../theme';
import { Icon } from '../Icon';
import { canRecognise, listenOnce } from '../recognise';
import { speakGerman } from '../speak';
import { Text } from '../Text';
import { Button, IconButton } from '../ui';

/** Sound cues shown since the app was opened, so each one appears once. */
const seenHints = new Set<string>();

interface Props {
  tr: string;
  accepted: string[];
  /** the learner's own judgement after comparing with the model */
  onDone: (ok: boolean) => void;
  labels?: { bad: string; good: string };
}

/**
 * Turkish prompt → say it in German from memory → compare with the model.
 * Speech recognition only ticks off the words it understood; it never
 * decides, because it mishears learners (and writes "30" for "dreißig").
 */
export const SayPanel: React.FC<Props> = ({ tr, accepted, onDone, labels }) => {
  const t = useTheme();
  const [hints, setHints] = useState(0);
  const [phase, setPhase] = useState<'ask' | 'listening' | 'compare'>('ask');
  const [heard, setHeard] = useState<string[] | null>(null);
  const [mic, setMic] = useState(canRecognise());
  const cancel = useRef<(() => void) | null>(null);
  const gone = useRef(false);
  useEffect(() => {
    gone.current = false;
    return () => {
      gone.current = true;
      cancel.current?.();
    };
  }, []);

  const best = useMemo(() => {
    if (!heard) return null;
    let top = { sentence: accepted[0], ...heardWords(accepted[0], heard[0]) };
    const score = (x: { words: boolean[] }) => x.words.filter(Boolean).length / x.words.length;
    accepted.forEach((a) =>
      heard.forEach((h) => {
        const r = { sentence: a, ...heardWords(a, h) };
        if (score(r) > score(top)) top = r;
      }),
    );
    return top;
  }, [heard, accepted]);

  const model = best?.sentence ?? accepted[0];
  const words = stripPunctuation(accepted[0]).split(' ');
  const [cue, setCue] = useState<string | null>(null);

  function compare(result: string[] | null) {
    setHeard(result);
    setPhase('compare');
    const hint = soundHint(accepted[0], seenHints);
    if (hint) {
      seenHints.add(hint.id);
      setCue(hint.text);
    }
    speakGerman(accepted[0]);
  }
  function record() {
    setPhase('listening');
    cancel.current = listenOnce((result) => {
      if (gone.current) return;
      if (!canRecognise()) setMic(false);
      compare(result);
    });
  }

  return (
    <View style={{ gap: space(6) }}>
      <Text style={{ fontSize: 26, lineHeight: 34, fontWeight: '700', color: t.c.text }}>{tr}</Text>

      {phase !== 'compare' ? (
        <>
          <Text style={{ fontFamily: fonts.de, fontSize: 20, lineHeight: 28, minHeight: 28, color: t.c.textMuted }}>
            {hints > 0 ? `${words.slice(0, hints).join(' ')} …` : ' '}
          </Text>
          <View style={{ gap: space(3) }}>
            {mic ? (
              <Button label={phase === 'listening' ? 'Dinliyorum. Bitince dokun' : 'Konuş'} icon="mic" onPress={phase === 'listening' ? () => cancel.current?.() : record} />
            ) : (
              <Button label="Sesli söyledim" icon="mic" onPress={() => compare(null)} />
            )}
            <View style={{ flexDirection: 'row', gap: space(3) }}>
              <Button label="İpucu" icon="bulb" variant="secondary" onPress={() => setHints((n) => n + 1)} disabled={hints >= words.length} style={{ flex: 1 }} />
              {mic ? <Button label="Mikrofonsuz" variant="secondary" onPress={() => compare(null)} disabled={phase === 'listening'} style={{ flex: 1 }} /> : null}
            </View>
          </View>
        </>
      ) : (
        <>
          <View style={{ backgroundColor: t.c.surfaceAlt, borderRadius: radius.card, padding: space(5), gap: space(3) }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(2) }}>
              <Text style={{ flex: 1, fontFamily: fonts.deBold, fontSize: 24, lineHeight: 32, color: t.c.text }}>
                {best
                  ? stripPunctuation(model)
                      .split(' ')
                      .map((w, i) => (
                        <Text key={i} style={{ fontFamily: fonts.deBold, color: best.words[i] ? t.c.success : t.c.text, textDecorationLine: best.words[i] ? 'none' : 'underline' }}>
                          {i ? ' ' : ''}
                          {w}
                        </Text>
                      ))
                  : model}
              </Text>
              <IconButton icon="volume" label="Tekrar dinle" color={t.c.text} onPress={() => speakGerman(accepted[0])} />
            </View>
            {best ? (
              <Text style={{ fontSize: 15, lineHeight: 21, color: t.c.textMuted }}>
                {best.orderOff ? 'Sıraya dikkat: kelimeler tamam ama yerleri farklı.' : best.words.every(Boolean) ? 'Her kelime anlaşıldı.' : 'Altı çizili kelimeler anlaşılmadı. Mikrofon da yanılabilir; kararı sen ver.'}
              </Text>
            ) : null}
            {cue ? (
              <View style={{ flexDirection: 'row', gap: space(2) }}>
                <Icon name="bulb" size={18} color={t.c.info} />
                <Text style={{ flex: 1, fontSize: 15, lineHeight: 21, color: t.c.text }}>{cue}</Text>
              </View>
            ) : null}
          </View>
          <Text style={{ fontSize: 16, color: t.c.textMuted }}>Şimdi bir kez daha sesli söyle. Nasıldı?</Text>
          <View style={{ flexDirection: 'row', gap: space(3) }}>
            <Button label={labels?.bad ?? 'Olmadı'} variant="secondary" onPress={() => onDone(false)} style={{ flex: 1 }} />
            <Button label={labels?.good ?? 'Söyleyebildim'} onPress={() => onDone(true)} style={{ flex: 1.400 }} />
          </View>
        </>
      )}
    </View>
  );
};
