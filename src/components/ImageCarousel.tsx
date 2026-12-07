"use client";

import { useState, useEffect } from "react";
import { INFO_COLECTIVO } from "@/data/colectivoData";

// Cambia o agrega aquí las rutas de tus propias imágenes en public/images/
const SLIDES = [
  {
    src: "/imagenes/1.jpg",
    alt: "Paisaje de humedal y montañas",
    subtitulo: INFO_COLECTIVO.slogan,
  },
  {
    src: "/imagenes/2.jpg",
    alt: "Conservación de ecosistemas acuáticos",
    subtitulo: "Protegiendo el agua y la biodiversidad de nuestro territorio",
  },
  {
    src: "/imagenes/3.jpg",
    alt: "Trabajo comunitario y defensa ambiental",
    subtitulo: "Educación, investigación y acción ciudadana por los humedales",
  },
];

export default function ImageCarousel() {
  const [actual, setActual] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActual((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const anterior = () => {
    setActual((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const siguiente = () => {
    setActual((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-slate-100">
      {/* Onda superior suave estilo referencia */}
      <svg
        viewBox="0 0 1440 70"
        className="pointer-events-none absolute top-0 left-0 z-20 h-8 w-full fill-white sm:h-12"
        preserveAspectRatio="none"
      >
        <path d="M0,0 L1440,0 L1440,25 C1120,75 720,75 360,25 C180,0 80,10 0,35 Z" />
      </svg>

      {/* Contenedor de imágenes */}
      <div className="relative h-[420px] w-full sm:h-[520px] md:h-[580px]">
        {SLIDES.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              index === actual ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          />
        ))}

        {/* Capa oscura suave para que el logo y texto resalten */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/45" />

        {/* Logo y nombre centrados sobre el carrusel */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-white">
          <img
            src="/imagenes/logo.jpg"
            alt="Logo del colectivo"
            className="h-28 w-28 rounded-full border-2 border-white/80 bg-white/90 object-contain p-1 shadow-xl sm:h-36 sm:w-36"
            />
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight drop-shadow sm:text-5xl">
            {INFO_COLECTIVO.nombre}
          </h1>
          <p className="mt-2 max-w-2xl text-sm font-medium text-emerald-50 drop-shadow sm:text-lg">
            {SLIDES[actual].subtitulo}
          </p>
        </div>

        {/* Botón Anterior */}
        <button
          onClick={anterior}
          aria-label="Imagen anterior"
          className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/80 px-3 py-2 text-lg font-bold text-slate-800 shadow transition hover:bg-white"
        >
          ‹
        </button>

        {/* Botón Siguiente */}
        <button
          onClick={siguiente}
          aria-label="Imagen siguiente"
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/80 px-3 py-2 text-lg font-bold text-slate-800 shadow transition hover:bg-white"
        >
          ›
        </button>

        {/* Indicadores de diapositiva */}
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setActual(index)}
              aria-label={`Ir a imagen ${index + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                index === actual ? "w-7 bg-white" : "w-2.5 bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Onda inferior suave */}
      <svg
        viewBox="0 0 1440 70"
        className="pointer-events-none absolute bottom-0 left-0 z-20 h-8 w-full fill-white sm:h-12"
        preserveAspectRatio="none"
      >
        <path d="M0,35 C360,80 980,0 1440,45 L1440,70 L0,70 Z" />
      </svg>
    </section>
  );
}