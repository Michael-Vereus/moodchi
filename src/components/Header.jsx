import { NAV_ITEMS } from "../constants";
import { initial } from "../lib/utils";

export function Header({ inApp, u, page, navLocked, onNavigate, onOpenModal }) {
  return (
    <header className="bg-white border-b-[3px] border-ink flex flex-wrap items-center gap-3 px-4 md:px-7 py-3">
      <div className="flex items-center gap-2 font-head font-extrabold text-3xl text-[#0095ff]">
        <img src="/logo.svg" alt="" className="w-10" />
        moodchi
      </div>
      {inApp && (
        <nav className="order-last grid w-full grid-cols-3 gap-2 sm:grid-cols-6 lg:order-none lg:flex lg:w-auto lg:mx-auto">
          {NAV_ITEMS.map((p) => (
            <button
              key={p}
              onClick={() => onNavigate(p)}
              disabled={navLocked}
              title={navLocked ? "Pilih mood dulu" : undefined}
              className={`rounded-full px-3 py-2 text-sm whitespace-nowrap disabled:opacity-40 lg:px-5 lg:text-base ${page === p ? "bg-sun" : ""}`}
            >
              {p}
            </button>
          ))}
        </nav>
      )}
      <div className={`ml-auto flex gap-2 ${inApp ? "lg:ml-0" : ""}`}>
        {inApp && (
          <>
            <button
              aria-label="Notifikasi"
              className="size-11 rounded-full bg-sun"
              onClick={() => onOpenModal("notif")}
            >
              🔔
            </button>
            <button
              aria-label="Akun dan profil"
              className="size-11 overflow-hidden rounded-full bg-lilac"
              onClick={() => onOpenModal("user")}
            >
              {u.photo ? (
                <img src={u.photo} alt="" className="size-full object-cover" />
              ) : (
                initial(u.name)
              )}
            </button>
          </>
        )}
        <button
          className="rounded-full bg-coral border-[3px] border-ink px-5 py-2"
          onClick={() => onOpenModal("sos")}
        >
          Darurat
        </button>
      </div>
    </header>
  );
}
