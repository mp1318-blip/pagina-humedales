import { INFO_COLECTIVO } from "@/data/colectivoData";

export default function NosotrosPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-emerald-950 sm:text-4xl">
        Sobre Nuestro Colectivo
      </h1>
      <p className="mt-3 text-base text-slate-600">{INFO_COLECTIVO.slogan}</p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8">
          <h2 className="text-xl font-bold text-emerald-900">Nuestra Misión</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{INFO_COLECTIVO.mision}</p>
        </div>

        <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-8">
          <h2 className="text-xl font-bold text-teal-900">Nuestra Visión</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{INFO_COLECTIVO.vision}</p>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Objetivos del Colectivo</h2>
        <ul className="mt-4 space-y-3">
          {INFO_COLECTIVO.objetivos.map((objetivo, index) => (
            <li key={index} className="flex items-start gap-3 text-slate-700">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                {index + 1}
              </span>
              <span>{objetivo}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}