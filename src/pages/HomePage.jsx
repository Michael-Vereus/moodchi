import { Bar } from "../components/Bar";
import { Pet } from "../components/Pet";
import { PetStatusChip } from "../components/PetStatusChip";
import { QuizResetCountdown } from "../components/QuizResetCountdown";
import { MOODS, TIPS } from "../constants";
import { n } from "../lib/utils";

export function HomePage({ u, api, notify, onNavigate }) {
  const ask = async () => {
    if (await api("ask")) notify("Permintaan bantuan terkirim ke teman.");
  };
  return (
    <>
      <div className="flex flex-wrap justify-between gap-4 mb-7">
        <h1 className="text-4xl md:text-5xl">Hai, {u.name}!</h1>
        <div className="flex gap-3">
          <div className="bg-orange-300 rounded-3xl px-5 py-2">
            Streak<h3 className="text-2xl">{u.streak} hari</h3>
          </div>
          <div className="bg-aqua rounded-3xl px-5 py-2">
            Total poin<h3 className="text-2xl">{n(u.total)}</h3>
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-7">
        <div className="card min-h-96 flex flex-col">
          <PetStatusChip pet={u.pet} state={u.state} />
          <div className="flex-1 grid place-items-center py-8">
            <Pet kind={u.kind} state={u.state} worn={u.worn} />
          </div>
          {u.state === "beku" && (
            <button className="btn" onClick={ask}>
              Minta bantuan teman
            </button>
          )}
          {u.state === "mati" && (
            <>
              <p className="text-center mb-4">
                Tidak apa-apa, ayo mulai lagi. Selesaikan quiz 3 hari beruntun (
                {u.recover || 0}/3) atau rawat pet baru.
              </p>
              <button className="btn" onClick={() => onNavigate("PetBaru")}>
                Pet baru
              </button>
            </>
          )}
        </div>
        <div className="space-y-5">
          <button
            className="w-full text-left bg-grape text-white rounded-[2rem] p-6 shadow-[0_6px_0_#451ab5]"
            onClick={() => onNavigate("Quiz")}
          >
            <span className="flex justify-between">
              Daily Quiz
              <b className="bg-sun text-ink rounded-full px-5 py-1">
                {u.done ? "Selesai" : "+100 poin"}
              </b>
            </span>
            <h2 className="text-3xl">{u.quiz.t}</h2>
            <p>
              1 info singkat dan 3 soal.
              {!u.done &&
                u.state !== "beku" &&
                ` Streak naik jadi ${u.streak + 1}!`}
            </p>
            <QuizResetCountdown className="mt-3 !border-white/30 !bg-white/15 !text-white" />
          </button>
          <div className="bg-pink rounded-[2rem] p-6">
            <p className="text-sm">
              Rekomendasi {u.mood && `buat mood ${u.mood}`}
            </p>
            <h3 className="text-xl">
              {TIPS[Math.max(MOODS.indexOf(u.mood), 0)]}
            </h3>
          </div>
          <button
            className="card w-full text-left"
            onClick={() => onNavigate("To-do")}
          >
            <span className="flex justify-between mb-2">
              To-do hari ini
              <span>
                {u.paid}/{u.max} tugas berpoin
              </span>
            </span>
            <Bar v={u.paid / u.max} />
            <p className="mt-3">
              Berikutnya:{" "}
              {u.todos.find((t) => !t.done)?.text || "tambah tugas kecil"}
            </p>
          </button>
        </div>
      </div>
    </>
  );
}
