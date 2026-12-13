import { useEffect, useRef, useState } from 'react';
import { reduceMotion } from '../lib/motion';
import { BackIcon } from './Icons';

export function Modal({ children, close, wide = false, back = false }) {
  const [closing, setClosing] = useState(false);
  const timer = useRef();
  const closeRef = useRef();
  const requestClose = () => {
    if (closing) return;
    if (reduceMotion()) { close(); return; }
    setClosing(true);
    timer.current = setTimeout(close, 180);
  };
  closeRef.current = requestClose;
  useEffect(() => {
    const onKeyDown = e => { if (e.key === 'Escape') closeRef.current?.(); };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('keydown', onKeyDown); clearTimeout(timer.current); };
  }, []);
  return <div className={`modal-backdrop fixed inset-0 z-50 bg-ink/60 grid place-items-center p-4 ${closing ? 'is-closing' : ''}`} role="presentation">
    <div role="dialog" aria-modal="true" className={`modal-card card w-full ${wide ? 'modal-wide max-w-2xl md:p-8' : 'max-w-md'} max-h-[85vh] overflow-auto space-y-3`}>
      {back && <div className="sticky top-0 z-20 -mx-6 -mt-6 flex items-center bg-white/95 px-4 py-3 backdrop-blur md:-mx-8 md:-mt-8 md:px-6"><button type="button" aria-label="Kembali" title="Kembali" onClick={requestClose} className="grid size-11 place-items-center rounded-full border-[3px] border-ink bg-lilac text-ink shadow-[0_4px_0_#b7a0e8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-grape/30"><BackIcon /></button></div>}
      {children}
      {!back && <button className="btn w-full" onClick={requestClose}>Tutup</button>}
    </div>
  </div>;
}
