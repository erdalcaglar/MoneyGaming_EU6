import { Platform } from 'react-native';

/** Speech recognition exists only in some browsers (Chrome, Edge, Safari). */
interface Recognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onresult: ((e: { results: { [i: number]: { transcript: string }; length: number }[] }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}
type Ctor = new () => Recognition;

const ctor = (): Ctor | undefined => {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return undefined;
  const w = window as unknown as { SpeechRecognition?: Ctor; webkitSpeechRecognition?: Ctor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

let refused = false;
/** Becomes false for good once the microphone has been refused. */
export const canRecognise = () => !refused && !!ctor();

/** Listens once. `done` gets all readings of what was said, or null when nothing was understood. Returns a function that ends listening. */
export function listenOnce(done: (heard: string[] | null) => void): () => void {
  const C = ctor();
  if (!C) {
    done(null);
    return () => {};
  }
  const rec = new C();
  let finished = false;
  // An unanswered permission prompt never reports back, so nobody waits forever.
  const limit = setTimeout(() => finish(null), 20000);
  const finish = (x: string[] | null) => {
    if (finished) return;
    finished = true;
    clearTimeout(limit);
    done(x);
  };
  rec.lang = 'de-DE';
  rec.interimResults = false;
  rec.maxAlternatives = 5;
  rec.onresult = (e) => {
    const r = e.results[0];
    finish(Array.from({ length: r.length }, (_, i) => r[i].transcript));
  };
  rec.onerror = (e) => {
    // "no-speech" just means silence; anything about permission or service is final.
    if (e.error !== 'no-speech' && e.error !== 'aborted') refused = true;
    finish(null);
  };
  rec.onend = () => finish(null);
  try {
    rec.start();
  } catch {
    finish(null);
  }
  return () => {
    try {
      rec.stop();
    } catch {
      // never started
    }
    // A result may still arrive just after stopping.
    setTimeout(() => finish(null), 1200);
  };
}
