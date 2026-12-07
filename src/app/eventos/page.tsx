"use client";

import { useState } from "react";
import { useAppData } from "@/context/AppDataContext";

export default function EventosPage() {
  const { eventos, registrarParticipanteEvento } = useAppData();

  const [eventoActivoId, setEventoActivoId] = useState<string | null>(null);
  const [nombreApellido, setNombreApellido] = useState("");
  const [ci, setCi] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [error, setError] = useState("");
  const [confirmacion, setConfirmacion] = useState<string | null>(null);

  const abrirFormulario = (eventoId: string) => {
    setEventoActivoId(eventoId);
    setError("");
    setConfirmacion(null);
    setNombreApellido("");
    setCi("");
    setTelefono("");
    setCorreo("");
  };

  const handleRegistro = (e: React.FormEvent, eventoId: string) => {
    e.preventDefault();
    setError("");

    const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{5,70}$/;
    if (!regexNombre.test(nombreApellido.trim())) {
      setError("Ingresa nombre y apellido válido (solo letras, mínimo 5 caracteres).");
      return;
    }

    const regexCi = /^[0-9]{5,10}(-[a-zA-Z0-9]{1,3})?$/;
    if (!regexCi.test(ci.trim())) {
      setError("El CI debe tener entre 5 y 10 dígitos (ej. 7543210 o 7543210-CH).");
      return;
    }

    const regexTel = /^[0-9]{7,12}$/;
    if (!regexTel.test(telefono.trim())) {
      setError("Ingresa un número de teléfono válido (7 a 12 dígitos numéricos).");
      return;
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo.trim())) {
      setError("Ingresa un correo electrónico válido (ej. persona@correo.com).");
      return;
    }

    registrarParticipanteEvento(eventoId, {
      nombreApellido: nombreApellido.trim(),
      ci: ci.trim().toUpperCase(),
      telefono: telefono.trim(),
      correo: correo.trim().toLowerCase(),
    });

    setConfirmacion("¡Registro completado! Tu participación ha sido guardada.");
    setNombreApellido("");
    setCi("");
    setTelefono("");
    setCorreo("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-emerald-950 sm:text-4xl">
        Eventos, Reuniones y Actividades
      </h1>
      <p className="mt-2 text-slate-600">
        Revisa las fechas de inicio y cierre, ciudades, objetivos y regístrate para participar.
      </p>

      <div className="mt-10 space-y-6">
        {eventos.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500">
            No hay eventos programados por el momento.
          </div>
        ) : (
          eventos.map((ev) => {
            const estaAbierto = eventoActivoId === ev.id;

            return (
              <article
                key={ev.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-800">
                        Ciudad: {ev.ciudad}
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                        Inicio: <strong>{ev.fechaInicio}</strong> — Fin: <strong>{ev.fechaFin}</strong>
                      </span>
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900">
                      {ev.titulo}
                    </h2>

                    <p className="text-sm leading-relaxed text-slate-600">
                      <strong className="text-slate-800">Objetivo / ¿Para qué es?:</strong>{" "}
                      {ev.objetivo}
                    </p>

                    <p className="text-xs font-semibold text-emerald-800">
                      Representante del colectivo asignado: {ev.representanteColectivo}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      estaAbierto ? setEventoActivoId(null) : abrirFormulario(ev.id)
                    }
                    className="rounded-lg bg-[#4d7c0f] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#3f6212]"
                  >
                    {estaAbierto ? "Cerrar registro" : "Registrarse al evento"}
                  </button>
                </div>

                {/* Formulario de inscripción pública */}
                {estaAbierto && (
                  <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6">
                    <h3 className="text-base font-bold text-slate-900">
                      Formulario de Registro — {ev.titulo}
                    </h3>

                    {confirmacion && (
                      <div className="mt-4 rounded-xl border border-emerald-300 bg-emerald-100 p-3.5 text-xs font-bold text-emerald-900">
                        ✅ {confirmacion}
                      </div>
                    )}

                    {error && (
                      <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-700">
                        ⚠️ {error}
                      </div>
                    )}

                    <form
                      onSubmit={(e) => handleRegistro(e, ev.id)}
                      noValidate
                      className="mt-4 grid gap-4 sm:grid-cols-2"
                    >
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700">
                          Nombre y Apellido *
                        </label>
                        <input
                          type="text"
                          value={nombreApellido}
                          onChange={(e) => setNombreApellido(e.target.value)}
                          placeholder="Ej. María López Quispe"
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700">
                          Carnet de Identidad (CI) *
                        </label>
                        <input
                          type="text"
                          value={ci}
                          onChange={(e) => setCi(e.target.value)}
                          placeholder="Ej. 7543210"
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700">
                          Teléfono / Celular *
                        </label>
                        <input
                          type="tel"
                          value={telefono}
                          onChange={(e) => setTelefono(e.target.value.replace(/\D/g, ""))}
                          placeholder="Ej. 71234567"
                          maxLength={12}
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-700">
                          Correo Electrónico *
                        </label>
                        <input
                          type="email"
                          value={correo}
                          onChange={(e) => setCorreo(e.target.value)}
                          placeholder="Ej. maria@correo.com"
                          className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <button
                          type="submit"
                          className="rounded-lg bg-emerald-800 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-900"
                        >
                          Confirmar Inscripción
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}