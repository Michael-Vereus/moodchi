export function PointLogModal({ log }) {
  return <>
    <h2 className="text-3xl">Riwayat poin</h2>
    {log.map((l, i) => <p key={i}>{l.d} · {l.note} <b>+{l.pts}</b></p>)}
  </>;
}
