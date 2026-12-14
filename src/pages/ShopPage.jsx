import { Pet } from '../components/Pet';
import { PetStatusChip } from '../components/PetStatusChip';
import { ACCESSORIES, wornList } from '../constants';
import { n } from '../lib/utils';

export function ShopPage({ u, api, flash, fx }) {
  const worn = wornList(u.worn);
  const toggle = async (i, name) => {
    const id = '' + i;
    if (worn.includes(i)) { await api('unequip', { i }); return; }
    if (!u.owned.includes(id) && !confirm(`Tukar ${u.prices[i]} poin untuk ${name}?`)) return;
    const j = await api('buy', { i });
    if (j) flash('acc', id);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(320px,520px)_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-7">
      {/* Saldo: di HP tampil paling atas */}
      <div className="order-1 lg:order-none lg:col-start-2 lg:row-start-1 bg-sun rounded-3xl sm:rounded-[2rem] p-4 sm:p-7">
        <span className="text-sm sm:text-base">Saldo poin</span>
        <h1 className="text-4xl sm:text-5xl">{n(u.balance)}</h1>
      </div>

      {/* Hewan: dibuat ringkas di HP */}
      <div className="order-2 lg:order-none lg:col-start-1 lg:row-start-1 lg:row-span-2 card !p-4 sm:!p-6 flex flex-col lg:min-h-96">
        <PetStatusChip pet={u.pet} state={u.state} />
        <div className="flex-1 grid place-items-center py-4 sm:py-8 lg:py-10">
          <Pet
            kind={u.kind}
            state={u.state}
            worn={u.worn}
            size="w-36 sm:w-52 lg:w-64"
            dropId={fx?.type === 'acc' ? fx.id : ''}
          />
        </div>
      </div>

      {/* Daftar item: bisa discroll, kolom menyesuaikan layar */}
      <div className="order-3 lg:order-none lg:col-start-2 lg:row-start-2 max-h-[50dvh] sm:max-h-[60dvh] lg:max-h-[calc(100dvh-26rem)] min-h-56 overflow-y-auto overscroll-contain pr-1 sm:pr-2 [scrollbar-width:thin]">
        <div className="grid grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-3 sm:gap-4">
          {ACCESSORIES.map(({ name, color }, i) => (
            <div key={name} className="card !p-3 sm:!p-6 text-center">
              <img
                src={`/acc${i}.svg`}
                alt=""
                className={`size-16 sm:size-24 p-2 sm:p-3 mx-auto rounded-full border-4 border-ink ${color}`}
              />
              <h3 className="text-base sm:text-xl my-1.5 sm:my-2 leading-tight">{name}</h3>
              <button
                className="bg-pink rounded-full w-full px-3 sm:px-6 py-2 text-sm sm:text-base"
                onClick={() => toggle(i, name)}
              >
                {u.owned.includes('' + i)
                  ? worn.includes(i)
                    ? 'Lepas'
                    : 'Pakai'
                  : `${u.prices[i]} poin`}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
