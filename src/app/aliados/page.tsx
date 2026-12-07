import { ALIADOS } from "@/data/colectivoData";

export default function AliadosPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-emerald-950 sm:text-4xl">
        Aliados y Colaboradores
      </h1>
      <p className="mt-2 text-slate-600">
        Organizaciones, universidades e instituciones que articulan esfuerzos junto a nosotros.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {ALIADOS.map((aliado) => (
          <div
            key={aliado.id}
            className="flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <img
              src={aliado.logo}
              alt={aliado.nombre}
              className="h-24 w-24 shrink-0 rounded-xl border border-slate-100 bg-slate-50 object-contain p-2"
            />
            <div>
              <span className="inline-block rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-800">
                {aliado.tipo}
              </span>
              <h2 className="mt-2 text-lg font-bold text-slate-900">{aliado.nombre}</h2>
              <p className="mt-1 text-sm text-slate-600">{aliado.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}