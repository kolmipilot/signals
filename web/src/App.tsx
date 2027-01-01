import { type DragEvent, useEffect, useMemo, useRef, useState } from 'react';
import { decode, encode, readItems } from './code';
import { ImportDialog, SignalPicker } from './Dialogs';
import { problemText, strings } from './i18n';
import { Inspector } from './Inspector';
import { type Action, type Entry, type Lang, type Menu, type Wheel as WheelData, MAX, data, iconOf, iconUrl, nameOf, newAction, newMenu, problems, uid, usesSog } from './model';
import { Wheel } from './Wheel';

const SAVED = 'signals-wheel', LANG = 'signals-lang';
const preset = (id: string): WheelData => ({ name: '', items: readItems(data.presets.find((p) => p.id === id)!.items) });
const stored = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const store = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* private mode */ } };
const initial = (): WheelData => {
  const saved = stored(SAVED);
  if (saved) try { return decode(saved); } catch { /* start fresh */ }
  return preset('Default');
};
const startLang = (): Lang => {
  const saved = stored(LANG);
  return saved === 'pl' || saved === 'en' ? saved : navigator.language.startsWith('pl') ? 'pl' : 'en';
};
const moved = <T,>(list: T[], from: number, to: number) => {
  const out = [...list];
  out.splice(to, 0, ...out.splice(from, 1));
  return out;
};

export function App() {
  const [lang, setLang] = useState<Lang>(startLang);
  const t = strings[lang];
  const [wheel, setWheel] = useState<WheelData>(initial);
  const [past, setPast] = useState<WheelData[]>([]);
  const [future, setFuture] = useState<WheelData[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(() => wheel.items.find((e) => e.kind === 'm')?.uid ?? null);
  const [dialog, setDialog] = useState<{ kind: 'import' } | { kind: 'add'; menu: string | null } | null>(null);
  const [copied, setCopied] = useState<'yes' | 'no' | null>(null);
  const lastEdit = useRef({ key: '', time: 0 });
  const codeBox = useRef<HTMLTextAreaElement>(null);
  const dragged = useRef<{ uid: string; menu: string | null } | null>(null);
  const [dropOn, setDropOn] = useState<string | null>(null);

  const code = useMemo(() => encode(wheel), [wheel]);
  const issues = useMemo(() => problems(wheel), [wheel]);
  useEffect(() => { if (wheel.items.length) store(SAVED, code); }, [code, wheel]);
  useEffect(() => { store(LANG, lang); document.documentElement.lang = lang; document.title = `${t.title} - kolmipilot's hand signals`; }, [lang, t]);
  useEffect(() => setCopied(null), [code]);

  const remember = () => { setPast((p) => [...p.slice(-99), wheel]); setFuture([]); };
  /** key: edits of the same field shortly after each other are one undo step */
  const change = (next: WheelData, key = '') => {
    const now = Date.now();
    if (!key || key !== lastEdit.current.key || now - lastEdit.current.time > 1500) remember();
    lastEdit.current = { key, time: now };
    setWheel(next);
  };
  const show = (w: WheelData) => {
    setWheel(w);
    lastEdit.current.key = '';
    const all = w.items.flatMap((e): Entry[] => (e.kind === 'm' ? [e, ...e.children] : [e]));
    if (!all.some((e) => e.uid === selected)) setSelected(null);
    if (!w.items.some((e) => e.uid === openMenu)) setOpenMenu(w.items.find((e) => e.kind === 'm')?.uid ?? null);
  };
  const undo = () => { const w = past.at(-1); if (w) { setPast(past.slice(0, -1)); setFuture([wheel, ...future]); show(w); } };
  const redo = () => { const [w, ...rest] = future; if (w) { setFuture(rest); setPast([...past, wheel]); show(w); } };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || (e.target as HTMLElement).closest('input, textarea, dialog')) return;
      const k = e.key.toLowerCase();
      if (k === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); redo(); }
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  });

  const parentOf = (id: string | null) => wheel.items.find((e): e is Menu => e.kind === 'm' && e.children.some((c) => c.uid === id)) ?? null;
  const listOf = (w: WheelData, menu: string | null): Entry[] =>
    menu ? (w.items.find((e) => e.uid === menu) as Menu | undefined)?.children ?? [] : w.items;
  const withList = (w: WheelData, menu: string | null, list: Entry[]): WheelData =>
    menu ? { ...w, items: w.items.map((e) => (e.uid === menu ? { ...e, children: list as Action[] } as Menu : e)) } : { ...w, items: list };

  const select = (id: string) => {
    setSelected(id);
    setOpenMenu(wheel.items.find((e) => e.uid === id)?.kind === 'm' ? id : parentOf(id)?.uid ?? null);
  };
  const add = (menu: string | null, entry: Entry) => {
    const list = listOf(wheel, menu);
    if (list.length >= MAX) return;
    change(withList(wheel, menu, [...list, entry]));
    setSelected(entry.uid);
    setOpenMenu(entry.kind === 'm' ? entry.uid : menu);
  };
  const remove = (id: string) => {
    const parent = parentOf(id)?.uid ?? null, list = listOf(wheel, parent), index = list.findIndex((e) => e.uid === id);
    const rest = list.filter((e) => e.uid !== id);
    change(withList(wheel, parent, rest));
    const next = rest[Math.min(index, rest.length - 1)];
    setSelected(next?.uid ?? parent);
    setOpenMenu(parent ?? (next?.kind === 'm' ? next.uid : null));
  };
  const moveTo = (id: string, menu: string | null, before?: string) => {
    const from = parentOf(id)?.uid ?? null, list = listOf(wheel, from), entry = list.find((e) => e.uid === id);
    if (!entry || id === before || (menu && entry.kind === 'm')) return;
    if (from !== menu && listOf(wheel, menu).length >= MAX) return;
    const without = withList(wheel, from, list.filter((e) => e.uid !== id));
    const target = [...listOf(without, menu)];
    const oldIndex = list.indexOf(entry);
    let at = before ? target.findIndex((e) => e.uid === before) : target.length;
    if (before && from === menu && oldIndex < list.findIndex((e) => e.uid === before)) at++; // dragged down: behind the target
    target.splice(at, 0, entry);
    change(withList(without, menu, target));
    setSelected(id);
    setOpenMenu(entry.kind === 'm' ? id : menu);
  };
  const load = (w: WheelData) => { change(w); setSelected(null); setOpenMenu(w.items.find((e) => e.kind === 'm')?.uid ?? null); };

  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied('yes'); } catch { codeBox.current?.select(); setCopied('no'); }
  };

  const parent = parentOf(selected);
  const siblings = listOf(wheel, parent?.uid ?? null);
  const index = siblings.findIndex((e) => e.uid === selected);
  const entry = siblings[index];

  const item = (e: Entry, menu: string | null) => {
    const bad = issues.some((i) => i.uid === e.uid);
    const drop = {
      draggable: true,
      onDragStart: (ev: DragEvent) => { ev.stopPropagation(); dragged.current = { uid: e.uid, menu }; ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', nameOf(e, lang)); },
      onDragEnd: () => { dragged.current = null; setDropOn(null); },
      onDragOver: (ev: DragEvent) => { if (dragged.current) { ev.preventDefault(); ev.stopPropagation(); setDropOn(e.uid); } },
      onDrop: (ev: DragEvent) => {
        ev.preventDefault(); ev.stopPropagation(); setDropOn(null);
        const d = dragged.current;
        if (!d || d.uid === e.uid) return;
        const source = [...wheel.items, ...wheel.items.flatMap((x) => (x.kind === 'm' ? x.children : []))].find((x) => x.uid === d.uid);
        // An action dropped on a submenu goes inside, unless both are already sorted next to each other by holding shift
        if (e.kind === 'm' && source?.kind === 'a' && !ev.shiftKey) moveTo(d.uid, e.uid);
        else moveTo(d.uid, menu, e.uid);
      },
    };
    return (
      <div {...drop} className={`item${e.uid === selected ? ' selected' : ''}${dropOn === e.uid ? ' drop' : ''}${bad ? ' bad' : ''}`}>
        <button onClick={() => select(e.uid)}>
          <img src={iconUrl(iconOf(e))} alt="" draggable={false} /><span>{nameOf(e, lang)}</span>
          {usesSog(e) && <b className="sog" title={t.sogRequired}>SOG</b>}
          {e.kind === 'm' && <small>{e.children.length}</small>}
        </button>
      </div>
    );
  };

  return (
    <>
      <header className="top">
        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" width={56} height={56} />
        <div><h1>{t.title}</h1><p>{t.subtitle}</p></div>
        <div className="langs" role="group" aria-label={t.language}>
          {(['pl', 'en'] as const).map((l) => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
        </div>
      </header>

      <div className="toolbar">
        <label className="inline"><span>{t.startFrom}</span>
          <select value="" onChange={(e) => load(e.target.value === 'empty' ? { name: '', items: [] } : preset(e.target.value))}>
            <option value="" disabled>…</option>
            {data.presets.map((p) => <option key={p.id} value={p.id}>{p.name[lang]}</option>)}
            <option value="empty">{t.empty}</option>
          </select>
        </label>
        <button onClick={() => setDialog({ kind: 'import' })}>{t.import}</button>
        <span className="gap" />
        <button disabled={!past.length} onClick={undo}>↶ {t.undo}</button>
        <button disabled={!future.length} onClick={redo}>↷ {t.redo}</button>
      </div>

      <main>
        <section className="panel structure" aria-label={t.structure}>
          <h2>{t.mainMenu} <small className={wheel.items.length > MAX ? 'error' : ''}>{wheel.items.length} / {MAX}</small></h2>
          <div className="adders">
            <button disabled={wheel.items.length >= MAX} onClick={() => setDialog({ kind: 'add', menu: null })}>+ {t.addAction}</button>
            <button disabled={wheel.items.length >= MAX} onClick={() => add(null, newMenu('', [], { name: t.newMenu, icon: 'IconStar' }))}>+ {t.addMenu}</button>
          </div>
          <ul className="list">
            {wheel.items.map((e) => (
              <li key={e.uid}>
                {item(e, null)}
                {e.kind === 'm' && e.uid === openMenu && (
                  <ul>
                    {e.children.map((c) => <li key={c.uid}>{item(c, e.uid)}</li>)}
                    <li><button className="add" disabled={e.children.length >= MAX} onClick={() => setDialog({ kind: 'add', menu: e.uid })}>
                      + {e.children.length >= MAX ? t.full : t.addHere}</button></li>
                  </ul>
                )}
              </li>
            ))}
          </ul>
          {wheel.items.length ? <p className="muted">{t.dragHint}</p> : <p className="muted">{t.nothing}</p>}
        </section>

        <section className="stage">
          <Wheel wheel={wheel} lang={lang} t={t} selected={selected} openMenu={openMenu} onSelect={select} onDragStart={remember}
            onReorder={(menu, from, to) => setWheel((w) => withList(w, menu, moved(listOf(w, menu), from, to)))}
            onAdd={(menu) => setDialog({ kind: 'add', menu })} />
          <p className="muted">{t.previewHint}</p>
        </section>

        <section className="panel" aria-label={entry ? nameOf(entry, lang) : t.select}>
          {entry ? (
            <Inspector key={entry.uid} entry={entry} parent={parent} menus={wheel.items.filter((e): e is Menu => e.kind === 'm')} mainCount={wheel.items.length}
              index={index} count={siblings.length} t={t} lang={lang}
              onChange={(patch) => change(withList(wheel, parent?.uid ?? null, siblings.map((e) => (e.uid === entry.uid ? { ...e, ...patch } as Entry : e))), `${entry.uid}:${Object.keys(patch)}`)}
              onRemove={() => remove(entry.uid)}
              onDuplicate={() => {
                const copyOf: Entry = entry.kind === 'm' ? { ...entry, uid: uid(), children: entry.children.map((c) => ({ ...c, uid: uid() })) } : { ...entry, uid: uid() };
                change(withList(wheel, parent?.uid ?? null, siblings.toSpliced(index + 1, 0, copyOf)));
                setSelected(copyOf.uid);
                setOpenMenu(copyOf.kind === 'm' ? copyOf.uid : parent?.uid ?? null);
              }}
              onShift={(by) => change(withList(wheel, parent?.uid ?? null, moved(siblings, index, index + by)))}
              onMoveTo={(menu) => moveTo(entry.uid, menu)} />
          ) : <p className="muted">{t.select}</p>}
        </section>
      </main>

      <section className="output">
        <div className="output-head">
          <h2>{t.code}</h2>
          <label className="inline"><span>{t.wheelName}</span>
            <input value={wheel.name} maxLength={40} placeholder={t.wheelNamePlaceholder} onChange={(e) => change({ ...wheel, name: e.target.value }, 'name')} /></label>
          <button onClick={() => setDialog({ kind: 'import' })}>{t.import}</button>
          <button className="primary" disabled={issues.length > 0} onClick={copy}>{copied === 'yes' ? `✓ ${t.copied}` : t.copy}</button>
        </div>
        {wheel.items.some(usesSog) && <p className="sog-note" role="status"><b className="sog">SOG</b> <strong>{t.sogTitle}</strong> {t.sogHelp} {t.sogIcons}</p>}
        {issues.length > 0 ? (
          <ul className="error" role="alert">{issues.map((i, n) => {
            const where = wheel.items.find((e) => e.uid === i.uid);
            return <li key={n}>{(i.problem === 'emptyMenu' || i.problem === 'fullMenu') && where ? `${nameOf(where, lang)} ` : ''}{problemText[lang][i.problem]}
              {i.uid && <> <button className="link" onClick={() => select(i.uid!)}>→</button></>}</li>;
          })}</ul>
        ) : <textarea ref={codeBox} className="code" readOnly rows={3} aria-label={t.code} value={code} onFocus={(e) => e.target.select()} />}
        {copied === 'no' && <p className="error" role="alert">{t.copyFailed}</p>}
        <p className="muted">{t.howTo} <a href="https://github.com/kolmipilot/signals">{t.source}</a></p>
      </section>

      {dialog?.kind === 'import' && <ImportDialog t={t} onLoad={load} onClose={() => setDialog(null)} />}
      {dialog?.kind === 'add' && (
        <SignalPicker t={t} lang={lang} multiple room={MAX - listOf(wheel, dialog.menu).length} onClose={() => setDialog(null)}
          onPick={(signal) => add(dialog.menu, signal ? newAction(signal) : newAction('', { name: t.newAction, icon: 'IconStar' }))} />
      )}
    </>
  );
}
