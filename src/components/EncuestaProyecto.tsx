"use client";

import { useState } from "react";
import { useAppData } from "@/context/AppDataContext";

const PUNTUACIONES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function EncuestaProyecto() {
  const { agregarOpinion } = useAppData();

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [calificacion, setCalificacion] = useState<number | null>(null);
  const [comentario, setComentario] = useState("");
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (nombre.trim().length < 2) {
      setError("Ingresa tu nombre (mínimo 2 caracteres).");
      return;
    }

    if (apellido.trim().length < 2) {
      setError("Ingresa tu apellido (mínimo 2 caracteres).");
      return;
    }

    if (calificacion === null) {
      setError("Selecciona una calificación del 1 al 10.");
      return;
    }

    if (comentario.trim().length < 5) {
      setError("Escribe un breve comentario de qué te pareció el proyecto (mínimo 5 caracteres).");
      return;
    }

    const resultado = agregarOpinion({
      nombre,
      apellido,
      calificacion,
      comentario: comentario.trim(),
    });

    if (!resultado.ok) {
      setError(resultado.error || "No se pudo registrar la calificación.");
      return;
    }

    setEnviado(true);
    setNombre("");
    setApellido("");
    setCalificacion(null);
    setComentario("");
  };

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase text-emerald-800">
            Evaluación del Proyecto
          </span>
          <h2 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">
            Califica nuestro proyecto del 1 al 10
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Donde <strong>1</strong> es la calificación más baja y <strong>10</strong> es la más alta.
          </p>
        </div>

        {enviado ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center sm:p-6">
            <p className="text-sm font-bold text-emerald-900 sm:text-base">
              ¡Gracias por tu calificación y comentario!
            </p>
            <p className="mt-1 text-xs text-emerald-700">
              Tu evaluación quedó registrada correctamente.
            </p>
            <button
              type="button"
              onClick={() => setEnviado(false)}
              className="mt-4 w-full rounded-lg bg-emerald-800 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-900 sm:w-auto"
            >
              Registrar otra evaluación
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-center text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            {/* Nombre y Apellido */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700">
                  Nombre *
                </label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Tu nombre"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700">
                  Apellido *
                </label>
                <input
                  type="text"
                  value={apellido}
                  onChange={(e) => setApellido(e.target.value)}
                  placeholder="Tu apellido"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Escala del 1 al 10 sin iconos */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                <span>1 (Más baja)</span>
                <span>Puntuación *</span>
                <span>10 (Más alta)</span>
              </div>

              <div className="mt-2 grid grid-cols-5 gap-2 sm:grid-cols-10">
                {PUNTUACIONES.map((num) => {
                  const seleccionado = calificacion === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setCalificacion(num)}
                      className={`flex h-11 items-center justify-center rounded-xl border text-sm font-extrabold transition ${
                        seleccionado
                          ? "border-emerald-700 bg-emerald-700 text-white shadow-xs"
                          : "border-slate-300 bg-slate-50 text-slate-800 hover:border-emerald-500 hover:bg-white"
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comentario */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700">
                Comentario sobre qué te pareció el proyecto *
              </label>
              <textarea
                rows={3}
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                placeholder="Cuéntanos qué te pareció el proyecto o qué aspecto mejorarías..."
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="w-full rounded-lg bg-[#4d7c0f] px-8 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#3f6212] sm:w-auto sm:py-2.5"
              >
                Enviar Calificación
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}