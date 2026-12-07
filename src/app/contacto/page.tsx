import { INFO_COLECTIVO } from "@/data/colectivoData";

export default function ContactoPage() {
  const { telefono, whatsapp, correo, ubicacion } = INFO_COLECTIVO.contacto;

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-emerald-950 sm:text-4xl">
        Contacto
      </h1>
      <p className="mt-2 text-slate-600">
        Comunícate directamente con el colectivo para consultas, prensa o coordinación.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold uppercase text-emerald-700">Teléfono / WhatsApp</h2>
          <p className="mt-2 text-2xl font-bold text-slate-900">{telefono}</p>
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
          >
            Escribir por WhatsApp
          </a>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold uppercase text-emerald-700">Correo Electrónico</h2>
          <p className="mt-2 break-all text-xl font-bold text-slate-900">{correo}</p>
          <a
            href={`mailto:${correo}`}
            className="mt-4 inline-block rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Enviar Correo
          </a>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-sm text-slate-600">
          <strong>Ubicación base:</strong> {ubicacion}
        </p>
      </div>
    </div>
  );
}