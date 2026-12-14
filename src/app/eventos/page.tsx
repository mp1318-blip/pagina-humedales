"use client";

import { useState } from "react";
import { useAppData } from "@/context/AppDataContext";

export default function EventosPage() {
  const {
    eventos,
    registrarParticipanteEvento,
    actualizarEstadoNotificacionParticipante,
  } = useAppData();

  const [eventoSeleccionado, setEventoSeleccionado] = useState<string>("");
  const [nombreApellido, setNombreApellido] = useState("");
  const [ci, setCi] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [error, setError] = useState("");
  const [registroConfirmado, setRegistroConfirmado] = useState<{
    eventoId: string;
    participanteId: string;
    eventoTitulo: string;
    fechaInicio: string;
    ciudad: string;
    nombre: string;
    correo: string;
    visto: boolean;
  } | null>(null);

  const handleInscribirse = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const ev = eventos.find((item) => item.id === eventoSeleccionado);
    if (!ev) {
      setError("Selecciona un evento de la lista.");
      return;
    }
    if (nombreApellido.trim().length < 4) {
      setError("Ingresa tu nombre y apellido completos.");
      return;
    }
    if (ci.trim().length < 5) {
      setError("Ingresa un número de CI válido.");
      return;
    }
    if (telefono.trim().length < 7) {
      setError("Ingresa un número de teléfono o WhatsApp válido.");
      return;
    }
    if (!correo.includes("@") || !correo.includes(".")) {
      setError("Ingresa un correo electrónico válido para recibir la notificación.");
      return;
    }

    const nuevo = registrarParticipanteEvento(ev.id, {
      nombreApellido: nombreApellido.trim(),
      ci: ci.trim(),
      telefono: telefono.trim(),
      correo: correo.trim(),
    });

    setRegistroConfirmado({
      eventoId: ev.id,
      participanteId: nuevo.id,
      eventoTitulo: ev.titulo,
      fechaInicio: ev.fechaInicio,
      ciudad: ev.ciudad,
      nombre: nombreApellido.trim(),
      correo: correo.trim(),
      visto: false,
    });

    setNombreApellido("");
    setCi("");
    setTelefono("");
    setCorreo("");
  };

  const handleMarcarVisto = () => {
    if (!registroConfirmado) return;
    actualizarEstadoNotificacionParticipante(
      registroConfirmado.eventoId,
      registroConfirmado.participanteId,
      "Visto"
    );
    setRegistroConfirmado({ ...registroConfirmado, visto: true });
  };

  return (
    <div className="mx-auto w-full max-w-6xl overflow-x-hidden px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <span className="rounded-full bg-lime-100 px-3 py-1 text-xs font-bold uppercase text-[#3f6212]">
          Agenda del Colectivo
        </span>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Eventos y Reuniones
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Conoce nuestras próximas actividades y regístrate para recibir tu notificación de confirmación en tu correo.
        </p>
      </div>

      {/* Lista de eventos */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {eventos.map((ev) => (
          <div
            key={ev.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
          >
            <div>
              <span className="text-xs font-bold text-emerald-700">
                {ev.ciudad} • {ev.fechaInicio} al {ev.fechaFin}
              </span>
              <h2 className="mt-1 text-lg font-bold text-slate-900">{ev.titulo}</h2>
              <p className="mt-2 text-sm text-slate-600">{ev.objetivo}</p>
              <p className="mt-3 text-xs font-semibold text-slate-500">
                Representante: {ev.representanteColectivo}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setEventoSeleccionado(ev.id);
                setRegistroConfirmado(null);
                document
                  .getElementById("formulario-inscripcion")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-5 w-full rounded-lg bg-[#4d7c0f] py-2.5 text-xs font-bold text-white hover:bg-[#3f6212]"
            >
              Inscribirme a este evento
            </button>
          </div>
        ))}
      </div>

      {/* Formulario de inscripción + Notificación */}
      <div
        id="formulario-inscripcion"
        className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-8"
      >
        <h2 className="text-xl font-extrabold text-slate-900">
          Registro de Participación
        </h2>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm">
          Al completar tu registro se generará tu notificación por correo electrónico.
        </p>

        {registroConfirmado && (
          <div className="mt-5 rounded-xl border border-emerald-300 bg-emerald-50 p-5">
            <p className="text-sm font-bold text-emerald-950">
              Inscripción registrada y notificación enviada a {registroConfirmado.correo}
            </p>
            <p className="mt-1 text-xs text-emerald-800">
              Evento: <strong>{registroConfirmado.eventoTitulo}</strong> ({registroConfirmado.ciudad} - {registroConfirmado.fechaInicio})
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={`mailto:${registroConfirmado.correo}?subject=${encodeURIComponent(
                  `Confirmación de registro: ${registroConfirmado.eventoTitulo}`
                )}&body=${encodeURIComponent(
                  `Hola ${registroConfirmado.nombre},\n\nTu inscripción al evento "${registroConfirmado.eventoTitulo}" en ${registroConfirmado.ciudad} (fecha: ${registroConfirmado.fechaInicio}) ha sido confirmada.\n\nColectivo de Derechos Humanos Empodérate.`
                )}`}
                className="rounded-lg bg-emerald-800 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-900"
              >
                Abrir respaldo en mi Correo
              </a>

              <button
                type="button"
                disabled={registroConfirmado.visto}
                onClick={handleMarcarVisto}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                  registroConfirmado.visto
                    ? "bg-slate-200 text-slate-600"
                    : "border border-emerald-700 bg-white text-emerald-800 hover:bg-emerald-100"
                }`}
              >
                {registroConfirmado.visto
                  ? "Notificación marcada como Vista"
                  : "Confirmar lectura de notificación"}
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleInscribirse} noValidate className="mt-6 space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700">
              Selecciona el Evento *
            </label>
            <select
              value={eventoSeleccionado}
              onChange={(e) => setEventoSeleccionado(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
            >
              <option value="">-- Elige un evento --</option>
              {eventos.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.titulo} ({ev.ciudad} - {ev.fechaInicio})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700">
                Nombre y Apellido *
              </label>
              <input
                type="text"
                value={nombreApellido}
                onChange={(e) => setNombreApellido(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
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
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700">
                Teléfono / WhatsApp *
              </label>
              <input
                type="tel"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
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
                placeholder="ejemplo@correo.com"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#4d7c0f] px-8 py-3 text-sm font-bold text-white hover:bg-[#3f6212] sm:w-auto"
          >
            Confirmar Inscripción
          </button>
        </form>
      </div>
    </div>
  );
}