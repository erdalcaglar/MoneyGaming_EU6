import { Platform } from 'react-native';
import * as Speech from 'expo-speech';

/** German voices on this device; `known` is false until the device has answered. */
const voices = { known: false, main: undefined as string | undefined, second: undefined as string | undefined };

/** Looks for German voices. Browsers fill their list late, so this retries for a moment. */
export async function initVoices(): Promise<void> {
  for (let i = 0; i < 6; i += 1) {
    const all = await Speech.getAvailableVoicesAsync().catch(() => []);
    if (all.length) {
      const german = all.filter((v) => /^de\b/i.test(v.language)).sort((a, b) => Number(/enhanced|premium|natural/i.test(b.quality + b.name)) - Number(/enhanced|premium|natural/i.test(a.quality + a.name)));
      voices.known = true;
      voices.main = german[0]?.identifier;
      voices.second = german.find((v) => v.identifier !== german[0]?.identifier)?.identifier;
      return;
    }
    await new Promise((r) => setTimeout(r, 400));
  }
}

/**
 * False when listening exercises make no sense here: the device answered and
 * has no German voice, or the browser never offered any voice at all.
 */
export const canHearGerman = () => (voices.known ? !!voices.main : Platform.OS !== 'web');

interface Options {
  slow?: boolean;
  /** use the other voice, or a different pitch when the device only has one */
  second?: boolean;
  onDone?: () => void;
}

export function speakGerman(text: string, { slow, second, onDone }: Options = {}): void {
  try {
    Speech.stop();
    Speech.speak(text.replace(/…/g, ''), {
      language: 'de-DE',
      voice: second ? voices.second ?? voices.main : voices.main,
      pitch: second && !voices.second ? 0.75 : 1,
      rate: slow ? 0.7 : 1,
      onDone,
      onError: onDone,
    });
  } catch {
    onDone?.();
  }
}

export const stopSpeaking = () => {
  try {
    Speech.stop();
  } catch {
    // nothing to stop
  }
};

/** Reads a dialogue with a short pause between speakers. Returns a cancel function. */
export function speakLines(lines: { who: 'A' | 'B'; de: string }[], onEnd: () => void): () => void {
  let cancelled = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const next = (i: number) => {
    if (cancelled) return;
    if (i >= lines.length) return onEnd();
    let moved = false;
    speakGerman(lines[i].de, {
      second: lines[i].who === 'B',
      onDone: () => {
        if (moved) return;
        moved = true;
        timer = setTimeout(() => next(i + 1), 450);
      },
    });
  };
  next(0);
  return () => {
    cancelled = true;
    clearTimeout(timer);
    stopSpeaking();
  };
}
