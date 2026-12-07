"use client";

import { useState } from "react";
import { useAppData } from "@/context/AppDataContext";

export default function NoticiasPage() {
  const { noticias } = useAppData();
  const [noticiaExpandida, setNoticiaExpandida] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-emerald-950 sm:text-4xl">
        Noticias y Comunicados
      </h1>
      <p className="mt-2 text-slate-600">
        Actualizaciones, informes de campo y acciones del colectivo en defensa del medio ambiente.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {noticias.map((n) => {
          const abierta = noticiaExpandida === n.id;

          return (
            <article
              key={n.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <img
                src={n.imagen || "/images/carrusel-1.jpg"}
                alt={n.titulo}
                className="h-56 w-full object-cover"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold uppercase text-emerald-700">
                      {n.categoria}
                    </span>
                    <span className="text-slate-400">{n.fecha}</span>
                  </div>

                  <h2 className="mt-2 text-xl font-bold text-slate-900">
                    {n.titulo}
                  </h2>

                  <p className="mt-2 text-sm text-slate-600">{n.resumen}</p>

                  {abierta && (
                    <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-700">
                      {n.contenido}
                    </p>
                  )}
                </div>

                <div className="mt-6">
                  <button
                    onClick={() => setNoticiaExpandida(abierta ? null : n.id)}
                    className="text-sm font-bold text-[#4d7c0f] hover:underline"
                  >
                    {abierta ? "Mostrar menos ↑" : "Leer noticia completa →"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}