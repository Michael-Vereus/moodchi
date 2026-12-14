import { useState } from "react";
import { initial } from "../lib/utils";
import { photoData } from "../lib/photo";
import { UploadIcon } from "./Icons";

export function UserPanel({ u, api, close, logout, notify }) {
  const [name, setName] = useState(u.name),
    [photo, setPhoto] = useState(u.photo || ""),
    [busy, setBusy] = useState(false),
    [err, setErr] = useState(""),
    [drag, setDrag] = useState(false);
  const [pwOpen, setPwOpen] = useState(false),
    [pw, setPw] = useState(""),
    [shown, setShown] = useState(""),
    [pwErr, setPwErr] = useState(""),
    [pwBusy, setPwBusy] = useState(false);
  const loadPhoto = async (file) => {
    if (!file) return;
    try {
      setPhoto(await photoData(file));
      setErr("");
    } catch (x) {
      setErr(x.message);
    }
  };
  const pick = async (e) => {
    await loadPhoto(e.target.files?.[0]);
    e.target.value = "";
  };
  const drop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDrag(false);
    await loadPhoto(e.dataTransfer.files?.[0]);
  };
  const save = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setErr("Nama tidak boleh kosong.");
      return;
    }
    setBusy(true);
    setErr("");
    const j = await api("profile", { name: name.trim(), photo });
    setBusy(false);
    if (j) {
      notify("Profil diperbarui.");
      close();
    }
  };
  const openPw = () => {
    setPwOpen(true);
    setPw("");
    setShown("");
    setPwErr("");
  };
  const verify = async (e) => {
    e.preventDefault();
    if (!pw) {
      setPwErr("Masukkan kata sandi.");
      return;
    }
    setPwBusy(true);
    setPwErr("");
    const j = await api("verify", { password: pw });
    setPwBusy(false);
    if (j) setShown(pw);
    else setPwErr("Kata sandi salah.");
  };
  return (
    <div className="space-y-5">
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="size-28 shrink-0 overflow-hidden rounded-full border-4 border-ink bg-lilac grid place-items-center text-4xl shadow-[0_8px_0_rgba(42,27,94,.18)]">
          {photo ? (
            <img
              src={photo}
              alt="Foto profil"
              className="size-full object-cover"
            />
          ) : (
            initial(name.trim() || u.name)
          )}
        </div>
        <div className="min-w-0">
          <h2 className="text-3xl">Akun</h2>
          <p className="truncate">{u.email}</p>
        </div>
      </div>
      <form className="space-y-4" onSubmit={save}>
        <label className="block text-sm">
          Nama
          <input
            className="field mt-1 text-base"
            value={name}
            maxLength={40}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <div className="text-sm">
          Foto profil
          <label
            onDragEnter={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setDrag(false);
            }}
            onDrop={drop}
            className={`mt-1 flex cursor-pointer flex-col items-center justify-center rounded-3xl border-[3px] border-dashed px-5 py-7 text-center transition focus-within:ring-4 focus-within:ring-grape/25 ${drag ? "border-grape bg-lilac/60" : "border-ink/30 bg-sky/50 hover:border-grape hover:bg-lilac/30"}`}
          >
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              aria-label="Pilih foto profil"
              className="sr-only"
              onChange={pick}
            />
            <UploadIcon />
            <span className="mt-2 font-head text-lg">
              {drag ? "Lepaskan foto di sini" : "Seret & lepas foto di sini"}
            </span>
            <span className="text-sm text-ink/70">
              atau klik untuk memilih PNG, JPG, atau WEBP
            </span>
          </label>
        </div>
        {photo && (
          <button
            type="button"
            className="mx-auto block text-sm text-grape"
            onClick={() => setPhoto("")}
          >
            Hapus foto
          </button>
        )}
        {err && <p className="text-sm text-red-600">{err}</p>}
        <button className="btn w-full" disabled={busy}>
          {busy ? "Menyimpan…" : "Simpan profil"}
        </button>
      </form>
      <div className="space-y-3 border-t-2 border-lilac pt-4">
        <button
          className="w-full rounded-full bg-lilac px-5 py-2"
          onClick={openPw}
        >
          Lihat kata sandi
        </button>
        <button className="w-full text-coral" onClick={logout}>
          Keluar dari akun
        </button>
      </div>
      {pwOpen && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/50 p-4">
          <form className="card w-full max-w-sm space-y-3" onSubmit={verify}>
            <h3 className="text-2xl">Lihat kata sandi</h3>
            <p className="text-sm">
              Masukkan kata sandi saat ini untuk memverifikasi.
            </p>
            {shown ? (
              <input
                className="field"
                type="text"
                readOnly
                value={shown}
                aria-label="Kata sandi"
              />
            ) : (
              <input
                autoFocus
                className="field"
                type="password"
                placeholder="Kata sandi saat ini"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
              />
            )}
            {pwErr && <p className="text-sm text-red-600">{pwErr}</p>}
            <div className="flex gap-2">
              <button
                type="button"
                className="btn flex-1 !bg-lilac !shadow-[0_6px_0_#b7a0e8]"
                onClick={() => setPwOpen(false)}
              >
                Tutup
              </button>
              {!shown && (
                <button className="btn flex-1" disabled={pwBusy || !pw}>
                  {pwBusy ? "Memeriksa…" : "Tampilkan"}
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
