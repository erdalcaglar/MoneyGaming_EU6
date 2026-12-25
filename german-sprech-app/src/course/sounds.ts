import { normalize } from './text';

/** Pronunciation traps for Turkish speakers, most useful first. */
const HINTS: { id: string; test: RegExp; except?: RegExp; text: string }[] = [
  { id: 'st', test: /(^| )(st|sp)|(auf|ver|be|ge|an)(st|sp)/, text: 'Kelime başındaki "st" ve "sp", "şt" ve "şp" okunur. Araya ses ekleme: "sport" → "şport", "şiport" değil.' },
  { id: 'z', test: /z/, text: '"z" harfi "ts" okunur: "zehn" → "tseen". Türkçedeki z gibi değil.' },
  { id: 'ei', test: /ei/, text: '"ei" → "ay" okunur: "mein" → "mayn". Ters yazılışı "ie" ise uzun "i"dir.' },
  { id: 'eu', test: /eu|äu/, except: /museum/, text: '"eu" ve "äu" → "oy" okunur: "heute" → "hoyte".' },
  { id: 'ich', test: /(ich|ech|öch|üch|äch|euch|eich|lch|nch|rch)/, except: /(sechs|chef)/, text: '"ich"deki ch, "ş" değil: dilini "y" derken durduğu yere koy ve hava üfle.' },
  { id: 'ach', test: /(ach|och|uch|auch)/, except: /(sechs|wachs)/, text: 'a, o, u harfinden sonra "ch" gırtlaktan gelir; "ahh" derken boğazını hafifçe kıs.' },
  { id: 'w', test: /(^| )w/, text: '"w" Türkçedeki v gibi okunur: "Wasser" → "vasa".' },
  { id: 'v', test: /(^| )v/, except: /(^| )(vase|visum|video|verb|november)/, text: 'Almanca kelimelerde "v", "f" okunur: "Vater" → "fata".' },
  { id: 'ie', test: /ie(?!n)/, except: /(familie|linie)/, text: '"ie" uzun "i"dir: "sieben" → "ziibın".' },
  { id: 'j', test: /(^| )j/, except: /(^| )(job|jeans|journal)/, text: '"j" Türkçedeki y gibi okunur: "ja" → "ya".' },
  { id: 'er', test: /er( |$)/, text: 'Kelime sonundaki "-er" yutulur ve kısa bir "a" gibi duyulur: "Kinder" → "kinda".' },
];

/** At most one cue for a sentence, preferring one the learner hasn't seen in this session. */
export function soundHint(de: string, seen: Set<string>): { id: string; text: string } | null {
  const s = normalize(de);
  const fits = HINTS.filter((h) => h.test.test(h.except ? s.split(' ').filter((w) => !h.except!.test(w)).join(' ') : s));
  return fits.find((h) => !seen.has(h.id)) ?? null;
}
