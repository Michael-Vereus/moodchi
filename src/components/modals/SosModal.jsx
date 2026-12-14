import { SOS_CONTACTS } from "../../constants";

export function SosModal() {
  return (
    <>
      <h2 className="text-3xl">Bantuan darurat</h2>
      <p>
        Kamu tidak sendirian. Moodchi tidak memberi diagnosis dan tidak
        menggantikan tenaga profesional.
      </p>
      {SOS_CONTACTS.map(([a, b, t]) => (
        <div
          key={a}
          className="flex items-center gap-2 border-t-2 border-lilac py-2"
        >
          <span className="flex-1">
            {a}
            <br />
            <b>{b}</b>
          </span>
          <a className="rounded-full bg-mint px-4 py-2" href={"tel:" + t}>
            Telepon
          </a>
          <button onClick={() => navigator.clipboard?.writeText(b)}>
            Salin
          </button>
        </div>
      ))}
    </>
  );
}
