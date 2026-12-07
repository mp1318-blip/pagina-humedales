"use client";
import { useState } from "react";
import Link from "next/link";
import SearchBar from "./SearchBar";
export default function Navbar() {
  const [conocenosOpen, setConocenosOpen] = useState(false);
  const [menuMovil, setMenuMovil] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full bg-white text-slate-800 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="imagenes/logo.jpg"
            alt="Logo Colectivo"
            className="h-14 w-14 object-contain"
          />
          <span className="hidden sm:inline-block text-sm font-bold text-emerald-900">
            Defensa Ambiental
          </span>
        </Link>

        {/* Menú Desktop */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
          <Link
            href="/"
            className="border-b-2 border-emerald-700 pb-1 font-semibold text-emerald-800">
            Inicio
          </Link>

          {/* Desplegable Conócenos */}
          <div
            className="relative"
            onMouseEnter={() => setConocenosOpen(true)}
            onMouseLeave={() => setConocenosOpen(false)}
          >
            <button
              type="button"
              onClick={() => setConocenosOpen(!conocenosOpen)}
              className="flex items-center gap-1 pb-1 transition hover:text-emerald-700"
            >
              <span>Conócenos</span>
              <span className="text-xs">▾</span>
            </button>

            {conocenosOpen && (
              <div className="absolute left-0 top-full pt-2 w-56 z-50">
                <div className="rounded-xl border border-slate-100 bg-white py-2 shadow-lg">
                  <Link
                    href="/nosotros"
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    Misión, Visión y Objetivos
                  </Link>
                  <Link
                    href="/integrantes"
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    Integrantes del Colectivo
                  </Link>
                  <Link
                    href="/aliados"
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    Aliados y Colaboradores
                  </Link>
                  <Link
                    href="/humedales"
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    Humedales y Coordenadas
                  </Link>
                  <Link
                    href="/eventos"
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    Eventos y Actividades
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/noticias" className="pb-1 transition hover:text-emerald-700">
            Noticias
          </Link>

          <Link href="/contacto" className="pb-1 transition hover:text-emerald-700">
            Contacto
          </Link>
        </nav>

        {/* Buscador y Botón Verde */}
        <div className="hidden md:flex items-center gap-3">
          <div className="w-44 xl:w-56">
            <SearchBar />
          </div>
          <Link
            href="/denuncias"
            className="rounded-md bg-[#4d7c0f] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#3f6212]"
          >
            DENUNCIAS
          </Link>
        </div>

        {/* Botón móvil */}
        <button
          onClick={() => setMenuMovil(!menuMovil)}
          className="lg:hidden rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700"
          aria-label="Abrir menú"
        >
          ☰
        </button>
      </div>

      {/* Menú Móvil */}
      {menuMovil && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden space-y-2 text-sm">
          <Link href="/" onClick={() => setMenuMovil(false)} className="block py-1.5 font-semibold text-emerald-800">
            Inicio
          </Link>
          <div className="border-l-2 border-emerald-600 pl-3 space-y-1.5 py-1">
            <p className="text-xs font-bold uppercase text-slate-400">Conócenos</p>
            <Link href="/nosotros" onClick={() => setMenuMovil(false)} className="block py-1 text-slate-700">
              Misión, Visión y Objetivos
            </Link>
            <Link href="/integrantes" onClick={() => setMenuMovil(false)} className="block py-1 text-slate-700">
              Integrantes
            </Link>
            <Link href="/aliados" onClick={() => setMenuMovil(false)} className="block py-1 text-slate-700">
              Aliados
            </Link>
            <Link href="/humedales" onClick={() => setMenuMovil(false)} className="block py-1 text-slate-700">
              Humedales
            </Link>
            <Link href="/eventos" onClick={() => setMenuMovil(false)} className="block py-1 text-slate-700">
              Eventos
            </Link>
          </div>
          <Link href="/noticias" onClick={() => setMenuMovil(false)} className="block py-1.5 text-slate-700">
            Noticias
          </Link>
          <Link href="/contacto" onClick={() => setMenuMovil(false)} className="block py-1.5 text-slate-700">
            Contacto
          </Link>
          <div className="pt-2">
            <Link
              href="/denuncias"
              onClick={() => setMenuMovil(false)}
              className="block rounded-md bg-[#4d7c0f] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white"
            >
              DENUNCIAS
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}