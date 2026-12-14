"use client";

import { useState } from "react";

// Reemplaza este número con el WhatsApp real del colectivo (591 + número de 8 dígitos sin espacios ni +)
const WHATSAPP_NUMERO = "591 68626708";
const CORREO_COLECTIVO = "Empoderatecolectivo@gmail.com";

export default function ContactoPage() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (nombre.trim().length < 3) {
      setError("Ingresa tu nombre completo.");
      return;
    }
    if (!correo.includes("@") || !correo.includes(".")) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }
    if (mensaje.trim().length < 10) {
      setError("Escribe un mensaje de al menos 10 caracteres.");
      return;
    }

    setEnviado(true);
  };

  const urlWhatsapp = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(
    "Hola, me comunico desde la página web del Colectivo Empodérate para solicitar información."
  )}`;

  const urlMailto = `mailto:${CORREO_COLECTIVO}?subject=${encodeURIComponent(
    `Consulta web de ${nombre || "Visitante"}`
  )}&body=${encodeURIComponent(
    `Nombre: ${nombre}\nCorreo: ${correo}\n\nMensaje:\n${mensaje}`
  )}`;

  return (
    <div className="mx-auto w-full max-w-5xl overflow-x-hidden px-4 py-10 sm:px-6 sm:py-14">
      <div className="text-center">
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase text-emerald-800">
          Canales Directos
        </span>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Contáctanos
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
          Escríbenos directamente por WhatsApp o envíanos un mensaje desde el formulario.
        </p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-12">
        {/* Tarjeta WhatsApp y Correo directo */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:col-span-5">
          <h2 className="text-lg font-bold text-slate-900">Atención Directa</h2>
          <p className="text-xs leading-relaxed text-slate-600">
            Si deseas comunicarte de forma inmediata con el equipo del colectivo, usa nuestro canal oficial de WhatsApp:
          </p>

          <a
            href={urlWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-slate-950 shadow-xs transition hover:brightness-95"
          >
            Escribir por WhatsApp
          </a>

          <div className="border-t border-slate-200 pt-4 text-xs text-slate-600">
            <p className="font-bold uppercase text-slate-500">Correo institucional</p>
            <a
              href={`mailto:${CORREO_COLECTIVO}`}
              className="mt-1 inline-block font-semibold text-emerald-800 underline"
            >
              {CORREO_COLECTIVO}
            </a>
          </div>
        </div>

        {/* Formulario funcional */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs md:col-span-7">
          <h2 className="text-lg font-bold text-slate-900">Envíanos un Mensaje</h2>

          {enviado ? (
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
              <p className="text-sm font-bold text-emerald-900">
                ¡Mensaje preparado correctamente!
              </p>
              <p className="mt-1 text-xs text-emerald-700">
                Haz clic debajo para enviarlo desde tu aplicación de correo o vuelve a escribir otro mensaje.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <a
                  href={urlMailto}
                  className="rounded-lg bg-emerald-800 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-900"
                >
                  Enviar por Correo Ahora
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setEnviado(false);
                    setNombre("");
                    setCorreo("");
                    setMensaje("");
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700"
                >
                  Nuevo mensaje
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700">
                  Tu Correo Electrónico *
                </label>
                <input
                  type="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700">
                  Mensaje *
                </label>
                <textarea
                  rows={4}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#4d7c0f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#3f6212] sm:w-auto"
              >
                Enviar Mensaje
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}