import Link from "next/link";
import { INFO_COLECTIVO } from "@/data/colectivoData";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-white">{INFO_COLECTIVO.nombre}</h3>
          <p className="mt-2 text-sm text-slate-400">{INFO_COLECTIVO.slogan}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
            Secciones
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/nosotros" className="hover:text-white">Misión y Visión</Link></li>
            <li><Link href="/humedales" className="hover:text-white">Humedales</Link></li>
            <li><Link href="/eventos" className="hover:text-white">Eventos</Link></li>
            <li><Link href="/denuncias" className="text-amber-400 hover:underline">Reportar Denuncia</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
            Contacto Directo
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li>Teléfono: {INFO_COLECTIVO.contacto.telefono}</li>
            <li>Correo: {INFO_COLECTIVO.contacto.correo}</li>
            <li>Ubicación: {INFO_COLECTIVO.contacto.ubicacion}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {INFO_COLECTIVO.nombre}. Todos los derechos reservados.
      </div>
    </footer>
  );
}