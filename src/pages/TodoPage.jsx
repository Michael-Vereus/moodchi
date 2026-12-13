import { useState } from 'react';
import { Bar } from '../components/Bar';

export function TodoPage({ u, api, flash, fx }) {
  const [todo, setTodo] = useState('');
  const doneN = u.todos.filter(t => t.done).length;
  const add = e => { e.preventDefault(); api('add', { text: todo }); setTodo(''); };
  return <div className="grid md:grid-cols-[360px_1fr] gap-10">
    <div className="space-y-5">
      <h1 className="text-5xl">To-do harian</h1>
      <div className="bg-sun rounded-[2rem] p-6">Progres<h2 className="text-3xl mb-2">{doneN} / {u.todos.length} tugas</h2><Bar v={doneN / (u.todos.length || 1)} bg="bg-yellow-100" /></div>
      <p>Selesaikan tugas kecil, kumpulkan poin. Kamu pasti bisa!</p>
    </div>
    <div className="card">
      <form className="flex gap-3 mb-4" onSubmit={add}><input aria-label="Tugas baru" className="field min-w-0" placeholder="Tugas baru..." value={todo} onChange={e => setTodo(e.target.value)} /><button className="btn !bg-grape text-white !shadow-[0_6px_0_#451ab5] !px-6">Tambah</button></form>
      {u.todos.map(t => <label key={t.id} className="flex items-center gap-4 border-t-2 border-lilac py-5"><input type="checkbox" className="appearance-none size-8 shrink-0 rounded-lg border-[3px] border-ink checked:bg-mint" checked={!!t.done} onChange={async () => { const earns = !t.done && !t.paid && u.paid < u.max; const j = await api('check', { id: t.id }); if (j && earns) flash('todo', t.id, u.pts); }} /><span className={`flex-1 ${t.done ? 'opacity-55' : ''}`}>{t.text}</span><b className="relative text-emerald-500">{(t.paid || u.paid < u.max) && `+${u.pts}`}{fx?.type === 'todo' && fx.id === t.id && <span key={fx.ts} className="todo-float">+{fx.value}</span>}</b></label>)}
    </div>
  </div>;
}
