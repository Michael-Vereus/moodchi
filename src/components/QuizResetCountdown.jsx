import { useEffect, useState } from 'react';
import { formatCountdown, msUntilNextMidnight } from '../lib/time';

export function QuizResetCountdown({ className = '' }) {
  const [remaining, setRemaining] = useState(() => msUntilNextMidnight());
  useEffect(() => {
    const tick = () => setRemaining(msUntilNextMidnight());
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return <span role="timer" aria-live="off" title="Quiz akan direset pada tengah malam" className={`inline-flex items-center gap-2 rounded-full border-2 border-ink/15 bg-white/75 px-4 py-1.5 text-sm text-ink ${className}`}>Reset quiz dalam <b className="tabular-nums">{formatCountdown(remaining)}</b></span>;
}
