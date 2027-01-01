import raw from './data.json';

export type Lang = 'en' | 'pl';
export type Text = Record<Lang, string>;
export interface Category { id: string; name: Text; icon: string; signals: string[]; format: Text }
export interface Signal { id: string; name: Text; icon: string; gestures: string[] }

export const data = raw as unknown as {
  categories: Category[]; signals: Signal[]; icons: string[];
  presets: { id: string; name: Text; items: unknown[] }[];
};
export const signalById = new Map(data.signals.map((s) => [s.id, s]));
export const categoryById = new Map(data.categories.map((c) => [c.id, c]));
export const categoryOf = (signal: string) => data.categories.find((c) => c.signals.includes(signal));

/** Same limit as MAX_ENTRIES in the mod */
export const MAX = 10;
export const FALLBACK_ICON = 'IconStar';

/** Empty fields come from the signal. "-" as gesture or message: none */
export interface Action {
  kind: 'a'; uid: string; signal: string; name: string; icon: string; gesture: string; message: string; script: string; where: 0 | 1 | 2;
}
export interface Menu { kind: 'm'; uid: string; category: string; name: string; icon: string; children: Action[] }
export type Entry = Action | Menu;
export interface Wheel { name: string; items: Entry[] }

let counter = 0;
export const uid = () => `e${Date.now().toString(36)}${counter++}`;
export const newAction = (signal = '', rest: Partial<Action> = {}): Action =>
  ({ kind: 'a', uid: uid(), signal, name: '', icon: '', gesture: '', message: '', script: '', where: 0, ...rest });
export const newMenu = (category = '', children: Action[] = [], rest: Partial<Menu> = {}): Menu =>
  ({ kind: 'm', uid: uid(), category, name: '', icon: '', children, ...rest });

export const baseName = (e: Entry, lang: Lang) =>
  (e.kind === 'm' ? categoryById.get(e.category) : signalById.get(e.signal))?.name[lang] ?? '?';
export const nameOf = (e: Entry, lang: Lang) => e.name || baseName(e, lang);
export const baseIcon = (e: Entry) =>
  (e.kind === 'm' ? categoryById.get(e.category) : signalById.get(e.signal))?.icon ?? FALLBACK_ICON;
export const iconOf = (e: Entry) => e.icon || baseIcon(e);

/** A path to a .paa can not be shown in the browser */
export const isPath = (icon: string) => /[\\/.]/.test(icon);
export const iconUrl = (icon: string) => `${import.meta.env.BASE_URL}icons/${data.icons.includes(icon) ? icon : FALLBACK_ICON}.png`;

/** What the others see, same rules as fnc_buildWheel.sqf */
export const messageOf = (a: Action, lang: Lang) => {
  if (a.message === '-') return '';
  if (a.message) return a.message;
  if (a.name) return a.name.toUpperCase();
  const format = categoryOf(a.signal)?.format[lang] ?? '%1';
  return format.replace('%1', baseName(a, lang)).toUpperCase();
};

export const isSingleRing = (w: Wheel) => w.items.every((e) => e.kind === 'a');

export type Problem = 'noEntries' | 'tooMany' | 'emptyMenu' | 'fullMenu' | 'noName';
export const problems = (w: Wheel): { uid?: string; problem: Problem }[] => {
  const found: { uid?: string; problem: Problem }[] = [];
  if (w.items.length === 0) found.push({ problem: 'noEntries' });
  if (w.items.length > MAX) found.push({ problem: 'tooMany' });
  const check = (e: Entry) => {
    if (!e.name && !(e.kind === 'm' ? e.category : e.signal)) found.push({ uid: e.uid, problem: 'noName' });
  };
  for (const e of w.items) {
    check(e);
    if (e.kind !== 'm') continue;
    if (e.children.length === 0) found.push({ uid: e.uid, problem: 'emptyMenu' });
    if (e.children.length > MAX) found.push({ uid: e.uid, problem: 'fullMenu' });
    e.children.forEach(check);
  }
  return found;
};
