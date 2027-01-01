import { useState } from 'react';
import { IconPicker, SignalPicker } from './Dialogs';
import { type Strings, gestures } from './i18n';
import { type Action, type Entry, type Lang, type Menu, MAX, baseIcon, baseName, iconOf, iconUrl, isOwnPath, isPath, messageOf, signalById, sogSignals, usesSog } from './model';

interface Props {
  entry: Entry; parent: Menu | null; menus: Menu[]; mainCount: number; index: number; count: number; t: Strings; lang: Lang;
  onChange(patch: Partial<Action> & Partial<Menu>): void; onRemove(): void; onDuplicate(): void; onShift(by: number): void; onMoveTo(menu: string | null): void;
}

export function Inspector({ entry, parent, menus, mainCount, index, count, t, lang, onChange, onRemove, onDuplicate, onShift, onMoveTo }: Props) {
  const [dialog, setDialog] = useState<'icon' | 'signal' | null>(null);
  const action = entry.kind === 'a' ? entry : null;
  const known = !action || ['', '-'].includes(action.gesture) || gestures.some((g) => g.id === action.gesture) || sogSignals.some((s) => s.gestures[0] === action.gesture);
  const [otherGesture, setOtherGesture] = useState(!known);
  const signalGesture = action && signalById.get(action.signal)?.gestures[0];
  const targets = menus.filter((m) => m.uid !== parent?.uid && m.children.length < MAX);

  return (
    <div className="inspector">
      <header>
        <span className="tag">{action ? t.action : t.submenu}{parent && ` · ${parent.name || baseName(parent, lang)}`}</span>
        <div className="tools">
          <button title={t.moveUp} aria-label={t.moveUp} disabled={index === 0} onClick={() => onShift(-1)}>↑</button>
          <button title={t.moveDown} aria-label={t.moveDown} disabled={index === count - 1} onClick={() => onShift(1)}>↓</button>
          <button disabled={count >= MAX} onClick={onDuplicate}>{t.duplicate}</button>
          <button className="danger" onClick={onRemove}>{t.remove}</button>
        </div>
      </header>

      <div className="identity">
        <button className="icon-button" onClick={() => setDialog('icon')} aria-label={`${t.icon}: ${t.changeIcon}`}>
          <img src={iconUrl(iconOf(entry))} alt="" /><span>{t.changeIcon}</span>
        </button>
        <label className="field">
          <span>{t.name}</span>
          <input value={entry.name} maxLength={40} placeholder={baseName(entry, lang) === '?' ? (action ? t.newAction : t.newMenu) : baseName(entry, lang)}
            onChange={(e) => onChange({ name: e.target.value })} />
        </label>
      </div>
      {entry.icon && iconOf(entry) !== baseIcon(entry) && <button className="link" onClick={() => onChange({ icon: '' })}>{t.icon}: {t.resetIcon.toLowerCase()}</button>}

      {action && usesSog(action) && <p className="sog-note"><b className="sog">SOG</b> {t.sogAction}</p>}

      {action && (
        <>
          <div className="field">
            <span>{t.signal}</span>
            <div className="row">
              <strong>{action.signal ? baseName(action, lang) : t.ownAction}</strong>
              <button onClick={() => setDialog('signal')}>{t.changeSignal}</button>
            </div>
          </div>

          <label className="field">
            <span>{t.gesture}</span>
            <select value={otherGesture ? 'other' : action.gesture} onChange={(e) => {
              const v = e.target.value;
              setOtherGesture(v === 'other');
              onChange({ gesture: v === 'other' ? '' : v });
            }}>
              <option value="">{action.signal && signalGesture ? t.gestureDefault : t.gestureNone}</option>
              {action.signal && signalGesture && <option value="-">{t.gestureNone}</option>}
              {gestures.map((g) => <option key={g.id} value={g.id}>{g[lang]}</option>)}
              <optgroup label={t.sogRequired}>
                {sogSignals.map((s) => <option key={s.id} value={s.gestures[0]}>SOG: {s.name[lang]}</option>)}
              </optgroup>
              <option value="other">{t.gestureOther}</option>
            </select>
          </label>
          {otherGesture && (
            <label className="field">
              <span>{t.gestureClass}</span>
              <input className="mono" autoFocus spellCheck={false} value={action.gesture} onChange={(e) => onChange({ gesture: e.target.value.trim() })} />
              <small>{t.gestureHelp}</small>
            </label>
          )}

          <div className="field">
            <label className="check">
              <input type="checkbox" checked={action.message !== '-'} onChange={(e) => onChange({ message: e.target.checked ? '' : '-' })} />
              <span>{t.messageShow}</span>
            </label>
            {action.message !== '-' && (
              <>
                <input aria-label={t.message} value={action.message} maxLength={80} placeholder={messageOf({ ...action, message: '' }, lang)}
                  onChange={(e) => onChange({ message: e.target.value })} />
                <small>{t.messageHelp}</small>
              </>
            )}
          </div>
        </>
      )}

      <details open={isOwnPath(entry.icon) || Boolean(action?.script) || undefined}>
        <summary>{t.advanced}</summary>
        <label className="field">
          <span>{t.iconPath}</span>
          <input className="mono" spellCheck={false} placeholder="images\icon.paa" value={isOwnPath(entry.icon) ? entry.icon : ''}
            onChange={(e) => { const v = e.target.value; onChange({ icon: !v || isPath(v) ? v : `${v}.paa` }); }} />
          <small>{t.iconPathHelp}</small>
        </label>
        {action && (
          <>
            <label className="field">
              <span>{t.script}</span>
              <textarea className="code" rows={6} spellCheck={false} placeholder={'params ["_unit", "_id"];\nhint "Hello";'} value={action.script}
                onChange={(e) => onChange({ script: e.target.value })} />
              <small>{t.scriptHelp}</small>
            </label>
            <label className="field">
              <span>{t.where}</span>
              <select value={action.where} onChange={(e) => onChange({ where: Number(e.target.value) as 0 | 1 | 2 })}>
                <option value={0}>{t.where0}</option><option value={1}>{t.where1}</option><option value={2}>{t.where2}</option>
              </select>
            </label>
          </>
        )}
      </details>

      {action && (parent || targets.length > 0) && (
        <label className="field">
          <span>{t.toMenu}</span>
          <select value="" onChange={(e) => onMoveTo(e.target.value === 'main' ? null : e.target.value)}>
            <option value="" disabled>…</option>
            {parent && <option value="main" disabled={mainCount >= MAX}>{t.mainMenu}</option>}
            {targets.map((m) => <option key={m.uid} value={m.uid}>{m.name || baseName(m, lang)}</option>)}
          </select>
        </label>
      )}

      {dialog === 'icon' && <IconPicker t={t} lang={lang} current={iconOf(entry)} onPick={(icon) => onChange({ icon: icon === baseIcon(entry) ? '' : icon })} onClose={() => setDialog(null)} />}
      {dialog === 'signal' && action && (
        <SignalPicker t={t} lang={lang} multiple={false} room={1} onClose={() => setDialog(null)}
          onPick={(signal) => onChange({ signal, name: signal ? action.name : action.name || t.newAction })} />
      )}
    </div>
  );
}
