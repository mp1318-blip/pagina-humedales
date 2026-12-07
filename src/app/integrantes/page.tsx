import { INTEGRANTES } from "@/data/colectivoData";
export default function IntegrantesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-emerald-950 sm:text-4xl">
        Integrantes del Colectivo
      </h1>
      <p className="mt-2 text-slate-600">
        Conoce a nuestro equipo
      </p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {INTEGRANTES.map((persona) => (
          <article
            key={persona.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
          >
            <div className="h-64 w-full bg-slate-200">
              <img
                src={persona.imagen}
                alt={persona.nombre}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {persona.rol}
              </span>
              <h2 className="mt-1 text-xl font-bold text-slate-900">
                {persona.nombre}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {persona.descripcion}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}