import { useState } from 'react';
import { PET_ART } from '../petArt';
import { ACCESSORIES, wornList } from '../constants';
import { reduceMotion } from '../lib/motion';

export function Pet({ kind = 'kucing', state = 'sehat', worn = '', size = 'w-64', dropId = '', crack = false, interactive = true }) {
  const [poked, setPoked] = useState(false);
  const poke = () => {
    if (reduceMotion()) return;
    setPoked(false);
    requestAnimationFrame(() => setPoked(true));
  };
  const live = interactive ? { role: 'button', tabIndex: 0, onClick: poke, onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); } } } : {};
  const accs = wornList(worn).map(i => ({ ...ACCESSORIES[i], id: i, place: ACCESSORIES[i].place[kind] || ACCESSORIES[i].place }));
  const accessory = (acc, position = '') => <img key={`acc-${acc.id}-${position}`} src={`/acc${acc.id}.svg`} alt="" style={{ top: `${acc.place.top}%`, left: `${acc.place.left}%`, width: `${acc.place.width}%` }} className={`absolute ${position === 'back' ? 'z-0' : 'z-20'} ${String(dropId) === String(acc.id) ? 'acc-drop' : ''}`} />;
  return <div className={`pet ${kind} ${state} ${size} mx-auto`} {...live}>
    <div className={`pet-inner ${poked ? 'poked' : ''}`} onAnimationEnd={e => { if (e.target === e.currentTarget && e.animationName.startsWith('poke-')) setPoked(false); }}>
      {accs.filter(acc => acc.behind).map(acc => accessory(acc, 'back'))}
      <span className="pet-art relative z-10" role="img" aria-label={`${kind} ${state}`} dangerouslySetInnerHTML={{ __html: PET_ART[kind] || PET_ART.kucing }} />
      {accs.filter(acc => !acc.behind).map(acc => accessory(acc))}
      {state === 'lemas' && <span className="pet-zz" aria-hidden="true"><span className="zz zz1">z</span><span className="zz zz2">z</span></span>}
      {state === 'beku' && <span className="pet-ice absolute inset-0 rounded-3xl bg-aqua/40 border-4 border-white text-4xl" aria-hidden="true">❄<span className="ice-crystal c1" /><span className="ice-crystal c2" /><span className="ice-crystal c3" /></span>}
      {state === 'mati' && <span className="pet-halo absolute -top-4 left-1/4 w-1/2 h-6 rounded-[50%] border-4 border-sun" aria-hidden="true" />}
      {crack && <span className="pet-crack" aria-hidden="true"><span className="crack c1" /><span className="crack c2" /><span className="crack c3" /><span className="crack c4" /></span>}
    </div>
  </div>;
}
