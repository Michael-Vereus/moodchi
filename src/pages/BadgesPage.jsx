import { BADGE_NAMES } from '../constants';
import { n } from '../lib/utils';

export function BadgesPage({ u, freshBadges, onOpenLog }) {
  return <div className="space-y-7">
    <div className="bg-aqua rounded-[2rem] p-7">Total poin<h1 className="text-5xl">{n(u.total)}</h1></div>
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {BADGE_NAMES.map((b, i) => {
        const fresh = freshBadges.includes(u.badges[i]);
        return <div key={b} className={`card relative text-center ${i === 5 ? 'col-span-2 md:col-span-5 md:flex md:text-left items-center gap-7' : ''} ${u.total < u.badges[i] ? 'opacity-50' : ''} ${fresh ? 'badge-glow' : ''}`}>
          {fresh && <span className="badge-sparkle" aria-hidden="true"><span className="sparkle">✦</span><span className="sparkle">✦</span><span className="sparkle">✦</span></span>}
          <img src={`/badge${i}.svg`} alt="" className={`size-24 rounded-full border-4 border-ink ${i === 5 ? 'mx-auto md:mx-0' : 'mx-auto mb-5'}`} />
          <div><h2 className="text-2xl">{b}</h2><p>{n(u.badges[i])} poin{i === 5 && (u.total < u.badges[5] ? ` · badge tertinggi, tinggal ${n(u.badges[5] - u.total)} poin lagi!` : ' · tercapai!')}</p></div>
        </div>;
      })}
    </div>
    <button className="btn !bg-pink !shadow-[0_6px_0_#d9609f]" onClick={onOpenLog}>Lihat riwayat poin</button>
  </div>;
}
