import { Pet } from "../components/Pet";

export function LandingPage({ onStart, onLogin }) {
  return (
    <>
      <section className="bg-grape text-white px-6 md:px-22 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-7xl leading-none">
            Rawat pet, rawat dirimu juga
          </h1>
          <p className="text-lg max-w-xl">
            Moodchi menemani harimu dengan quiz singkat, to-do ringan, dan teman
            kecil yang tumbuh bersamamu.
          </p>
          <div className="flex gap-5 text-ink">
            <button className="btn" onClick={onStart}>
              Ayo mulai!
            </button>
            <button
              className="rounded-full bg-white px-8 text-lg"
              onClick={onLogin}
            >
              Masuk
            </button>
          </div>
        </div>
        <div className="rounded-full bg-pink aspect-square w-full max-w-96 mx-auto grid place-items-center">
          <Pet size="w-2/3" />
        </div>
      </section>
      <section className="bg-[#fff7e6] p-6 md:p-12 grid md:grid-cols-3 gap-6">
        {[
          ["Daily Quiz","3 soal 100 poin.", "bg-sun"],
          ["Pet yang tumbuh", "Jaga streak dan dandani petmu.", "bg-mint"],
          ["Teman saling bantu", "Cairkan pet teman yang membeku.", "bg-aqua"],
        ].map(([a, b, c]) => (
          <div key={a} className={`${c} rounded-3xl p-6`}>
            <h3 className="text-2xl">{a}</h3>
            <p>{b}</p>
          </div>
        ))}
      </section>
    </>
  );
}
