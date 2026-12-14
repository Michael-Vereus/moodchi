import { Pet } from "../components/Pet";
import { PetStatusChip } from "../components/PetStatusChip";
import { ACCESSORIES, wornList } from "../constants";
import { n } from "../lib/utils";

export function ShopPage({ u, api, flash, fx }) {
  const worn = wornList(u.worn);
  const toggle = async (i, name) => {
    const id = "" + i;
    if (worn.includes(i)) {
      await api("unequip", { i });
      return;
    }
    if (
      !u.owned.includes(id) &&
      !confirm(`Tukar ${u.prices[i]} poin untuk ${name}?`)
    )
      return;
    const j = await api("buy", { i });
    if (j) flash("acc", id);
  };
  return (
    <div className="grid md:grid-cols-[520px_1fr] gap-10">
      <div className="card min-h-96 flex flex-col">
        <PetStatusChip pet={u.pet} state={u.state} />
        <div className="flex-1 grid place-items-center py-10">
          <Pet
            kind={u.kind}
            state={u.state}
            worn={u.worn}
            dropId={fx?.type === "acc" ? fx.id : ""}
          />
        </div>
      </div>
      <div>
        <div className="bg-sun rounded-[2rem] p-7 mb-7">
          Saldo poin<h1 className="text-5xl">{n(u.balance)}</h1>
        </div>
        <div className="max-h-[55vh] md:max-h-[calc(100dvh-26rem)] min-h-60 overflow-y-auto overscroll-contain pr-2 [scrollbar-width:thin]">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-4">
            {ACCESSORIES.map(({ name, color }, i) => (
              <div key={name} className="card text-center">
                <img
                  src={`/acc${i}.svg`}
                  alt=""
                  className={`size-24 p-3 mx-auto rounded-full border-4 border-ink ${color}`}
                />
                <h3 className="text-xl my-2">{name}</h3>
                <button
                  className="bg-pink rounded-full px-6 py-2"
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
    </div>
  );
}
