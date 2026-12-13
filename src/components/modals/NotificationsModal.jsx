export function NotificationsModal({ u, remind, setRemind, onOpenFriends }) {
  const toggleReminder = async e => {
    const on = e.target.checked;
    if (on) await window.Notification?.requestPermission();
    on ? localStorage.remind = 1 : delete localStorage.remind;
    setRemind(on);
  };
  return <>
    <h2 className="text-3xl">Notifikasi</h2>
    {u.state === 'beku' && <p>{u.pet} membeku. Minta bantuan teman di Beranda.</p>}
    {u.friends.filter(x => x.incoming || (x.ok && x.asked && x.state === 'beku')).map(x => <button key={x.id} className="block" onClick={onOpenFriends}>{x.name} {x.incoming ? 'ingin berteman' : 'butuh bantuan mencairkan pet'}</button>)}
    <label className="flex gap-2"><input type="checkbox" checked={remind} onChange={toggleReminder} />Pengingat lembut (08, 10, 12, 15, 20)</label>
  </>;
}
