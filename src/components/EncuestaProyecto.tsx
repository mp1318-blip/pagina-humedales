"use client";

import { useState } from "react";
import { useAppData, OpinionProyecto } from "@/context/AppDataContext";

const OPCIONES: {
  valor: OpinionProyecto["calificacion"];
  etiqueta: string;
  icono: string;
}[] = [
  { valor: "Muy bueno", etiqueta: "Muy bueno", icono: "🌟" },
  { valor: "Bien", etiqueta: "Bien", icono: "👍" },
  { valor: "Regular", etiqueta: "Regular", icono: "🤔" },
  { valor: "Mal", etiqueta: "Mal / Cambiar", icono: "⚠️" },
];

export default function EncuestaProyecto() {
  const { agregarOpinion } = useAppData();

  const [calificacion, setCalificacion] =
    useState<OpinionProyecto["calificacion"] | null>(null);
  const [comentario, setComentario] = useState("");
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!calificacion) {
      setError("Selecciona qué te pareció el proyecto antes de enviar.");
      return;
    }

    if (comentario.trim().length > 0 && comentario.trim().length < 4) {
      setError("Si escribes un comentario, usa al menos 4 caracteres.");
      return;
    }

    agregarOpinion({
      calificacion,
      comentario: comentario.trim() || "Sin comentario adicional.",
    });

    setEnviado(true);
    setCalificacion(null);
    setComentario("");
  };

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase text-emerald-800">
            Encuesta del Proyecto
          </span>
          <h2 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">
            ¿Qué te pareció el proyecto?
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Elige una calificación y, si algo está mal o se puede cambiar, déjanos tu comentario.
          </p>
        </div>

        {enviado ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center sm:p-6">
            <p className="text-sm font-bold text-emerald-900 sm:text-base">
              ¡Gracias por tu calificación y comentario!
            </p>
            <p className="mt-1 text-xs text-emerald-700">
              Tu respuesta quedó registrada para revisión del equipo.
            </p>
            <button
              type="button"
              onClick={() => setEnviado(false)}
              className="mt-4 w-full rounded-lg bg-emerald-800 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-900 sm:w-auto"
            >
              Responder de nuevo
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-center text-xs font-semibold text-red-700">
                ⚠️ {error}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {OPCIONES.map((op) => {
                const seleccionado = calificacion === op.valor;
                return (
                  <button
                    key={op.valor}
                    type="button"
                    onClick={() => setCalificacion(op.valor)}
                    className={`flex min-h-[78px] flex-col items-center justify-center rounded-xl border p-3 text-center transition sm:p-4 ${
                      seleccionado
                        ? "border-emerald-700 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-600/30"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 hover:bg-white"
                    }`}
                  >
                    <span className="text-xl sm:text-2xl">{op.icono}</span>
                    <span className="mt-1.5 text-xs font-bold leading-tight">
                      {op.etiqueta}
                    </span>
                  </button>
                );
              })}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700">
                Comentario o qué se puede cambiar (Opcional)
              </label>
              <textarea
                rows={3}
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                placeholder="Escribe aquí tu comentario, crítica o sugerencia de cambio..."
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