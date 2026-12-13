export function Bar({ v, c = 'bg-emerald-500', bg = 'bg-lilac' }) {
  return <div className={`h-4 rounded-full ${bg}`}><div className={`h-4 rounded-full transition-all ${c}`} style={{ width: `${Math.min(v, 1) * 100}%` }} /></div>;
}
