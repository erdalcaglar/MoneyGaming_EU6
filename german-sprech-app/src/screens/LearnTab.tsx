import React, { useEffect, useMemo, useRef } from 'react';
import { Pressable, PressableStateCallbackType, ScrollView, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { LEVELS, Station, stationsOf, units } from '../course';
import { Unit } from '../course/types';
import { Icon } from '../components/Icon';
import { Text } from '../components/Text';
import { TownSign } from '../components/TownSign';
import { Tram } from '../components/Tram';
import { Button, Segmented } from '../components/ui';
import { WeekRow } from '../components/WeekRow';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/SettingsContext';
import { fonts, space } from '../theme';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type PressState = PressableStateCallbackType & { hovered?: boolean };

const ROW = 78;
const LINE_X = 24;

const StationRow: React.FC<{ s: Station; first: boolean; last: boolean; here: boolean; best?: number; onPress: () => void }> = ({ s, first, last, here, best, onPress }) => {
  const t = useTheme();
  const done = best !== undefined;
  const c = s.unit.color;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${s.title}, ${s.tr}${done ? `, tamamlandı, yüzde ${Math.round(best * 100)}` : ''}${here ? ', sıradaki ders' : ''}`}
      style={(p: PressState) => ({ minHeight: ROW, flexDirection: 'row', alignItems: 'center', borderRadius: 14, backgroundColor: p.pressed || p.hovered ? t.c.surfaceAlt : 'transparent' })}
    >
      {/* the track */}
      <View style={{ position: 'absolute', left: LINE_X - 5, width: 10, top: first ? '50%' : 0, bottom: last ? '50%' : 0, backgroundColor: c }} />
      <View style={{ width: LINE_X * 2, alignItems: 'center' }}>
        <View style={{ width: last ? 38 : 30, height: last ? 38 : 30, borderRadius: last ? 9 : 19, borderWidth: 6, borderColor: c, backgroundColor: done ? c : t.c.bg, alignItems: 'center', justifyContent: 'center' }}>
          {done ? <Icon name="check" size={16} color="#FFFFFF" strokeWidth={4} /> : null}
        </View>
      </View>
      <View style={{ flex: 1, paddingLeft: space(2), paddingRight: space(2), alignItems: 'flex-start' }}>
        {here ? (
          <TownSign title={s.title} sub={s.tr} compact />
        ) : (
          <>
            <Text style={{ fontFamily: fonts.sign, fontSize: 20, lineHeight: 25, color: t.c.text }}>{s.title}</Text>
            <Text style={{ fontSize: 16, lineHeight: 21, color: t.c.textMuted }}>{s.tr}</Text>
          </>
        )}
      </View>
      {here ? <Tram width={74} /> : done ? <Text style={{ fontSize: 16, color: t.c.textMuted, paddingRight: space(2) }}>%{Math.round(best * 100)}</Text> : null}
    </Pressable>
  );
};

const LineSection: React.FC<{ unit: Unit; hereId?: string; onOpen: (s: Station) => void }> = ({ unit, hereId, onOpen }) => {
  const t = useTheme();
  const { stations } = useProgress();
  const list = stationsOf(unit);
  const done = list.filter((s) => stations[s.id]).length;
  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(3), marginBottom: space(3) }}>
        <View style={{ width: 48, height: 48, borderRadius: 8, backgroundColor: unit.color, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontFamily: fonts.sign, fontSize: 23, lineHeight: 28, color: '#FFFFFF' }}>U{unit.line}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: fonts.sign, fontSize: 25, lineHeight: 30, color: t.c.text }}>{unit.title}</Text>
          <Text style={{ fontSize: 16, lineHeight: 21, color: t.c.textMuted }}>{unit.tr}</Text>
        </View>
        <Text style={{ fontSize: 16, color: t.c.textMuted }}>
          {done}/{list.length}
        </Text>
      </View>
      {list.map((s, i) => (
        <StationRow key={s.id} s={s} first={i === 0} last={i === list.length - 1} here={s.id === hereId} best={stations[s.id]?.best} onPress={() => onOpen(s)} />
      ))}
    </View>
  );
};

/** The course as a network map: a unit is a line, a lesson is a station. */
export const LearnTab: React.FC = () => {
  const t = useTheme();
  const nav = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { level, setLevel, stations, due, streak, xpToday, goal } = useProgress();
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const list = useMemo(() => units.filter((u) => u.level === level), [level]);
  const here = useMemo(() => list.flatMap(stationsOf).find((s) => !stations[s.id]), [list, stations]);
  const line = here?.unit ?? list[list.length - 1];
  const open = (s: Station) => nav.navigate('Lesson', { stationId: s.id });
  const wide = width >= 1180;

  useEffect(() => scroll.current?.scrollTo({ y: 0, animated: false }), [level]);

  const today = (
    <View style={{ gap: space(5) }}>
      <View style={{ gap: space(2) }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 17, fontWeight: '700', color: t.c.text }}>Bugün</Text>
          <Text style={{ fontSize: 17, color: t.c.textMuted }}>
            {xpToday}/{goal} puan
          </Text>
        </View>
        <View style={{ height: 12, borderRadius: 6, backgroundColor: t.c.surfaceAlt, overflow: 'hidden' }}>
          <View style={{ height: 12, borderRadius: 6, width: `${Math.min(100, (xpToday / goal) * 100)}%`, backgroundColor: xpToday >= goal ? t.c.success : t.c.primary }} />
        </View>
      </View>
      <WeekRow />
      {due.length > 0 ? (
        <Pressable onPress={() => nav.navigate('Review')} accessibilityRole="button" style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: space(3), padding: space(4), borderRadius: 14, backgroundColor: t.c.surfaceAlt, opacity: pressed ? 0.75 : 1 })}>
          <Icon name="repeat" size={26} color={t.c.text} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: t.c.text }}>Önce tekrar: {due.length} cümle</Text>
            <Text style={{ fontSize: 16, lineHeight: 21, color: t.c.textMuted }}>Unutmadan hatırlamak yeni dersten daha değerli.</Text>
          </View>
          <Icon name="chevronRight" color={t.c.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );

  return (
    <ScrollView ref={scroll} style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: space(12) }}>
      {/* you are here */}
      <View style={{ backgroundColor: line.color, paddingTop: insets.top + space(4) }}>
        <View style={{ width: '100%', maxWidth: wide ? 1080 : 680, alignSelf: 'center', paddingHorizontal: space(5) }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: space(6) }}>
            <Text style={{ fontSize: 17, fontWeight: '700', color: '#FFFFFF' }}>
              U{line.line} {line.title}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(1.500) }} accessibilityLabel={`${streak} gün üst üste`}>
              <Icon name="flame" size={22} color="#FFFFFF" filled={streak > 0} />
              <Text style={{ fontSize: 19, fontWeight: '700', color: '#FFFFFF' }}>{streak}</Text>
            </View>
          </View>
          <View style={{ alignItems: 'center', gap: space(5) }}>
            <TownSign title={here ? here.title : `${level} tamam!`} sub={here ? here.tr : 'Sıradaki seviyeye geçebilirsin'} />
            {here ? (
              <Button label={here.lesson ? 'Derse başla' : 'Hat sonu sınavına başla'} onPress={() => open(here)} style={{ alignSelf: 'stretch', maxWidth: 420, width: '100%', marginHorizontal: 'auto' }} />
            ) : null}
            <Tram width={Math.min(210, width * 0.5)} mood={here ? 'happy' : 'proud'} />
          </View>
        </View>
        <View style={{ height: 10, backgroundColor: '#12161C' }} />
      </View>

      <View style={{ width: '100%', maxWidth: wide ? 1080 : 680, alignSelf: 'center', padding: space(5), paddingTop: space(6), flexDirection: wide ? 'row' : 'column', gap: wide ? space(14) : space(7) }}>
        {!wide ? today : null}
        <View style={{ flex: wide ? 1 : undefined, gap: space(9) }}>
          <Segmented options={LEVELS.map((l) => ({ value: l, label: l }))} value={level} onChange={setLevel} />
          {list.map((u) => (
            <LineSection key={u.id} unit={u} hereId={here?.id} onOpen={open} />
          ))}
        </View>
        {wide ? <View style={{ width: 340 }}>{today}</View> : null}
      </View>
    </ScrollView>
  );
};
