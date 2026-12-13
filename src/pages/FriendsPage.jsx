import { useState } from 'react';
import { Pet } from '../components/Pet';
import { LABEL } from '../constants';

export function FriendsPage({ u, api, flash, fx }) {
  const [query, setQuery] = useState('');
  const sendRequest = e => { e.preventDefault(); api('friend', { q: query }); };
  return <div className="max-w-3xl mx-auto space-y-5">
    <h1 className="text-4xl">Teman</h1>
    <form className="card flex flex-wrap gap-3" onSubmit={sendRequest}>
      <p className="w-full">Kode undanganmu: <b className="text-grape">{u.code}</b></p>
      <input className="field flex-1 min-w-0" placeholder="Username atau kode undangan" value={query} onChange={e => setQuery(e.target.value)} />
      <button className="btn">Kirim</button>
    </form>
    {u.friends.map(x => <div key={x.id} className="card flex flex-wrap items-center gap-4">
      <div className="w-24"><Pet size="w-20" kind={x.kind || 'kucing'} state={x.state} crack={fx?.type === 'crack' && fx.id === x.id} /></div>
      <div className="flex-1"><h3 className="text-xl">{x.name}</h3><p>{x.ok ? `${x.pet || 'Pet'} · ${LABEL[x.state]}${x.asked && x.state === 'beku' ? ' · minta bantuan' : ''}` : x.incoming ? 'Ingin berteman' : 'Menunggu diterima'}</p></div>
      {x.incoming && <><button className="btn" onClick={() => api('answer', { id: x.id, yes: true })}>Terima</button><button onClick={() => api('answer', { id: x.id })}>Tolak</button></>}
      {!!x.ok && x.state === 'beku' && <button className="btn !bg-aqua" onClick={async () => { const j = await api('revive', { id: x.id }); if (j) flash('crack', x.id); }}>Bantu cairkan</button>}
    </div>)}
  </div>;
}
