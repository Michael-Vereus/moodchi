import { LABEL } from '../constants';

export function PetStatusChip({ pet, state }) {
  return <span className="inline-block rounded-full bg-aqua border-2 border-ink px-6 py-2">{pet} · {LABEL[state]}</span>;
}
