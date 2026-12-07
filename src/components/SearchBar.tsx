"use client";
import { useState } from "react";
import Link from "next/link";
import { INFO_COLECTIVO, INTEGRANTES, ALIADOS } from "@/data/colectivoData";
import { useAppData } from "@/context/AppDataContext";

interface ResultadoBusqueda {
  titulo: string;
  categoria: string;
  ruta: string;
}

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [abierto, setAbierto] = useState(false);
  const { humedales, noticias, eventos } = useAppData();

  const indicePublico: ResultadoBusqueda[] = [
    { titulo: "Misión y Visión del Colectivo", categoria: "Nosotros", ruta: "/nosotros" },
    ...INFO_COLECTIVO.objetivos.map((obj) => ({
      titulo: obj,
      categoria: "Objetivos",
      ruta: "/nosotros",
    })),
    ...INTEGRANTES.map((int) => ({
      titulo: `${int.nombre} - ${int.rol}`,
      categoria: "Integrantes",
      ruta: "/integrantes",
    })),
    ...ALIADOS.map((ali) => ({
      titulo: `${ali.nombre} (${ali.tipo})`,
      categoria: "Aliados",
      ruta: "/aliados",
    })),
    ...humedales.map((h) => ({
      titulo: `${h.nombre} (${h.ubicacion})`,
      categoria: "Humedales",
      ruta: "/humedales",
    })),
    ...noticias.map((n) => ({
      titulo: n.titulo,
      categoria: "Noticias",
      ruta: "/noticias",
    })),
    ...eventos.map((ev) => ({
      titulo: `${ev.titulo} - ${ev.ciudad} (${ev.fechaInicio})`,
      categoria: "Eventos",
      ruta: "/eventos",
    })),
    { titulo: "Contacto y teléfono", categoria: "Contacto", ruta: "/contacto" },
  ];

  const resultados =
    query.trim().length > 1
      ? indicePublico.filter(
          (item) =>
            item.titulo.toLowerCase().includes(query.toLowerCase()) ||
            item.categoria.toLowerCase().includes(query.toLowerCase())
        )
      : [];

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={query}
        onFocus={() => setAbierto(true)}
        onBlur={() => setTimeout(() => setAbierto(false), 200)}
        onChange={(e) => {
          setQuery(e.target.value);
          setAbierto(true);
        }}
        placeholder="Buscar..."
        className="w-full rounded-full border border-slate-300 bg-slate-50 px-3.5 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
      />

      {abierto && query.trim().length > 1 && (
        <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl z-50">
          {resultados.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {resultados.slice(0, 6).map((res, i) => (
                <li key={i}>
                  <Link
                    href={res.ruta}
                    className="block rounded-lg px-3 py-2 text-left transition hover:bg-emerald-50"
                  >
                    <span className="block text-[11px] font-semibold uppercase text-emerald-700">
                      {res.categoria}
                    </span>
                    <span className="line-clamp-1 text-xs font-medium text-slate-800">
                      {res.titulo}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-2 text-xs text-slate-500">
              No se encontraron resultados públicos para &quot;{query}&quot;.
            </p>
          )}
        </div>
      )}
    </div>
  );
}