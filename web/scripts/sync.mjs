// Copies signals, names, presets and icons from the mod into the web editor. Run after changing them: npm run sync
// Needs HEMTT in PATH.
import { execFile } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const web = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const mod = resolve(web, '../addons/signals');
const read = (f) => readFileSync(resolve(mod, f), 'utf8').replace(/\r/g, '').replace(/^\s*\/\/.*$/gm, '');

// ---- names
const strings = {};
for (const [, id, body] of readFileSync(resolve(mod, 'stringtable.xml'), 'utf8').matchAll(/<Key ID="STR_kolmi_signals_([^"]+)">([\s\S]*?)<\/Key>/g)) {
    const text = (lang) => body.match(new RegExp(`<${lang}>([\\s\\S]*?)</${lang}>`))?.[1]
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
    strings[id] = { en: text('English'), pl: text('Polish') ?? text('English') };
}
const name = (body) => {
    const key = body.match(/displayName = CSTRING\((\w+)\)/)[1];
    if (!strings[key]) throw new Error(`No string ${key}`);
    return strings[key];
};
const icon = (body) => body.match(/img\\(\w+)\.paa/)[1];
/** Icons of a DLC stay in the DLC: the code has their path, the editor shows the fallback icon of the mod */
const signalIcon = (body) => {
    const path = body.match(/^\s*icon = "([^"]+)";/m)?.[1];
    return path ? { icon: path, standIn: body.match(/fallbackIcon = QPATHTOF\(img\\(\w+)\.paa/)[1] } : { icon: icon(body) };
};
const list = (body, key) => [...(body.match(new RegExp(`${key}\\[\\] = \\{(.*?)\\};`, 's'))?.[1] ?? '').matchAll(/"([^"]*)"/g)].map((m) => m[1]);
const classes = (text) => [...text.matchAll(/^    class (\w+) \{\n([\s\S]*?)^    \};/gm)].map(([, id, body]) => ({ id, body }));

// ---- config
const config = read('CfgSignals.hpp');
const split = config.indexOf('class GVAR(signals)');
const categories = classes(config.slice(0, split)).map(({ id, body }) => ({
    id, name: name(body), icon: icon(body), signals: list(body, 'signals'),
    format: strings[body.match(/messageFormat = CSTRING\((\w+)\)/)?.[1]] ?? { en: '%1', pl: '%1' },
}));
const signals = classes(config.slice(split)).map(({ id, body }) => ({ id, name: name(body), ...signalIcon(body), gestures: list(body, 'gestures') }));
const presets = classes(read('CfgPresets.hpp')).map(({ id, body }) => ({
    id, name: name(body),
    items: JSON.parse(body.match(/items\[\] = (.*);/)[1].replace(/\{/g, '[').replace(/\}/g, ']')),
}));
for (const c of categories) for (const s of c.signals) if (!signals.some((x) => x.id === s)) throw new Error(`${c.id}: unknown signal ${s}`);

// ---- icons
const out = resolve(web, 'public/icons');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const icons = readdirSync(resolve(mod, 'img')).filter((f) => f.endsWith('.paa') && !/^SignalIcon\d/.test(f)).map((f) => f.slice(0, -4));
const queue = [...icons];
await Promise.all(Array.from({ length: 6 }, async () => {
    for (let n = queue.shift(); n; n = queue.shift()) await run('hemtt', ['utils', 'paa', 'convert', resolve(mod, 'img', `${n}.paa`), resolve(out, `${n}.png`)]);
}));
for (const x of [...signals, ...categories]) if (!icons.includes(x.standIn ?? x.icon)) throw new Error(`No icon ${x.standIn ?? x.icon}`);

writeFileSync(resolve(web, 'src/data.json'), JSON.stringify({ categories, signals, presets, icons }, null, 1) + '\n');
console.log(`${categories.length} categories, ${signals.length} signals, ${presets.length} presets, ${icons.length} icons`);
