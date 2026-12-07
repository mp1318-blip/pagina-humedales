"use client";

import { useState } from "react";
import { useAppData } from "@/context/AppDataContext";

export default function DenunciasPage() {
  const { agregarDenuncia } = useAppData();

  const [nombre, setNombre] = useState("");
  const [ci, setCi] = useState("");
  const [telefono, setTelefono] = useState("");
  const [lugar, setLugar] = useState("");
  const [causa, setCausa] = useState("Contaminación de humedal");
  const [descripcion, setDescripcion] = useState("");
  const [error, setError] = useState("");
  const [codigoEnviado, setCodigoEnviado] = useState<string | null>(null);

  const validarFormulario = () => {
    // Validar nombre (solo letras y espacios, mínimo 5 caracteres)
    const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{5,60}$/;
    if (!regexNombre.test(nombre.trim())) {
      return "Ingresa un nombre y apellido válido (solo letras, mínimo 5 caracteres).";
    }

    // Validar CI (5 a 12 caracteres, números y opcional extensión ej. 7543210 o 7543210-CH)
    const regexCi = /^[0-9]{5,10}(-[a-zA-Z0-9]{1,3})?$/;
    if (!regexCi.test(ci.trim())) {
      return "El Carnet de Identidad (CI) debe tener entre 5 y 10 dígitos (ej. 7543210 o 7543210-CH).";
    }

    // Validar teléfono (solo números, entre 7 y 12 dígitos)
    const regexTel = /^[0-9]{7,12}$/;
    if (!regexTel.test(telefono.trim())) {
      return "Ingresa un número de teléfono válido (solo dígitos, entre 7 y 12 números).";
    }

    // Validar lugar
    if (lugar.trim().length < 4) {
      return "Especifica el nombre del humedal o lugar afectado (mínimo 4 caracteres).";
    }

    // Validar descripción
    if (descripcion.trim().length < 15) {
      return "La descripción es muy corta. Detalla los hechos en al menos 15 caracteres.";
    }

    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const mensajeError = validarFormulario();
    if (mensajeError) {
      setError(mensajeError);
      return;
    }

    const codigo = agregarDenuncia({
      nombre: nombre.trim(),
      ci: ci.trim().toUpperCase(),
      telefono: telefono.trim(),
      lugar: lugar.trim(),
      causa,
      descripcion: descripcion.trim(),
    });

    setCodigoEnviado(codigo);
    setNombre("");
    setCi("");
    setTelefono("");
    setLugar("");
    setDescripcion("");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
        <span className="inline-block rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold uppercase text-amber-900">
          Canal Confidencial
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
          Denuncia Ambiental y Territorial
        </h1>
        <p className="mt-2 text-sm text-slate-700">
          Tus datos personales (nombre, carnet de identidad y teléfono) son{" "}
          <strong>estrictamente confidenciales</strong>: nunca se publican en el
          sitio web y solo son visibles para el equipo legal del colectivo.
        </p>
      </div>

      {codigoEnviado ? (
        <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
          <h2 className="text-2xl font-bold text-emerald-900">
            Denuncia Registrada con Éxito
          </h2>
          <p className="mt-2 text-sm text-emerald-800">
            Tu reporte ha sido recibido de forma anónima para el público. Guarda tu
            código de referencia:
          </p>
          <div className="my-4 inline-block rounded-xl bg-white px-6 py-3 text-xl font-extrabold tracking-widest text-emerald-900 shadow-xs">
            {codigoEnviado}
          </div>
          <div>
            <button
              onClick={() => setCodigoEnviado(null)}
              className="mt-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Enviar otro reporte
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <h2 className="border-b border-slate-100 pb-3 text-lg font-bold text-slate-900">
            1. Datos del Denunciante (Uso interno protegido)
          </h2>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-700">
              ⚠️ {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-700">
                Nombre y Apellido *
              </label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Juan Pérez Mamani"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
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
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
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
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <h2 className="border-b border-slate-100 pt-4 pb-3 text-lg font-bold text-slate-900">
            2. Detalles del Problema Reportado
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700">
                Tipo de Causa *
              </label>
              <select
                value={causa}
                onChange={(e) => setCausa(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
              >
                <option>Contaminación de humedal</option>
                <option>Relleno o avasallamiento ilegal</option>
                <option>Quema o tala de vegetación</option>
                <option>Desvío o extracción ilegal de agua</option>
                <option>Otro problema ambiental / social</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700">
                Humedal o Lugar Afectado *
              </label>
              <input
                type="text"
                value={lugar}
                onChange={(e) => setLugar(e.target.value)}
                placeholder="Nombre del humedal o comunidad"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700">
              Descripción detallada de los hechos *
            </label>
            <textarea
              rows={4}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Explica qué está ocurriendo (mínimo 15 caracteres)..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#4d7c0f] py-3 text-sm font-bold uppercase tracking-wider text-white shadow transition hover:bg-[#3f6212]"
          >
            Enviar Denuncia de Forma Segura
          </button>
        </form>
      )}
    </div>
  );
}