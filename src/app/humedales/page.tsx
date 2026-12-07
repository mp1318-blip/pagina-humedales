"use client";

import { useAppData } from "@/context/AppDataContext";

export default function HumedalesPage() {
  const { humedales } = useAppData();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-emerald-950 sm:text-4xl">
        Humedales Protegidos y Coordenadas
      </h1>
      <p className="mt-2 text-slate-600">
        Conoce la ubicación geográfica, características y razones por las cuales
        debemos defender cada ecosistema acuático.
      </p>

      <div className="mt-10 space-y-10">
        {humedales.map((h) => {
          const mapsUrl = `https://www.google.com/maps?q=${h.latitud},${h.longitud}`;

          return (
            <article
              key={h.id}
              className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-12"
            >
              {/* Imagen del Humedal */}
              <div className="md:col-span-5 bg-slate-100">
                <img
                  src={h.imagen || "/images/carrusel-1.jpg"}
                  alt={h.nombre}
                  className="h-72 w-full object-cover md:h-full"
                />
              </div>

              {/* Información y Coordenadas */}
              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                      {h.ubicacion}
                    </span>

                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-emerald-600 hover:text-emerald-700"
                    >
                      <span>📍 {h.latitud}, {h.longitud}</span>
                      <span className="underline">Ver mapa</span>
                    </a>
                  </div>

                  <h2 className="mt-3 text-2xl font-bold text-slate-900">
                    {h.nombre}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {h.descripcion}
                  </p>

                  {/* Bloque destacado: Por qué debe ser protegido */}
                  <div className="mt-5 rounded-xl border-l-4 border-[#4d7c0f] bg-emerald-50/70 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                      ¿Por qué debe ser protegido?
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">
                      {h.porqueProteger}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}