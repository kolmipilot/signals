import { describe, expect, it } from 'vitest';
import { CodeError, decode, encode, readItems } from './code';
import { type Entry, type Wheel, data, messageOf, newAction, newMenu, problems } from './model';

const plain = (w: Wheel) => JSON.parse(JSON.stringify(w, (k, v) => (k === 'uid' ? undefined : v)));
const wheel = (...items: Entry[]): Wheel => ({ name: 'Test', items });

describe('code', () => {
  it('keeps presets short', () => {
    for (const p of data.presets) expect(JSON.parse(encode({ name: p.id, items: readItems(p.items) }))).toEqual(['KHS', 1, p.id, p.items]);
  });
  it('survives a round trip', () => {
    const w = wheel(
      newAction('Hold'),
      newAction('', { name: 'Zażółć "gęś" 100% %22', icon: 'x\\y\\z.paa', gesture: '-', message: '-', script: '// a\nhint "x";\n\tif (a < 5) then {b = [1,2]};', where: 2 }),
      newMenu('', [newAction('Wedge', { name: 'Klin' }), newAction('', { name: 'B', icon: 'IconCar' })], { name: 'Menu', icon: 'IconTruck' }),
      newMenu('Combat', data.categories[1].signals.map((s) => newAction(s))),
    );
    const code = encode(w);
    expect(code).not.toMatch(/[\n\t]/);
    expect(plain(decode(code))).toEqual(plain({ ...w, items: w.items.map((e) => (e.kind === 'a' ? { ...e, script: e.script.replace('\t', '    ') } : e)) }));
    expect(encode(decode(code))).toBe(code);
  });
  it('rejects damaged code', () => {
    const code = encode(wheel(newAction('Hold'), newMenu('Movement', [newAction('Rally')])));
    for (let i = 0; i < code.length; i++) expect(() => decode(code.slice(0, i))).toThrow(CodeError);
    for (const bad of ['', 'hello', '[]', '["KHS"]', '["KHS",1,"x",[]]', '["KHS",1,"x",[["z"]]]', '["KHS",1,"x",[["a",5]]]', '["KHS",1,"x",[["m","","A","",[["m","Combat"]]]]]', `${code}]`])
      expect(() => decode(bad)).toThrow(CodeError);
    expect(() => decode('["KHS",2,"x",[["a","Hold"]]]')).toThrow('version');
  });
});

it('finds problems', () => {
  expect(problems(wheel(newAction('Hold')))).toEqual([]);
  expect(problems(wheel()).map((p) => p.problem)).toEqual(['noEntries']);
  expect(problems(wheel(newMenu('', [], { name: 'A' }), newAction())).map((p) => p.problem)).toEqual(['emptyMenu', 'noName']);
  expect(problems(wheel(...Array.from({ length: 11 }, () => newAction('Hold')))).map((p) => p.problem)).toEqual(['tooMany']);
});

it('shows the same message as the mod', () => {
  expect(messageOf(newAction('Hold'), 'en')).toBe('HOLD');
  expect(messageOf(newAction('Hold', { message: '-' }), 'en')).toBe('');
  expect(messageOf(newAction('Hold', { name: 'Stój' }), 'pl')).toBe('STÓJ');
});
