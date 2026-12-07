import Link from "next/link";
import ImageCarousel from "@/components/ImageCarousel";

export default function Home() {
  return (
    <div className="bg-white text-slate-800">
      {/* Carrusel principal estilo referencia */}
      <ImageCarousel />

      {/* Accesos rápidos sobre fondo claro */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/humedales"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-md"
          >
            <h2 className="text-lg font-bold text-slate-900">Humedales y Coordenadas</h2>
            <p className="mt-2 text-sm text-slate-600">
              Ubicación geográfica, imágenes y motivos por los que cada humedal debe ser protegido.
            </p>
          </Link>

          <Link
            href="/eventos"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-md"
          >
            <h2 className="text-lg font-bold text-slate-900">Eventos y Reuniones</h2>
            <p className="mt-2 text-sm text-slate-600">
              Fechas de inicio y cierre, ciudades, objetivos y registro para participantes.
            </p>
          </Link>

          <Link
            href="/noticias"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-600 hover:shadow-md"
          >
            <h2 className="text-lg font-bold text-slate-900">Noticias y Comunicados</h2>
            <p className="mt-2 text-sm text-slate-600">
              Novedades, reportes ambientales y actividades recientes del colectivo.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}