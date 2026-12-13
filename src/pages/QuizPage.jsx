import { useState } from 'react';
import { Bar } from '../components/Bar';
import { QuizResetCountdown } from '../components/QuizResetCountdown';

export function QuizPage({ u, api, flash }) {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState({});
  const finish = async () => { if (u.done) return; const j = await api('quiz'); if (j) flash('quiz'); };
  return <div className="max-w-2xl mx-auto space-y-5">
    <div className="flex justify-end"><QuizResetCountdown /></div>
    {u.done ? <>
      <h1 className="text-4xl">Quiz hari ini selesai!</h1>
      {u.quiz.s.map(q => <div key={q.q} className="card"><h3 className="text-xl">{q.q}</h3><p className="text-emerald-600">{q.o[q.a]}</p><p>{q.e}</p></div>)}
    </> : step < 0 ? <>
      <h1 className="text-4xl">{u.quiz.t}</h1>
      <p className="card">{u.quiz.i}</p>
      <button className="btn" onClick={() => setStep(0)}>Mulai quiz</button>
    </> : <>
      <p>Soal {step + 1} dari 3</p>
      <Bar v={(step + 1) / 3} c="bg-grape" />
      <h1 className="text-4xl">{u.quiz.s[step].q}</h1>
      {u.quiz.s[step].o.map((o, i) => <button key={o} onClick={() => setAnswers(prev => ({ ...prev, [step]: i }))} className={`!font-sans !font-bold block w-full text-left rounded-3xl border-[3px] border-ink px-8 py-5 ${answers[step] === i ? 'bg-mint' : 'bg-white'}`}>{o}</button>)}
      <button disabled={answers[step] == null} className="btn !bg-grape text-white !shadow-[0_6px_0_#451ab5] ml-auto block disabled:opacity-50" onClick={() => step < 2 ? setStep(step + 1) : finish()}>Lanjut</button>
    </>}
  </div>;
}
