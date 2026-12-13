import { useState } from 'react';
import { Pet } from '../components/Pet';
import { KIND_COLORS, KINDS } from '../constants';

export function PetSetupPage({ u, api, onSaved }) {
  const [kind, setKind] = useState('kucing');
  const [pet, setPet] = useState('');
  const first = !u.kind;
  const save = async e => {
    e.preventDefault();
    if (await api('pet', { kind, pet })) onSaved(first);
  };
  return <main className="max-w-6xl mx-auto p-5 md:py-20 grid md:grid-cols-2 gap-16 items-center">
    <div className="rounded-full bg-white aspect-square w-full max-w-md grid place-items-center mx-auto"><Pet kind={kind} size="w-3/5" /></div>
    <form className="card md:p-10 space-y-5" onSubmit={save}>
      <h1 className="text-4xl">Pilih petmu!</h1>
      <div className="grid grid-cols-4 gap-2">{KINDS.map((k, i) => <button key={k} type="button" onClick={() => setKind(k)} className={`rounded-3xl border-4 py-3 px-1 capitalize text-sm ${KIND_COLORS[i]} ${kind === k ? 'border-grape' : 'border-ink'}`}><img src={`/${k}.svg`} alt="" />{k}</button>)}</div>
      <label className="block text-sm">Nama petmu<input className="field mt-1 text-base" placeholder="Mochi" value={pet} onChange={e => setPet(e.target.value)} /></label>
      <button className="btn !bg-pink !shadow-[0_6px_0_#d9609f]">Ini petku!</button>
    </form>
  </main>;
}
