import { Pet } from './Pet';

export function QuizCelebration({ u, fx }) {
  if (fx?.type !== 'quiz' || !u?.kind) return null;
  return <div key={fx.ts} className="quiz-celebrate fixed bottom-24 inset-x-0 z-30 pointer-events-none grid place-items-center"><Pet kind={u.kind} state={u.state} worn={u.worn} size="w-36" interactive={false} /></div>;
}
