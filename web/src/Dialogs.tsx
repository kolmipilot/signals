import { type ReactNode, useEffect, useRef, useState } from 'react';
import { CodeError, decode } from './code';
import { type Strings, iconNames } from './i18n';
import { type Lang, type Wheel, data, iconUrl, signalById, sogSignals } from './model';

export function Dialog({ title, help, onClose, children, footer }: { title: string; help?: string; onClose(): void; children: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!ref.current!.open) ref.current!.showModal(); }, []);
  return (
    <dialog ref={ref} aria-label={title} onClose={onClose} onPointerDown={(e) => { if (e.target === ref.current) ref.current!.close(); }}>
      <div className="dialog">
        <header><h2>{title}</h2>{help && <p>{help}</p>}</header>
        {children}
        {footer && <footer>{footer}</footer>}
      </div>
    </dialog>
  );
}

const match = (query: string, ...words: string[]) => {
  const q = query.trim().toLowerCase();
  return !q || words.some((w) => w.toLowerCase().includes(q));
};

export function SignalPicker({ t, lang, multiple, room, onPick, onClose }: {
  t: Strings; lang: Lang; multiple: boolean; room: number; onPick(signal: string): void; onClose(): void;
}) {
  const [query, setQuery] = useState('');
  const groups = data.categories
    .map((c) => ({ c, signals: c.signals.map((s) => signalById.get(s)!).filter((s) => match(query, s.id, s.name.en, s.name.pl, c.name.en, c.name.pl)) }))
    .filter((g) => g.signals.length);
  const pick = (id: string) => { onPick(id); if (!multiple || !id) onClose(); };
  const full = multiple && room <= 0;
  return (
    <Dialog title={multiple ? t.pickTitle : t.pickOne} help={multiple ? t.pickHelp : undefined} onClose={onClose}
      footer={<><span className="count">{multiple && (full ? t.full : `${10 - room} / 10`)}</span><button className="primary" onClick={onClose}>{multiple ? t.done : t.close}</button></>}>
      <div className="picker-bar">
        <input type="search" autoFocus placeholder={t.search} aria-label={t.search} value={query} onChange={(e) => setQuery(e.target.value)} />
        <button disabled={full} onClick={() => pick('')}>+ {t.ownAction}</button>
      </div>
      <div className="scroll">
        {groups.map(({ c, signals }) => (
          <section key={c.id}>
            <h3>{c.name[lang]}{signals[0].standIn && <> <b className="sog">{t.sogRequired}</b></>}</h3>
            {signals[0].standIn && <p className="muted">{t.sogIcons}</p>}
            <div className="tiles">
              {signals.map((s) => (
                <button key={s.id} className="tile" disabled={full} onClick={() => pick(s.id)}>
                  <img src={iconUrl(s.icon)} alt="" loading="lazy" /><span>{s.name[lang]}</span>
                </button>
              ))}
            </div>
          </section>
        ))}
        {!groups.length && <p className="muted">{t.noResults}</p>}
      </div>
    </Dialog>
  );
}

export function IconPicker({ t, lang, current, onPick, onClose }: { t: Strings; lang: Lang; current: string; onPick(icon: string): void; onClose(): void }) {
  const [query, setQuery] = useState('');
  const label = (icon: string) => iconNames[icon]?.[lang === 'pl' ? 1 : 0]
    ?? [...data.signals, ...data.categories].find((x) => x.icon === icon)?.name[lang] ?? icon;
  const words = (icon: string) => [icon, ...(iconNames[icon] ?? []),
    ...[...data.signals, ...data.categories].filter((x) => x.icon === icon).flatMap((x) => [x.name.en, x.name.pl])];
  const groups = [
    { title: t.iconsUniversal, icons: data.icons.filter((i) => i.startsWith('Icon')) },
    { title: t.iconsSignals, icons: data.icons.filter((i) => !/^(Icon|Category)/.test(i)) },
    { title: t.iconsCategories, icons: data.icons.filter((i) => i.startsWith('Category')) },
    { title: 'SOG Prairie Fire', sog: true, icons: sogSignals.map((s) => s.icon) },
  ].map((g) => ({ ...g, icons: g.icons.filter((i) => match(query, ...words(i))) })).filter((g) => g.icons.length);
  return (
    <Dialog title={t.iconTitle} onClose={onClose} footer={<button onClick={onClose}>{t.close}</button>}>
      <div className="picker-bar"><input type="search" autoFocus placeholder={t.search} aria-label={t.search} value={query} onChange={(e) => setQuery(e.target.value)} /></div>
      <div className="scroll">
        {groups.map((g) => (
          <section key={g.title}>
            <h3>{g.title}{g.sog && <> <b className="sog">{t.sogRequired}</b></>}</h3>
            {g.sog && <p className="muted">{t.sogIcons}</p>}
            <div className="tiles small">
              {g.icons.map((i) => (
                <button key={i} className={`tile${i === current ? ' current' : ''}`} onClick={() => { onPick(i); onClose(); }}>
                  <img src={iconUrl(i)} alt="" loading="lazy" /><span>{label(i)}</span>
                </button>
              ))}
            </div>
          </section>
        ))}
        {!groups.length && <p className="muted">{t.noResults}</p>}
      </div>
    </Dialog>
  );
}

export function ImportDialog({ t, onLoad, onClose }: { t: Strings; onLoad(w: Wheel): void; onClose(): void }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const load = () => {
    try {
      onLoad(decode(code));
      onClose();
    } catch (e) {
      if (!(e instanceof CodeError)) throw e;
      setError(e.reason === 'version' ? t.errVersion : t.errFormat);
    }
  };
  return (
    <Dialog title={t.importTitle} help={`${t.importHelp} ${t.replaceConfirm}`} onClose={onClose}
      footer={<><button onClick={onClose}>{t.cancel}</button><button className="primary" disabled={!code.trim()} onClick={load}>{t.load}</button></>}>
      <textarea className="code" rows={8} autoFocus spellCheck={false} aria-label={t.code} placeholder='["KHS",1,' value={code}
        onChange={(e) => { setCode(e.target.value); setError(''); }} />
      {error && <p className="error" role="alert">{error}</p>}
    </Dialog>
  );
}
