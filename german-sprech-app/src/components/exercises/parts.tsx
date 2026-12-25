import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, PressableStateCallbackType, TextInput, View } from 'react-native';
import { shuffle } from '../../course/generate';
import { Word } from '../../course/types';
import { useTheme } from '../../context/SettingsContext';
import { fonts, radius, space } from '../../theme';
import { Icon } from '../Icon';
import { speakGerman } from '../speak';
import { Text } from '../Text';
import { Button } from '../ui';

type PressState = PressableStateCallbackType & { hovered?: boolean };

export const Task: React.FC<{ children: string }> = ({ children }) => {
  const t = useTheme();
  return <Text style={{ fontSize: 17, lineHeight: 23, color: t.c.textMuted }}>{children}</Text>;
};

/** Big play button with a slower option next to it. */
export const Player: React.FC<{ text: string; auto?: boolean }> = ({ text, auto }) => {
  const t = useTheme();
  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => speakGerman(text), 250);
    return () => clearTimeout(id);
  }, [auto, text]);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(3) }}>
      <Pressable
        onPress={() => speakGerman(text)}
        accessibilityRole="button"
        accessibilityLabel="Dinle"
        style={({ pressed }) => ({ width: 76, height: 76, borderRadius: 38, alignItems: 'center', justifyContent: 'center', backgroundColor: t.c.primary, opacity: pressed ? 0.75 : 1 })}
      >
        <Icon name="volume" size={34} color={t.c.onPrimary} />
      </Pressable>
      <Button label="Yavaş" variant="secondary" onPress={() => speakGerman(text, { slow: true })} />
    </View>
  );
};

export type OptionState = 'idle' | 'picked' | 'right' | 'wrong' | 'faded';

export const Options: React.FC<{ options: string[]; german?: boolean; stateOf: (o: string) => OptionState; onPick: (o: string) => void; disabled: boolean }> = ({ options, german, stateOf, onPick, disabled }) => {
  const t = useTheme();
  return (
    <View style={{ gap: space(3) }} accessibilityRole="radiogroup">
      {options.map((o, i) => {
        const s = stateOf(o);
        const line = s === 'right' ? t.c.success : s === 'wrong' ? t.c.error : s === 'picked' ? t.c.text : t.c.border;
        return (
          <Pressable
            key={o}
            onPress={() => onPick(o)}
            disabled={disabled}
            accessibilityRole="radio"
            accessibilityState={{ checked: s === 'picked' || s === 'right' || s === 'wrong' }}
            style={(p: PressState) => ({
              minHeight: 60,
              flexDirection: 'row',
              alignItems: 'center',
              gap: space(3),
              paddingHorizontal: space(4),
              paddingVertical: space(3),
              borderRadius: radius.control,
              borderWidth: 2,
              borderColor: p.hovered && s === 'idle' ? t.c.text : line,
              backgroundColor: s === 'right' ? t.c.successBg : s === 'wrong' ? t.c.errorBg : s === 'picked' ? t.c.primary : p.pressed ? t.c.surfaceAlt : t.c.surface,
              opacity: s === 'faded' ? 0.5 : 1,
            })}
          >
            <Text style={{ width: 16, fontSize: 15, color: s === 'picked' ? t.c.onPrimary : t.c.textMuted }}>{i + 1}</Text>
            <Text style={{ flex: 1, fontFamily: german ? fonts.deBold : fonts.body, fontSize: 18, lineHeight: 24, color: s === 'picked' ? t.c.onPrimary : t.c.text }}>{o}</Text>
            {s === 'right' ? <Icon name="check" color={t.c.success} strokeWidth={3} /> : s === 'wrong' ? <Icon name="close" color={t.c.error} strokeWidth={3} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
};

const Tile: React.FC<{ label: string; onPress: () => void; used?: boolean; disabled?: boolean }> = ({ label, onPress, used, disabled }) => {
  const t = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={used || disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!used }}
      style={(p: PressState) => ({
        minHeight: 48,
        paddingHorizontal: space(4),
        justifyContent: 'center',
        borderRadius: radius.chip,
        borderWidth: 2,
        borderColor: used ? t.c.surfaceAlt : p.hovered ? t.c.text : t.c.border,
        backgroundColor: used ? t.c.surfaceAlt : p.pressed ? t.c.surfaceAlt : t.c.surface,
      })}
    >
      <Text style={{ fontFamily: fonts.deBold, fontSize: 19, color: used ? 'transparent' : t.c.text }}>{label}</Text>
    </Pressable>
  );
};

/** Tap tiles to line them up; tap a placed tile to take it back. */
export const Arrange: React.FC<{ tiles: string[]; onChange: (sentence: string) => void; locked: boolean }> = ({ tiles, onChange, locked }) => {
  const t = useTheme();
  const [placed, setPlaced] = useState<number[]>([]);
  const put = (next: number[]) => {
    setPlaced(next);
    onChange(next.map((i) => tiles[i]).join(' '));
  };
  return (
    <View style={{ gap: space(6) }}>
      <View style={{ minHeight: 124, borderBottomWidth: 2, borderTopWidth: 2, borderColor: t.c.border, paddingVertical: space(3), flexDirection: 'row', flexWrap: 'wrap', alignContent: 'flex-start', gap: space(2) }}>
        {placed.map((i) => (
          <Tile key={i} label={tiles[i]} disabled={locked} onPress={() => put(placed.filter((x) => x !== i))} />
        ))}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space(2), justifyContent: 'center' }}>
        {tiles.map((w, i) => (
          <Tile key={i} label={w} used={placed.includes(i)} disabled={locked} onPress={() => put([...placed, i])} />
        ))}
      </View>
    </View>
  );
};

/** Two columns; pick one on each side. `onDone` gets the number of wrong attempts. */
export const Match: React.FC<{ pairs: Word[]; onDone: (misses: number) => void }> = ({ pairs, onDone }) => {
  const t = useTheme();
  const right = useMemo(() => shuffle(pairs, Math.random), [pairs]);
  const [solved, setSolved] = useState<string[]>([]);
  const [pick, setPick] = useState<{ side: 'de' | 'tr'; de: string } | null>(null);
  const [flash, setFlash] = useState<{ de: string; tr: string } | null>(null);
  const [misses, setMisses] = useState(0);

  function tap(side: 'de' | 'tr', w: Word) {
    if (side === 'de') speakGerman(w.de);
    if (!pick || pick.side === side) return setPick({ side, de: w.de });
    if (pick.de === w.de) {
      const next = [...solved, w.de];
      setSolved(next);
      setPick(null);
      if (next.length === pairs.length) onDone(misses);
    } else {
      setFlash(side === 'de' ? { de: w.de, tr: pick.de } : { de: pick.de, tr: w.de });
      setMisses((n) => n + 1);
      setPick(null);
      setTimeout(() => setFlash(null), 500);
    }
  }
  const cell = (side: 'de' | 'tr', w: Word) => {
    const done = solved.includes(w.de);
    const on = pick?.side === side && pick.de === w.de;
    const bad = flash?.[side] === w.de;
    return (
      <Pressable
        key={w.de}
        onPress={() => tap(side, w)}
        disabled={done || !!flash}
        accessibilityRole="button"
        accessibilityLabel={side === 'de' ? w.de : w.tr}
        accessibilityState={{ selected: on, disabled: done }}
        style={(p: PressState) => ({
          minHeight: 54,
          paddingHorizontal: space(3),
          paddingVertical: space(2),
          justifyContent: 'center',
          borderRadius: radius.control,
          borderWidth: 2,
          borderColor: bad ? t.c.error : on ? t.c.text : done ? t.c.successBg : p.hovered ? t.c.text : t.c.border,
          backgroundColor: bad ? t.c.errorBg : done ? t.c.successBg : on ? t.c.primary : t.c.surface,
        })}
      >
        <Text style={{ fontFamily: side === 'de' ? fonts.deBold : fonts.body, fontSize: 17, lineHeight: 21, color: done ? t.c.success : on ? t.c.onPrimary : t.c.text }}>{side === 'de' ? w.de : w.tr}</Text>
      </Pressable>
    );
  };
  return (
    <View style={{ flexDirection: 'row', gap: space(3) }}>
      <View style={{ flex: 1, gap: space(2.500) }}>{pairs.map((w) => cell('de', w))}</View>
      <View style={{ flex: 1, gap: space(2.500) }}>{right.map((w) => cell('tr', w))}</View>
    </View>
  );
};

/** Text field with the four letters a Turkish keyboard lacks (or hides). */
export const TypeField: React.FC<{ value: string; onChange: (v: string) => void; onSubmit: () => void; locked: boolean }> = ({ value, onChange, onSubmit, locked }) => {
  const t = useTheme();
  return (
    <View style={{ gap: space(3) }}>
      <TextInput
        value={value}
        onChangeText={onChange}
        onSubmitEditing={onSubmit}
        editable={!locked}
        autoFocus
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        placeholder="Almanca yaz"
        placeholderTextColor={t.c.textMuted}
        accessibilityLabel="Almanca cevabın"
        style={{ minHeight: 64, borderWidth: 2, borderColor: t.c.border, borderRadius: radius.control, paddingHorizontal: space(4), fontFamily: fonts.deBold, fontSize: 21, color: t.c.text, backgroundColor: t.c.surface }}
      />
      <View style={{ flexDirection: 'row', gap: space(2) }}>
        {['ä', 'ö', 'ü', 'ß'].map((ch) => (
          <Tile key={ch} label={ch} disabled={locked} onPress={() => onChange(value + ch)} />
        ))}
      </View>
    </View>
  );
};
