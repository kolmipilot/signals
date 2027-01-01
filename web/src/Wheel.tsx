import { type PointerEvent, useEffect, useRef, useState } from 'react';
import type { Strings } from './i18n';
import { type Entry, type Lang, type Menu, type Wheel as WheelData, iconOf, iconUrl, isSingleRing, nameOf } from './model';

// Same proportions as addons/signals/wheel.hpp and tools/icons/generate.mjs
const R = 500;
const CENTER = 0.2, SPLIT = 0.48;
const RING = { inner: [0.21, 0.47], outer: [0.49, 0.985], full: [0.21, 0.985] } as const;
const ICON = { inner: [0.345, 0.13], outer: [0.735, 0.22], full: [0.63, 0.24] } as const;
type RingName = keyof typeof RING;

const sector = (count: number, index: number, [from, to]: readonly [number, number]) => {
  const r0 = from * R, r1 = to * R;
  if (count === 1) {
    const circle = (r: number, sweep: number) => `M0 ${-r}A${r} ${r} 0 1 ${sweep} 0 ${r}A${r} ${r} 0 1 ${sweep} 0 ${-r}z`;
    return circle(r1, 1) + circle(r0, 0);
  }
  const half = Math.PI / count, mid = index * 2 * half, gap = 3.5;
  const p = (r: number, side: number) => {
    const a = mid + side * (half - Math.asin(gap / r));
    return `${r * Math.sin(a)} ${-r * Math.cos(a)}`;
  };
  return `M${p(r0, -1)}L${p(r1, -1)}A${r1} ${r1} 0 0 1 ${p(r1, 1)}L${p(r0, 1)}A${r0} ${r0} 0 0 0 ${p(r0, -1)}z`;
};

interface Props {
  wheel: WheelData; lang: Lang; t: Strings; selected: string | null; openMenu: string | null;
  onSelect(uid: string): void; onReorder(menu: string | null, from: number, to: number): void; onDragStart(): void; onAdd(menu: string | null): void;
}

export function Wheel({ wheel, lang, t, selected, openMenu, onSelect, onReorder, onDragStart, onAdd }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<string | null>(null);
  const drag = useRef<{ menu: string | null; index: number; count: number; ring: RingName; moved: boolean } | null>(null);
  const single = isSingleRing(wheel);
  const menu = wheel.items.find((e): e is Menu => e.kind === 'm' && e.uid === openMenu);

  useEffect(() => setHover(null), [openMenu]);

  const sliceAt = (e: PointerEvent, count: number) => {
    const box = svg.current!.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2, y = e.clientY - box.top - box.height / 2;
    const step = (2 * Math.PI) / count;
    return Math.floor((Math.atan2(x, -y) + 2 * Math.PI + step / 2) / step) % count;
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const to = sliceAt(e, d.count);
    if (to === d.index) return;
    if (!d.moved) { onDragStart(); d.moved = true; }
    onReorder(d.menu, d.index, to);
    d.index = to;
  };

  const ring = (entries: Entry[], name: RingName, parent: string | null) => entries.map((entry, index) => {
    const angle = (index * 2 * Math.PI) / entries.length;
    const [distance, size] = ICON[name];
    const s = size * R, x = Math.sin(angle) * distance * R, y = -Math.cos(angle) * distance * R;
    const named = name !== 'inner';
    const active = entry.uid === selected || entry.uid === openMenu;
    return (
      <g key={entry.uid} className={`slice${active ? ' active' : ''}`} role="button" tabIndex={0} aria-label={nameOf(entry, lang)} aria-pressed={entry.uid === selected}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          drag.current = { menu: parent, index, count: entries.length, ring: name, moved: false };
          svg.current!.setPointerCapture(e.pointerId);
          onSelect(entry.uid);
        }}
        onPointerEnter={() => setHover(entry.uid)} onPointerLeave={() => setHover(null)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(entry.uid); } }}>
        <path d={sector(entries.length, index, RING[name])} fillRule="evenodd" />
        <image href={iconUrl(iconOf(entry))} x={x - s / 2} y={y - s / 2 - (named ? 33 : 0)} width={s} height={s} />
        {named && (
          <foreignObject x={x - 105} y={y + s / 2 - 31} width={210} height={80}>
            <div className="slice-name">{nameOf(entry, lang)}</div>
          </foreignObject>
        )}
        {entry.kind === 'm' && <circle className="menu-dot" cx={Math.sin(angle) * 0.45 * R} cy={-Math.cos(angle) * 0.45 * R} r={6} />}
      </g>
    );
  });

  const all = wheel.items.flatMap((e): Entry[] => (e.kind === 'm' ? [e, ...e.children] : [e]));
  const shown = all.find((e) => e.uid === hover) ?? all.find((e) => e.uid === selected);
  const empty = wheel.items.length === 0 ? null : menu && menu.children.length === 0 ? menu.uid : undefined;

  return (
    <svg ref={svg} className="wheel" viewBox="-506 -506 1012 1012" onPointerMove={move}
      onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
      {ring(wheel.items, single ? 'full' : 'inner', null)}
      {menu && ring(menu.children, 'outer', menu.uid)}
      {empty !== undefined && (
        <g className="ring-empty" role="button" tabIndex={0} onClick={() => onAdd(empty)}
          onKeyDown={(e) => { if (e.key === 'Enter') onAdd(empty); }}>
          <path fillRule="evenodd" d={sector(1, 0, empty ? RING.outer : RING.full)} />
          <text y={-0.735 * R + 10}>+ {t.emptyRing}</text>
        </g>
      )}
      <circle className="center" r={(CENTER - 0.01) * R} />
      <g className="rim">
        <circle r={(CENTER) * R} />
        {!single && <circle r={SPLIT * R} />}
        {(single || menu) && <circle r={0.992 * R} />}
      </g>
      {shown && (
        <g pointerEvents="none">
          <image href={iconUrl(iconOf(shown))} x={-44} y={-76} width={88} height={88} />
          <foreignObject x={-88} y={14} width={176} height={70}><div className="slice-name">{nameOf(shown, lang)}</div></foreignObject>
        </g>
      )}
    </svg>
  );
}
