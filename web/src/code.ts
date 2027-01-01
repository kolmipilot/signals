// Code for the Eden module. Format: docs/wheel-code.md, reader: fnc_decodeWheel.sqf and fnc_buildWheel.sqf
import { type Action, type Entry, type Menu, type Wheel, categoryById, newAction, newMenu, signalById } from './model';

const VERSION = 1;

const escape = (s: string) => s.replace(/%/g, '%25').replace(/"/g, '%22').replace(/\r\n|\r|\n/g, '%0A').replace(/\t/g, '    ');
const unescape = (s: string) => s.replace(/%22/g, '"').replace(/%0A/g, '\n').replace(/%25/g, '%');

/** Empty fields at the end are left out */
const trim = (fields: unknown[]) => {
  const out = [...fields];
  while (out.length > 2 && out.at(-1) === '') out.pop();
  return out;
};
const actionItem = (a: Action): unknown[] => {
  const texts = ['a', a.signal, a.name.trim(), a.icon.trim(), a.gesture.trim(), a.message.trim(), a.script.trim()];
  return texts[6] ? [...texts, a.where] : trim(texts);
};
const menuItem = (m: Menu): unknown[] => {
  const head = ['m', m.category, m.name.trim(), m.icon.trim()];
  const children = m.children.map(actionItem);
  const standard = categoryById.get(m.category)?.signals.map((s) => ['a', s]);
  return standard && JSON.stringify(standard) === JSON.stringify(children) ? trim(head) : [...head, children];
};

// JSON without escapes, all special characters are encoded
const print = (v: unknown): string =>
  Array.isArray(v) ? `[${v.map(print).join(',')}]` : typeof v === 'number' ? String(v) : `"${escape(String(v))}"`;

export const encode = (w: Wheel) =>
  print(['KHS', VERSION, w.name.trim(), w.items.map((e) => (e.kind === 'm' ? menuItem(e) : actionItem(e)))]);

// ---- reader
export class CodeError extends Error {
  constructor(public reason: 'format' | 'version') { super(reason); }
}

const parse = (text: string): unknown => {
  let i = 0;
  const space = () => { while (/\s/.test(text[i] ?? '')) i++; };
  const value = (): unknown => {
    space();
    const c = text[i];
    if (c === '[') {
      const out: unknown[] = [];
      i++; space();
      if (text[i] === ']') { i++; return out; }
      for (;;) {
        out.push(value()); space();
        if (text[i] === ',') { i++; continue; }
        if (text[i] === ']') { i++; return out; }
        throw new CodeError('format');
      }
    }
    if (c === '"') {
      let out = '';
      for (i++; i < text.length; i++) {
        if (text[i] !== '"') { out += text[i]; continue; }
        if (text[i + 1] === '"') { out += '"'; i++; continue; }
        i++;
        return unescape(out);
      }
      throw new CodeError('format');
    }
    const number = /^-?\d+(\.\d+)?/.exec(text.slice(i, i + 20));
    if (!number) throw new CodeError('format');
    i += number[0].length;
    return Number(number[0]);
  };
  const out = value(); space();
  if (i !== text.length) throw new CodeError('format');
  return out;
};

const texts = (item: unknown[], count: number) => {
  const out = item.slice(1, count);
  if (out.some((x) => typeof x !== 'string')) throw new CodeError('format');
  return Array.from({ length: count - 1 }, (_, i) => (out[i] as string | undefined) ?? '');
};
const readAction = (item: unknown): Action => {
  if (!Array.isArray(item) || item[0] !== 'a') throw new CodeError('format');
  const [signal, name, icon, gesture, message, script] = texts(item, 7);
  const where = [0, 1, 2].includes(item[7]) ? item[7] : 0;
  return newAction(signalById.has(signal) ? signal : '', { name: name || (signalById.has(signal) ? '' : signal), icon, gesture, message, script, where });
};
const readEntry = (item: unknown): Entry => {
  if (!Array.isArray(item)) throw new CodeError('format');
  if (item[0] === 'a') return readAction(item);
  if (item[0] !== 'm') throw new CodeError('format');
  const [id, name, icon] = texts(item, 4);
  const category = categoryById.get(id);
  const children = item[4] ?? [];
  if (!Array.isArray(children)) throw new CodeError('format');
  return newMenu(category ? id : '', children.length ? children.map(readAction) : (category?.signals ?? []).map((s) => newAction(s)), { name, icon });
};
export const readItems = (items: unknown[]) => items.map(readEntry);

export const decode = (code: string): Wheel => {
  const value = parse(code.trim());
  if (!Array.isArray(value) || value[0] !== 'KHS' || typeof value[1] !== 'number') throw new CodeError('format');
  if (value[1] > VERSION) throw new CodeError('version');
  if (typeof value[2] !== 'string' || !Array.isArray(value[3]) || !value[3].length) throw new CodeError('format');
  return { name: value[2], items: readItems(value[3]) };
};
