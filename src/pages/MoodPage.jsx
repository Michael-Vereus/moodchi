import { useState } from 'react';
import { MOOD_COLORS, MOODS } from '../constants';

export function MoodPage({ api }) {
  const [mood, setMood] = useState(-1);
  return <main className="bg-grape min-h-[calc(100vh-72px)] p-6 text-center">
    <h1 className="text-white text-4xl md:text-5xl my-10">Gimana perasaanmu hari ini?</h1>
    {mood < 0 && <p className="inline-block rounded-full border-2 border-white/50 bg-white/15 px-5 py-2 text-white">Pilih satu mood untuk melanjutkan hari ini.</p>}
    <div className="grid grid-cols-2 md:grid-cols-3 gap-5 max-w-4xl mx-auto mt-8">{MOODS.map((m, i) => <button key={m} onClick={() => setMood(i)} aria-pressed={mood === i} className={`relative bg-white rounded-[2rem] border-6 py-8 text-2xl focus-visible:outline-none focus-visible:ring-8 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-grape ${MOOD_COLORS[i]} ${mood === i ? 'ring-8 ring-white scale-105 shadow-[0_12px_0_rgba(42,27,94,.25)]' : 'hover:-translate-y-1'}`}><img src={`/mood${i}.svg`} alt="" className="w-18 mx-auto mb-3" />{m}{mood === i && <span className="absolute -top-3 -right-2 grid size-9 place-items-center rounded-full border-2 border-white bg-grape text-white" aria-hidden="true">✓</span>}</button>)}</div>
    <button className="btn mt-12 block mx-auto disabled:opacity-40" disabled={mood < 0} onClick={() => api('mood', { mood: MOODS[mood] })}>Simpan</button>
    {mood < 0 && <p className="mt-3 text-sm text-white/80">Pilih mood dulu untuk menyimpan.</p>}
    <button className="text-white mt-5" onClick={() => api('mood', { mood: '' })}>Lewati dulu</button>
  </main>;
}
