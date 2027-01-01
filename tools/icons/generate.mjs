// Generates the icons and wheel textures of addons/signals/img.
//
//   node tools/icons/generate.mjs [--keep-png <folder>] [--only <text in the name>]
//
// Needs Node, HEMTT in PATH and Microsoft Edge or Chrome (used headless as the SVG renderer).
//   src/*.png    hand-made icons, only get a light outline so dark arrows stay readable on dark UI
//   SIGNALS      icons drawn here
//   CATEGORIES   flat glyphs for the inner ring of the wheel
//   wheel/*      one texture per ring slice, ctrlSetAngle skews pictures on non-square UI grids

import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const WORKERS = 6;
const here = dirname(fileURLToPath(import.meta.url));
const imgDir = resolve(here, '../../addons/signals/img');
const keep = process.argv.indexOf('--keep-png');
const tmp = mkdtempSync(join(tmpdir(), 'signals-icons-'));
const pngDir = keep > 0 ? resolve(process.argv[keep + 1]) : join(tmp, 'png');
mkdirSync(pngDir, { recursive: true });

const browser = [
    process.env.BROWSER_EXE,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('No Edge/Chrome found, set BROWSER_EXE');

// ---------------------------------------------------------------- palette
const INK = '#1d212b', SKIN = '#e6e6e6', CLOTH = '#cccccc', VEST = '#8e8e8e', GEAR = '#a5a5a5', RED = '#dd1717';
const st = (fill, w = 4) => `fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

// ---------------------------------------------------------------- soldier parts
const head = `
  <path d="M112 92v16h32V92z" ${st(SKIN)}/>
  <path d="M104 66c0 24 10 36 24 36s24-12 24-36z" ${st(SKIN)}/>
  <path d="M103 68h50v9c0 8-20 9-25 1-5 8-25 7-25-1z" ${st('#f4f4f4', 3)}/>
  <path d="M96 66c-2-26 12-40 32-40s34 14 32 40c-20-7-44-7-64 0z" ${st(GEAR)}/>`;
const torso = `
  <path d="M84 124c8-10 20-13 30-16 6 8 22 8 28 0 10 3 22 6 30 16l6 112H78z" ${st(CLOTH)}/>
  <path d="M100 112l8 18h40l8-18 10 6v88H90v-88z" ${st(VEST)}/>
  <path d="M110 146h36v10h-36z" fill="#737373"/>
  ${[90, 109, 128, 147].map((x) => `<path d="M${x} 196h19v28h-19z" ${st(GEAR, 3)}/>`).join('')}`;
// sleeve as a thick outlined polyline
const arm = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="35" stroke-linejoin="round"/>
  <path d="${d}" fill="none" stroke="${CLOTH}" stroke-width="27" stroke-linejoin="round"/>`;
const armDown = (side) => side < 0
    ? arm('M92 130L74 180L74 234') : arm('M164 130L182 180L182 234');
// hands: wrist at 0,0, fingers up
const at = (x, y, rot, s, body) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${body}</g>`;
const finger = (x, y, h, w = 9) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" ${st(SKIN, 3.5)}/>`;
const palm = `<path d="M-17 2v-30c0-5 34-5 34 0V2z" ${st(SKIN, 3.5)}/>`;
const handOpen = `${finger(-18, -58, 34)}${finger(-9, -65, 40)}${finger(0, -63, 38)}${finger(9, -55, 30)}
  <path d="M15-8c9-4 13-14 15-24 1-6-7-7-9-1-2 7-4 9-8 11z" ${st(SKIN, 3.5)}/>${palm}
  <path d="M-14-30h28v6h-28z" fill="${SKIN}"/>`;
const knuckles = [-18, -9, 0, 9].map((x) => `<rect x="${x}" y="-36" width="9" height="20" rx="4.5" ${st(SKIN, 3.5)}/>`).join('');
const handPoint = `${finger(-18, -66, 44, 10)}${palm}${knuckles.replace(/<rect x="-18"[^>]*>/, '')}
  <path d="M-16-12h18c7 0 7 9 0 9h-18z" ${st(SKIN, 3.5)}/>`;
const handFlat = `<path d="M-9 2v-50c0-12 18-12 18 0V2z" ${st(SKIN, 3.5)}/><path d="M9-10c8-3 10-10 10-20 0-6-7-6-8 0l-2 8z" ${st(SKIN, 3.5)}/>`;
// big thumb hand, 256 canvas
const thumb = `
  <path d="M34 140h42v88H34z" ${st(CLOTH, 7)}/>
  <path d="M76 148c22-8 32-34 38-62 3-16 4-34 6-46 2-14 30-12 34 8 4 22-4 44-10 62h60c20 0 22 26 6 30 14 4 12 28-4 29 10 5 7 26-8 27 6 7 1 22-14 22H112c-16 0-24-8-36-8z" ${st(SKIN, 7)}/>
  <path d="M168 140h34M166 169h32M164 196h26" ${st('none', 6)}/>`;
const arrow = (x, y, rot, len = 70, fill = INK) => at(x, y, rot, 1,
    `<path d="M0 ${-len / 2 - 6}l20 24h-12v${len - 24}h-16v${-(len - 24)}h-12z" fill="${fill}"/>`);
const bigHead = at(-77, -2, 0, 1.6, head);

const vehicle = `
  <path d="M22 196v-44l14-8 20-40h92v-10h72c8 0 12 4 12 12v90z" ${st(VEST, 6)}/>
  <path d="M66 114h34v30H50z" ${st('#f0f0f0', 5)}/>
  <path d="M112 114h28v30h-28z" ${st('#f0f0f0', 5)}/>
  <path d="M158 104v82M183 104v82M208 104v82" ${st('none', 4)}/>
  ${[66, 190].map((x) => `<circle cx="${x}" cy="200" r="27" ${st('#4b4b4b', 6)}/><circle cx="${x}" cy="200" r="11" ${st(GEAR, 4)}/>`).join('')}`;

// Seen from behind, so the soldier's left is also the viewer's left
const headBack = `
  <path d="M112 92v18h32V92z" ${st(SKIN)}/>
  <path d="M101 74h54v10c0 16-12 20-27 20s-27-4-27-20z" ${st(SKIN)}/>
  <path d="M95 82c-5-36 10-56 33-56s38 20 33 56c-20 9-46 9-66 0z" ${st(GEAR)}/>
  <path d="M95 66c20 9 46 9 66 0" ${st('none', 4)}/>
  <path d="M118 71h20v14h-20z" ${st('#737373', 3)}/>`;
const torsoBack = `
  <path d="M84 124c8-10 20-13 30-16 6 5 22 5 28 0 10 3 22 6 30 16l6 112H78z" ${st(CLOTH)}/>
  <path d="M98 113l10 11h40l10-11 8 7v108H90V120z" ${st(VEST)}/>
  <path d="M100 138c0-7 4-10 10-10h36c6 0 10 3 10 10v66c0 5-3 8-8 8h-40c-5 0-8-3-8-8z" ${st(GEAR)}/>
  <path d="M100 152h56M118 128v-7h20v7" ${st('none')}/>
  <path d="M108 172h40v26h-40z" ${st(VEST, 3)}/>`;
const pointLeft = (hand, extra) => `<g transform="translate(20 0)">
  ${at(46, 131, -90, 0.9, hand)}${armDown(1)}${arm('M100 132L46 131')}<path d="M46 114v34" ${st('none')}/>${torsoBack}${headBack}</g>${extra}`;
const moveLeft = pointLeft(handOpen, at(58, 72, -90, 1,
    `<path d="M0-42l24 28h-13v54h-22v-54h-13z" ${st(GEAR)}/>`));
const contact = pointLeft(handPoint, `${arrow(62, 76, -90, 78, RED)}
  <path d="M214 22l12 0-3 44h-6z" ${st(RED, 3)}/><circle cx="220" cy="82" r="8" ${st(RED, 3)}/>`);
const mirror = (s) => `<g transform="translate(256 0) scale(-1 1)">${s}</g>`;

const SIGNALS = {
    MoveLeft: moveLeft,
    MoveRight: mirror(moveLeft),
    ContactLeft: contact,
    ContactRight: mirror(contact),
    MoveMount: `${vehicle}${arrow(128, 52, 180, 76)}`,
    MoveDismount: `${vehicle}${arrow(128, 46, 0, 76)}`,
    SignalSilence: `${at(0, 50, 0, 1, torso)}${bigHead}${at(134, 226, -2, 1.5, handPoint)}`,
    SignalListen: `${at(0, 50, 0, 1, torso)}${bigHead}${arm('M196 236L214 170')}${at(208, 158, -24, 1.15, handFlat)}
      <path d="M232 84c8 12 8 30 0 42" ${st('none', 7)}/><path d="M244 70c12 20 12 50 0 70" ${st('none', 7)}/>`,
    SignalLook: `<path d="M20 76c34-50 96-50 130 0-34 46-96 46-130 0z" ${st('#f4f4f4', 7)}/>
      <circle cx="85" cy="73" r="25" ${st(VEST, 6)}/><circle cx="85" cy="73" r="10" fill="${INK}"/>
      ${at(182, 238, -24, 1.75, `${finger(-17, -84, 56, 11)}${at(4, -30, 20, 1, finger(-2, -56, 56, 11))}${palm}
        <rect x="-1" y="-36" width="9" height="20" rx="4.5" ${st(SKIN, 3.5)}/><rect x="8" y="-34" width="9" height="19" rx="4.5" ${st(SKIN, 3.5)}/>
        <path d="M-16-13h20c7 0 7 9 0 9h-20z" ${st(SKIN, 3.5)}/>`)}`,
    SignalAllClear: `
      <path d="M100 176h62v72h-62z" ${st(CLOTH, 7)}/>
      <path d="M126 92l6-64c2-15 24-13 23 2l-5 66z" ${st(SKIN, 7)}/>
      <path d="M148 94l24-58c6-14 26-6 21 8l-22 64z" ${st(SKIN, 7)}/>
      <path d="M166 110l38-44c10-11 26 2 17 14l-38 54z" ${st(SKIN, 7)}/>
      <path d="M96 182c-12-14-30-28-40-44-10-18 2-44 24-52 16-6 34-2 46 6h38c16 4 24 24 18 42-5 18-14 32-20 48z" ${st(SKIN, 7)}/>
      <ellipse cx="94" cy="122" rx="20" ry="22" fill="#000" stroke="${INK}" stroke-width="7"/>`,
    ReplyAffirmative: thumb,
    ReplyNegative: `<g transform="translate(0 262) scale(1 -1)">${thumb}</g>`,
    ReplyReady: `${torso}${head}${armDown(1)}${arm('M94 132L54 150L50 104')}
      ${at(50, 94, 0, 1, `<path d="M-17 2v-28c0-5 34-5 34 0V2z" ${st(SKIN, 3.5)}/><path d="M-16-24c2-10 0-22 2-30 2-9 13-7 13 2 0 10-2 18-2 28z" ${st(SKIN, 3.5)}/><path d="M0-19h17M0-12h17M0-5h17" ${st('none', 3)}/>`)}
      <path d="M178 62l18 20 38-48" fill="none" stroke="${INK}" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/>`,
    ReplySayAgain: `${torso}${head}${armDown(-1)}${arm('M164 132L206 146L180 102')}${at(176, 92, -28, 0.85, handFlat)}
      <text x="42" y="92" font-family="Arial" font-weight="900" font-size="100" text-anchor="middle" fill="${INK}">?</text>`,
};

const line = (d, w = 20) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const man = (x, y) => `<circle cx="${x}" cy="${y}" r="21" fill="#fff"/>`;
const CATEGORIES = {
    CategoryMovement: [0, 90, 180, 270].map((a) => `<g transform="rotate(${a} 128 128)">${line('M128 104V34M98 62l30-32 30 32')}</g>`).join(''),
    CategoryCombat: `<circle cx="128" cy="128" r="70" fill="none" stroke="#fff" stroke-width="18"/>${line('M128 22v62M128 172v62M22 128h62M172 128h62', 18)}<circle cx="128" cy="128" r="11" fill="#fff"/>`,
    CategorySecurity: `<path d="M128 22l88 30v66c0 56-36 94-88 116-52-22-88-60-88-116V52z" fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="round"/><path d="M128 54v146c-36-18-58-46-58-82V74z" fill="#fff"/>`,
    CategoryFormations: man(128, 50) + man(84, 112) + man(172, 112) + man(40, 174) + man(216, 174),
    CategoryCall: `<path d="M34 100h44l92-54v164l-92-54H34z" fill="#fff"/><path d="M62 166h34l10 52H72z" fill="#fff"/>${line('M198 92c18 20 18 52 0 72M220 66c34 34 34 90 0 124', 16)}`,
    CategoryReplies: `<path d="M44 34h168c12 0 20 8 20 20v100c0 12-8 20-20 20H126l-52 50v-50H44c-12 0-20-8-20-20V54c0-12 8-20 20-20z" fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="round"/>${line('M84 104l30 30 58-62')}`,
    CategoryNumbers: `<text x="128" y="170" font-family="Arial" font-weight="900" font-size="128" text-anchor="middle" fill="#fff" letter-spacing="-4">123</text>`,
};

// ---------------------------------------------------------------- wheel textures
// Keep the radii in sync with addons/signals/wheel.hpp
const R = { center: 0.19, innerMin: 0.21, innerMax: 0.47, outerMin: 0.49, outerMax: 0.985 };
const sector = (size, count, index, rMin, rMax) => {
    const c = size / 2, gap = size * 0.0035, a = Math.PI / count;
    const p = (r, s) => { // constant-width gap between neighbours
        const t = a - Math.asin(gap / (r * c));
        return `${c + s * r * c * Math.sin(t)} ${c - r * c * Math.cos(t)}`;
    };
    const big = a * 2 > Math.PI ? 1 : 0;
    const d = `M${p(rMin, -1)}L${p(rMax, -1)}A${rMax * c} ${rMax * c} 0 ${big} 1 ${p(rMax, 1)}L${p(rMin, 1)}A${rMin * c} ${rMin * c} 0 ${big} 0 ${p(rMin, -1)}z`;
    return `<radialGradient id="g" gradientUnits="userSpaceOnUse" cx="${c}" cy="${c}" r="${rMax * c}">
      <stop offset="${rMin / rMax}" stop-color="#fff" stop-opacity=".92"/><stop offset="1" stop-color="#fff"/></radialGradient>
      <path d="${d}" fill="url(#g)" transform="rotate(${index * 360 / count} ${c} ${c})"/>`;
};
const rim = [R.center + 0.01, R.innerMax + 0.01, 0.992].map((r) => `<circle cx="512" cy="512" r="${r * 512}" fill="none" stroke="#fff" stroke-width="5"/>`).join('');
const WHEEL = { 'wheel/rim': [1024, rim], 'wheel/center': [256, `<circle cx="128" cy="128" r="126" fill="#fff"/>`] };
const ring = (name, count, rMin, rMax) => {
    for (let i = 0; i < count; i++) WHEEL[`wheel/${name}${count}_${i}`] = [1024, sector(1024, count, i, rMin, rMax)];
};
ring('inner', 7, R.innerMin, R.innerMax);
for (const n of [4, 6, 8, 10]) ring('outer', n, R.outerMin, R.outerMax);

// ---------------------------------------------------------------- render
const halo = `<filter id="halo" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
  <feMorphology in="SourceAlpha" operator="dilate" radius="3.2" result="d"/><feGaussianBlur in="d" stdDeviation=".7" result="b"/>
  <feFlood flood-color="#fff" flood-opacity=".92"/><feComposite in2="b" operator="in" result="h"/>
  <feMerge><feMergeNode in="h"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
const grey = `<filter id="grey"><feColorMatrix type="saturate" values="0"/></filter>`;
const svg = (size, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${body}</svg>`;
const outlined = (body) => svg(256, `${halo}<g filter="url(#halo)"><g transform="translate(7 7) scale(.945)">${body}</g></g>`);

const jobs = {};
for (const f of readdirSync(join(here, 'src')).filter((f) => f.endsWith('.png'))) {
    const data = readFileSync(join(here, 'src', f)).toString('base64');
    const tint = f.startsWith('Medic') ? '' : ' filter="url(#grey)"';
    jobs[f.slice(0, -4)] = [256, outlined(`${grey}<image width="256" height="256" href="data:image/png;base64,${data}"${tint}/>`)];
}
for (const [n, b] of Object.entries(SIGNALS)) jobs[n] = [256, outlined(b)];
for (const [n, b] of Object.entries(CATEGORIES)) jobs[n] = [256, svg(256, b)];
for (const [n, [s, b]] of Object.entries(WHEEL)) jobs[n] = [s, svg(s, b)];

const onlyArg = process.argv.indexOf('--only');
const queue = Object.entries(jobs).filter(([name]) => onlyArg < 0 || name.includes(process.argv[onlyArg + 1]));
for (const dir of [tmp, pngDir, imgDir]) mkdirSync(join(dir, 'wheel'), { recursive: true });
const worker = async (id) => {
    for (let job = queue.shift(); job; job = queue.shift()) {
        const [name, [size, markup]] = job;
        const html = join(tmp, `${name}.html`), png = join(pngDir, `${name}.png`);
        writeFileSync(html, `<!doctype html><style>html,body{margin:0;background:transparent;overflow:hidden}svg{display:block}</style>${markup}`);
        await run(browser, ['--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
            '--default-background-color=00000000', `--user-data-dir=${join(tmp, `profile${id}`)}`, `--window-size=${size},${size}`,
            `--screenshot=${png}`, pathToFileURL(html).href]);
        const paa = join(imgDir, `${name}.paa`);
        rmSync(paa, { force: true }); // HEMTT does not overwrite and still exits with 0
        await run('hemtt', ['utils', 'paa', 'convert', png, paa]);
        if (!existsSync(paa)) throw new Error(`${name}.paa was not created`);
        console.log(name);
    }
};
await Promise.all(Array.from({ length: WORKERS }, (_, i) => worker(i)));
rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
