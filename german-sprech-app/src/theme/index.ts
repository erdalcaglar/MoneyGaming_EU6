export type Scheme = 'light' | 'dark';

/** Colour pair for a word chip: soft fill + readable text on it. */
export interface Tone {
  bg: string;
  fg: string;
}
/** Nouns and their articles share a tone per gender (der blue, die rose, das green). */
export type ToneKey = 'der' | 'die' | 'das' | 'verb' | 'adjective' | 'pronoun' | 'neutral';

export interface Palette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  textMuted: string;
  /** town-sign yellow: the main action and "you are here" */
  primary: string;
  onPrimary: string;
  accent: string;
  success: string;
  successBg: string;
  error: string;
  errorBg: string;
  info: string;
  overlay: string;
  tones: Record<ToneKey, Tone>;
}

export const palettes: Record<Scheme, Palette> = {
  light: {
    bg: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceAlt: '#EFF1F4',
    border: '#D5DAE1',
    text: '#12161C',
    textMuted: '#566070',
    primary: '#FFCC00',
    onPrimary: '#12161C',
    accent: '#1F5FD0',
    success: '#17723F',
    successBg: '#D9F3E3',
    error: '#B3261E',
    errorBg: '#FCE1DE',
    info: '#8A5A00',
    overlay: 'rgba(18,22,28,0.5)',
    tones: {
      der: { bg: '#DCE7FF', fg: '#1B3F99' },
      die: { bg: '#FFDDE2', fg: '#96192E' },
      das: { bg: '#DDF2D2', fg: '#2B6116' },
      verb: { bg: '#E9E0FF', fg: '#4A2A9C' },
      adjective: { bg: '#D2EFF1', fg: '#0E575E' },
      pronoun: { bg: '#12161C', fg: '#FFFFFF' },
      neutral: { bg: '#E4E8EE', fg: '#2F3946' },
    },
  },
  dark: {
    bg: '#101419',
    surface: '#1A2028',
    surfaceAlt: '#262E39',
    border: '#36404E',
    text: '#F2F4F7',
    textMuted: '#A3AEBE',
    primary: '#FFCC00',
    onPrimary: '#12161C',
    accent: '#8DB4FF',
    success: '#6FDB9C',
    successBg: '#12351F',
    error: '#FF9A92',
    errorBg: '#471A17',
    info: '#F2B550',
    overlay: 'rgba(0,0,0,0.65)',
    tones: {
      der: { bg: '#1C3063', fg: '#BDD0FF' },
      die: { bg: '#5C1F2B', fg: '#FFC4CC' },
      das: { bg: '#27481A', fg: '#C3ECAF' },
      verb: { bg: '#37266F', fg: '#D8CAFF' },
      adjective: { bg: '#0F4449', fg: '#A9E6EA' },
      pronoun: { bg: '#F2F4F7', fg: '#12161C' },
      neutral: { bg: '#2B3442', fg: '#D6DCE6' },
    },
  },
};

/**
 * Barlow follows the plain, rounded grotesques of road and railway signs;
 * the semi-condensed cut carries station names and headings.
 * `de`/`deBold` mark German text and stay separate so it can be restyled alone.
 */
export const fonts = {
  body: 'Barlow_500Medium',
  bold: 'Barlow_700Bold',
  sign: 'BarlowSemiCondensed_700Bold',
  de: 'Barlow_500Medium',
  deBold: 'Barlow_700Bold',
};

export const space = (n: number) => n * 4;
export const radius = { chip: 10, control: 14, card: 16, sheet: 22 };
export const CONTENT_MAX_WIDTH = 680;
export const WIDE_BREAKPOINT = 900;

export interface Theme {
  scheme: Scheme;
  c: Palette;
}
