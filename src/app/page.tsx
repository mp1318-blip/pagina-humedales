"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import EncuestaProyecto from "@/components/EncuestaProyecto";

const SLIDES = [
  {
    src: "/imagenes/1.jpg",
    alt: "Vista panorámica de humedal altoandino y aves",
    titulo: "Colectivo de Derechos Humanos Empoderate",
    subtitulo: "Protegiendo los humedales, comunidades y la defensa del agua.",
  },
  {
    src: "/imagenes/2.jpg",
    alt: "Espejo de agua y vegetación ribereña en humedal",
    titulo: "Monitoreo y Defensa del Territorio",
    subtitulo: "Monitoreo comunitario y defensa socioambiental del territorio.",
  },
  {
    src: "/imagenes/3.jpg",
    alt: "Conservación de ecosistemas acuáticos y biodiversidad",
    titulo: "Justicia Ecológica y Participación",
    subtitulo: "Transparencia, participación ciudadana y justicia ecológica.",
  },
];

const MIEMBROS = [
  {
    src: "/imagenes/1-2.jpg",
    nombre: "Miembro 1",
    rol: "Defensa Territorial y Humedales",
  },
  {
    src: "/imagenes/2-2.jpg",
    nombre: "Miembro 2",
    rol: "Monitoreo Comunitario",
  },
  {
    src: "/imagenes/3-3.jpg",
    nombre: "Miembro 3",
    rol: "Acompañamiento Legal y Social",
  },
];

export default function HomePage() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* Carrusel principal responsive */}
      <section className="relative h-[400px] w-full overflow-hidden bg-slate-900 sm:h-[480px] md:h-[540px]">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />

            <div className="relative z-20 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-10 pb-6 text-center text-white sm:px-14">
              <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/80 bg-white/95 p-1.5 shadow-lg sm:mb-4 sm:h-20 sm:w-20 sm:p-2">
                <img
                  src="/imagenes/logo.jpg"
                  alt="Logo Colectivo"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>

              <h1 className="max-w-3xl text-2xl font-extrabold leading-tight tracking-tight drop-shadow-md sm:text-4xl md:text-5xl">
                {slide.titulo}
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm text-slate-100 drop-shadow sm:mt-3 sm:text-lg">
                {slide.subtitulo}
              </p>
            </div>
          </div>
        ))}

        {/* Flechas izquierda / derecha */}
        <button
          onClick={prevSlide}
          aria-label="Imagen anterior"
          className="absolute left-2 top-1/2 z-30 -translate-y-1/2 rounded-full bg-black/45 px-3 py-1.5 text-lg text-white backdrop-blur-xs transition hover:bg-black/70 sm:left-4 sm:p-2.5"
        >
          ‹
        </button>
        <button
          onClick={nextSlide}
          aria-label="Siguiente imagen"
          className="absolute right-2 top-1/2 z-30 -translate-y-1/2 rounded-full bg-black/45 px-3 py-1.5 text-lg text-white backdrop-blur-xs transition hover:bg-black/70 sm:right-4 sm:p-2.5"
        >
          ›
        </button>

        {/* Indicadores de puntos */}
        <div className="absolute bottom-11 left-1/2 z-30 flex -translate-x-1/2 gap-2 sm:bottom-14">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              aria-label={`Ir a diapositiva ${idx + 1}`}
              className={`h-2 rounded-full transition-all sm:h-2.5 ${
                idx === current ? "w-6 bg-white sm:w-7" : "w-2 bg-white/50 sm:w-2.5"
              }`}
            />
          ))}
        </div>

        {/* Ondulación inferior blanca */}
        <svg
          viewBox="0 0 1440 90"
          className="pointer-events-none absolute -bottom-1 left-0 z-20 h-10 w-full fill-white sm:h-16 md:h-20"
          preserveAspectRatio="none"
        >
          <path d="M0,32 C360,95 1080,-10 1440,55 L1440,90 L0,90 Z" />
        </svg>
      </section>

      {/* Accesos rápidos principales */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
          <Link
            href="/humedales"
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-600/40 hover:shadow-md sm:p-6"
          >
            <span className="inline-block rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
              Territorio y Agua
            </span>
            <h2 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-emerald-800 sm:text-xl">
              Humedales y Coordenadas
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Conoce los humedales registrados, su ubicación exacta, por qué deben protegerse y cómo ubicarlos en el mapa.
            </p>
          </Link>

          <Link
            href="/eventos"
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-600/40 hover:shadow-md sm:p-6"
          >
            <span className="inline-block rounded-lg bg-lime-50 px-3 py-1 text-xs font-bold text-[#3f6212]">
              Participación Ciudadana
            </span>
            <h2 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-[#3f6212] sm:text-xl">
              Eventos y Reuniones
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Revisa fechas, ciudades, objetivos de cada actividad, qué integrante asistirá y regístrate para participar.
            </p>
          </Link>

          <Link
            href="/noticias"
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-emerald-600/40 hover:shadow-md sm:p-6"
          >
            <span className="inline-block rounded-lg bg-sky-50 px-3 py-1 text-xs font-bold text-sky-800">
              Actualidad
            </span>
            <h2 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-sky-800 sm:text-xl">
              Noticias y Comunicados
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Mantente informado sobre pronunciamientos, acciones legales, monitoreos y novedades del colectivo.
            </p>
          </Link>
        </div>
      </section>

      {/* Miembros del Colectivo */}
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6 sm:pb-8">
        <div className="mb-6 text-center">
          <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-700">
            Equipo
          </span>
          <h2 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">
            Miembros del Colectivo
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
          {MIEMBROS.map((m) => (
            <div
              key={m.src}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
            >
              <img
                src={m.src}
                alt={m.nombre}
                className="h-56 w-full object-cover object-center sm:h-64"
              />
              <div className="p-4 text-center">
                <h3 className="text-base font-bold text-slate-900">{m.nombre}</h3>
                <p className="mt-1 text-xs text-slate-600">{m.rol}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Encuesta de calificación y comentarios */}
      <EncuestaProyecto />
    </div>
  );
}