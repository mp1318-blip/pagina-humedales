"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useAppData,
  Denuncia,
  Noticia,
  Humedal,
  Evento,
  ParticipanteEvento,
} from "@/context/AppDataContext";
import { INTEGRANTES } from "@/data/colectivoData";

export default function AdminDashboardPage() {
  const [autorizado, setAutorizado] = useState(false);
  const [tab, setTab] = useState<
    "denuncias" | "noticias" | "humedales" | "eventos" | "opiniones"
  >("denuncias");
  const router = useRouter();

  const {
    denuncias,
    cambiarEstadoDenuncia,
    eliminarDenuncia,
    noticias,
    agregarNoticia,
    actualizarNoticia,
    eliminarNoticia,
    humedales,
    agregarHumedal,
    actualizarHumedal,
    eliminarHumedal,
    eventos,
    agregarEvento,
    actualizarEvento,
    cambiarRepresentanteEvento,
    eliminarEvento,
    actualizarEstadoNotificacionParticipante,
    opiniones,
    eliminarOpinion,
  } = useAppData();

  // Estados Noticias
  const [editandoNoticia, setEditandoNoticia] = useState<Noticia | null>(null);
  const [notTitulo, setNotTitulo] = useState("");
  const [notCategoria, setNotCategoria] = useState("Comunicado");
  const [notImagen, setNotImagen] = useState("/imagenes/evento.jpg");
  const [notResumen, setNotResumen] = useState("");
  const [notContenido, setNotContenido] = useState("");
  const [errorNoticia, setErrorNoticia] = useState("");

  // Estados Humedales
  const [editandoHumedal, setEditandoHumedal] = useState<Humedal | null>(null);
  const [humNombre, setHumNombre] = useState("");
  const [humUbicacion, setHumUbicacion] = useState("");
  const [humLat, setHumLat] = useState("");
  const [humLng, setHumLng] = useState("");
  const [humImagen, setHumImagen] = useState("");
  const [humDesc, setHumDesc] = useState("");
  const [humProteger, setHumProteger] = useState("");
  const [errorHumedal, setErrorHumedal] = useState("");

  // Estados Eventos
  const opcionesRepresentantes = INTEGRANTES.map((i) => `${i.nombre} (${i.rol})`);
  const [editandoEvento, setEditandoEvento] = useState<Evento | null>(null);
  const [evtTitulo, setEvtTitulo] = useState("");
  const [evtInicio, setEvtInicio] = useState("");
  const [evtFin, setEvtFin] = useState("");
  const [evtCiudad, setEvtCiudad] = useState("");
  const [evtObjetivo, setEvtObjetivo] = useState("");
  const [evtRepresentante, setEvtRepresentante] = useState(
    opcionesRepresentantes[0] || "Integrante del colectivo"
  );
  const [errorEvento, setErrorEvento] = useState("");

  useEffect(() => {
    const auth = sessionStorage.getItem("admin_auth");
    if (auth !== "true") {
      router.replace("/");
    } else {
      setAutorizado(true);
    }
  }, [router]);

  const cerrarSesion = () => {
    sessionStorage.removeItem("admin_auth");
    router.push("/");
  };

  const handleSeleccionarImagen = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Por favor selecciona un archivo de imagen válido.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setter(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // --- Guardar / Editar Noticia ---
  const handleGuardarNoticia = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorNoticia("");

    if (notTitulo.trim().length < 5) {
      setErrorNoticia("El título debe tener al menos 5 caracteres.");
      return;
    }
    if (notResumen.trim().length < 10) {
      setErrorNoticia("El resumen debe tener al menos 10 caracteres.");
      return;
    }
    if (notContenido.trim().length < 20) {
      setErrorNoticia("El contenido debe tener al menos 20 caracteres.");
      return;
    }

    if (editandoNoticia) {
      actualizarNoticia({
        ...editandoNoticia,
        titulo: notTitulo.trim(),
        categoria: notCategoria.trim() || "General",
        imagen: notImagen || "/imagenes/evento.jpg",
        resumen: notResumen.trim(),
        contenido: notContenido.trim(),
      });
      setEditandoNoticia(null);
    } else {
      agregarNoticia({
        titulo: notTitulo.trim(),
        categoria: notCategoria.trim() || "General",
        imagen: notImagen || "/imagenes/evento.jpg",
        resumen: notResumen.trim(),
        contenido: notContenido.trim(),
      });
    }
    setNotTitulo("");
    setNotResumen("");
    setNotContenido("");
    setNotImagen("/imagenes/evento.jpg");
  };

  const cargarNoticiaParaEditar = (n: Noticia) => {
    setEditandoNoticia(n);
    setNotTitulo(n.titulo);
    setNotCategoria(n.categoria);
    setNotImagen(n.imagen);
    setNotResumen(n.resumen);
    setNotContenido(n.contenido);
    setErrorNoticia("");
  };

  // --- Guardar / Editar Humedal ---
  const handleGuardarHumedal = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorHumedal("");

    if (humNombre.trim().length < 4) {
      setErrorHumedal("Ingresa un nombre válido para el humedal.");
      return;
    }
    if (humUbicacion.trim().length < 3) {
      setErrorHumedal("Ingresa el municipio o ubicación.");
      return;
    }

    const regexCoord = /^-?\d+(\.\d+)?$/;
    const latNum = parseFloat(humLat.trim());
    const lngNum = parseFloat(humLng.trim());

    if (!regexCoord.test(humLat.trim()) || isNaN(latNum) || latNum < -90 || latNum > 90) {
      setErrorHumedal("Latitud inválida. Debe ser un número entre -90 y 90 (ej. -19.0333).");
      return;
    }
    if (!regexCoord.test(humLng.trim()) || isNaN(lngNum) || lngNum < -180 || lngNum > 180) {
      setErrorHumedal("Longitud inválida. Debe ser un número entre -180 y 180 (ej. -65.2627).");
      return;
    }
    if (!humImagen) {
      setErrorHumedal("Selecciona una fotografía del humedal.");
      return;
    }
    if (humDesc.trim().length < 15 || humProteger.trim().length < 15) {
      setErrorHumedal("La descripción y el motivo de protección deben tener al menos 15 caracteres.");
      return;
    }

    if (editandoHumedal) {
      actualizarHumedal({
        ...editandoHumedal,
        nombre: humNombre.trim(),
        ubicacion: humUbicacion.trim(),
        latitud: latNum.toString(),
        longitud: lngNum.toString(),
        imagen: humImagen,
        descripcion: humDesc.trim(),
        porqueProteger: humProteger.trim(),
      });
      setEditandoHumedal(null);
    } else {
      agregarHumedal({
        nombre: humNombre.trim(),
        ubicacion: humUbicacion.trim(),
        latitud: latNum.toString(),
        longitud: lngNum.toString(),
        imagen: humImagen,
        descripcion: humDesc.trim(),
        porqueProteger: humProteger.trim(),
      });
    }

    setHumNombre("");
    setHumUbicacion("");
    setHumLat("");
    setHumLng("");
    setHumImagen("");
    setHumDesc("");
    setHumProteger("");
  };

  const cargarHumedalParaEditar = (h: Humedal) => {
    setEditandoHumedal(h);
    setHumNombre(h.nombre);
    setHumUbicacion(h.ubicacion);
    setHumLat(h.latitud);
    setHumLng(h.longitud);
    setHumImagen(h.imagen);
    setHumDesc(h.descripcion);
    setHumProteger(h.porqueProteger);
    setErrorHumedal("");
  };

  // --- Guardar / Editar Evento ---
  const handleGuardarEvento = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorEvento("");

    if (evtTitulo.trim().length < 4) {
      setErrorEvento("Ingresa el nombre o título del evento.");
      return;
    }
    if (!evtInicio || !evtFin) {
      setErrorEvento("Selecciona la fecha de inicio y la fecha de finalización.");
      return;
    }
    if (evtFin < evtInicio) {
      setErrorEvento("La fecha de finalización no puede ser anterior a la fecha de inicio.");
      return;
    }
    if (evtCiudad.trim().length < 3) {
      setErrorEvento("Ingresa la ciudad o lugar donde se realizará el evento.");
      return;
    }
    if (evtObjetivo.trim().length < 10) {
      setErrorEvento("Describe el objetivo del evento (mínimo 10 caracteres).");
      return;
    }

    if (editandoEvento) {
      actualizarEvento({
        id: editandoEvento.id,
        titulo: evtTitulo.trim(),
        fechaInicio: evtInicio,
        fechaFin: evtFin,
        ciudad: evtCiudad.trim(),
        objetivo: evtObjetivo.trim(),
        representanteColectivo: evtRepresentante,
      });
      setEditandoEvento(null);
    } else {
      agregarEvento({
        titulo: evtTitulo.trim(),
        fechaInicio: evtInicio,
        fechaFin: evtFin,
        ciudad: evtCiudad.trim(),
        objetivo: evtObjetivo.trim(),
        representanteColectivo: evtRepresentante,
      });
    }

    setEvtTitulo("");
    setEvtInicio("");
    setEvtFin("");
    setEvtCiudad("");
    setEvtObjetivo("");
  };

  const cargarEventoParaEditar = (ev: Evento) => {
    setEditandoEvento(ev);
    setEvtTitulo(ev.titulo);
    setEvtInicio(ev.fechaInicio);
    setEvtFin(ev.fechaFin);
    setEvtCiudad(ev.ciudad);
    setEvtObjetivo(ev.objetivo);
    setEvtRepresentante(ev.representanteColectivo);
    setErrorEvento("");
  };

  if (!autorizado) return null;

  return (
    <div className="mx-auto w-full max-w-7xl overflow-x-hidden px-4 py-8 sm:px-6 sm:py-10">
      {/* Cabecera */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
        <div>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            Modo Administrador
          </span>
          <h1 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">
            Panel de Control del Colectivo
          </h1>
        </div>

        <button
          onClick={cerrarSesion}
          className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100 sm:w-auto sm:py-2"
        >
          Cerrar Sesión
        </button>
      </div>

      {/* Pestañas */}
      <div className="mt-6 grid grid-cols-2 gap-2 border-b border-slate-200 pb-4 sm:flex sm:flex-wrap">
        <button
          onClick={() => setTab("denuncias")}
          className={`rounded-lg px-3 py-2 text-xs font-bold transition sm:px-4 sm:text-sm ${
            tab === "denuncias"
              ? "bg-emerald-800 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          Denuncias ({denuncias.length})
        </button>
        <button
          onClick={() => setTab("noticias")}
          className={`rounded-lg px-3 py-2 text-xs font-bold transition sm:px-4 sm:text-sm ${
            tab === "noticias"
              ? "bg-emerald-800 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          Noticias ({noticias.length})
        </button>
        <button
          onClick={() => setTab("humedales")}
          className={`rounded-lg px-3 py-2 text-xs font-bold transition sm:px-4 sm:text-sm ${
            tab === "humedales"
              ? "bg-emerald-800 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          Humedales ({humedales.length})
        </button>
        <button
          onClick={() => setTab("eventos")}
          className={`rounded-lg px-3 py-2 text-xs font-bold transition sm:px-4 sm:text-sm ${
            tab === "eventos"
              ? "bg-emerald-800 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          Eventos ({eventos.length})
        </button>
        <button
          onClick={() => setTab("opiniones")}
          className={`col-span-2 rounded-lg px-3 py-2 text-xs font-bold transition sm:col-span-1 sm:px-4 sm:text-sm ${
            tab === "opiniones"
              ? "bg-emerald-800 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          Calificaciones ({opiniones.length})
        </button>
      </div>

      {/* TAB 1: DENUNCIAS */}
      {tab === "denuncias" && (
        <section className="mt-6 space-y-4 sm:mt-8">
          {denuncias.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              No hay denuncias recibidas todavía.
            </p>
          ) : (
            denuncias.map((d) => (
              <div
                key={d.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-slate-900 px-2.5 py-0.5 text-xs font-bold text-white">
                        {d.codigo}
                      </span>
                      <span className="text-xs text-slate-500">{d.fecha}</span>
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                        {d.causa}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-slate-900 sm:text-lg">
                      Lugar: {d.lugar}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={d.estado}
                      onChange={(e) =>
                        cambiarEstadoDenuncia(d.id, e.target.value as Denuncia["estado"])
                      }
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold sm:flex-initial"
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="En revisión">En revisión</option>
                      <option value="Atendida">Atendida</option>
                    </select>
                    <button
                      onClick={() => eliminarDenuncia(d.id)}
                      className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 rounded-xl bg-slate-50 p-3.5 text-xs sm:grid-cols-3 sm:p-4">
                  <div>
                    <span className="block font-bold uppercase text-slate-400">Denunciante</span>
                    <span className="text-sm font-semibold">{d.nombre}</span>
                  </div>
                  <div>
                    <span className="block font-bold uppercase text-slate-400">Carnet (CI)</span>
                    <span className="text-sm font-semibold">{d.ci}</span>
                  </div>
                  <div>
                    <span className="block font-bold uppercase text-slate-400">Teléfono</span>
                    <span className="text-sm font-semibold text-emerald-700">{d.telefono}</span>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-700">{d.descripcion}</p>
              </div>
            ))
          )}
        </section>
      )}

      {/* TAB 2: NOTICIAS */}
      {tab === "noticias" && (
        <section className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-12 lg:gap-8">
          <form
            onSubmit={handleGuardarNoticia}
            noValidate
            className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6 lg:col-span-5"
          >
            <h2 className="text-lg font-bold text-slate-900">
              {editandoNoticia ? "Editar Noticia" : "Publicar Nueva Noticia"}
            </h2>

            {errorNoticia && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                {errorNoticia}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Título *</label>
              <input
                type="text"
                value={notTitulo}
                onChange={(e) => setNotTitulo(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Categoría</label>
              <input
                type="text"
                value={notCategoria}
                onChange={(e) => setNotCategoria(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">
                Fotografía de la Noticia
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleSeleccionarImagen(e, setNotImagen)}
                className="mt-1 block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-700 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-emerald-800"
              />
              {notImagen && (
                <img
                  src={notImagen}
                  alt="Vista previa"
                  className="mt-2 h-28 w-full rounded-lg border border-slate-200 object-cover"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Resumen corto *</label>
              <textarea
                rows={2}
                value={notResumen}
                onChange={(e) => setNotResumen(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Contenido completo *</label>
              <textarea
                rows={4}
                value={notContenido}
                onChange={(e) => setNotContenido(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-[#4d7c0f] py-2.5 text-sm font-bold text-white hover:bg-[#3f6212]"
              >
                {editandoNoticia ? "Guardar Cambios" : "Publicar Noticia"}
              </button>
              {editandoNoticia && (
                <button
                  type="button"
                  onClick={() => {
                    setEditandoNoticia(null);
                    setNotTitulo("");
                    setNotResumen("");
                    setNotContenido("");
                    setErrorNoticia("");
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-lg font-bold text-slate-900">Noticias Publicadas</h2>
            {noticias.map((n) => (
              <div
                key={n.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-start"
              >
                <div className="flex gap-3">
                  <img
                    src={n.imagen || "/imagenes/evento.jpg"}
                    alt={n.titulo}
                    className="h-16 w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-emerald-700">
                      {n.fecha} • {n.categoria}
                    </span>
                    <h3 className="font-bold text-slate-900">{n.titulo}</h3>
                    <p className="mt-1 text-xs text-slate-600">{n.resumen}</p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => cargarNoticiaParaEditar(n)}
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 sm:flex-initial sm:py-1"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => eliminarNoticia(n.id)}
                    className="flex-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 sm:flex-initial sm:py-1"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: HUMEDALES (Con Editar) */}
      {tab === "humedales" && (
        <section className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-12 lg:gap-8">
          <form
            onSubmit={handleGuardarHumedal}
            noValidate
            className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6 lg:col-span-5"
          >
            <h2 className="text-lg font-bold text-slate-900">
              {editandoHumedal ? "Editar Humedal" : "Registrar Nuevo Humedal"}
            </h2>

            {errorHumedal && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                {errorHumedal}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Nombre del Humedal *</label>
              <input
                type="text"
                value={humNombre}
                onChange={(e) => setHumNombre(e.target.value)}
                placeholder="Ej. Laguna Alalay"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Municipio / Ubicación *</label>
              <input
                type="text"
                value={humUbicacion}
                onChange={(e) => setHumUbicacion(e.target.value)}
                placeholder="Ej. Sucre"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600">Latitud (-90 a 90) *</label>
                <input
                  type="text"
                  placeholder="-19.0333"
                  value={humLat}
                  onChange={(e) => setHumLat(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600">Longitud (-180 a 180) *</label>
                <input
                  type="text"
                  placeholder="-65.2627"
                  value={humLng}
                  onChange={(e) => setHumLng(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">
                Fotografía del Humedal *
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleSeleccionarImagen(e, setHumImagen)}
                className="mt-1 block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-700 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-emerald-800"
              />
              {humImagen && (
                <img
                  src={humImagen}
                  alt="Vista previa humedal"
                  className="mt-2 h-28 w-full rounded-lg border border-slate-200 object-cover"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Descripción del Humedal *</label>
              <textarea
                rows={3}
                value={humDesc}
                onChange={(e) => setHumDesc(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">¿Por qué debe ser protegido? *</label>
              <textarea
                rows={3}
                value={humProteger}
                onChange={(e) => setHumProteger(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-[#4d7c0f] py-2.5 text-sm font-bold text-white hover:bg-[#3f6212]"
              >
                {editandoHumedal ? "Guardar Cambios" : "Agregar Humedal"}
              </button>
              {editandoHumedal && (
                <button
                  type="button"
                  onClick={() => {
                    setEditandoHumedal(null);
                    setHumNombre("");
                    setHumUbicacion("");
                    setHumLat("");
                    setHumLng("");
                    setHumImagen("");
                    setHumDesc("");
                    setHumProteger("");
                    setErrorHumedal("");
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-lg font-bold text-slate-900">Humedales Registrados</h2>
            {humedales.map((h) => (
              <div
                key={h.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-start"
              >
                <div className="flex gap-3">
                  <img
                    src={h.imagen || "/imagenes/1.jpg"}
                    alt={h.nombre}
                    className="h-16 w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-emerald-700">
                      {h.ubicacion} • {h.latitud}, {h.longitud}
                    </span>
                    <h3 className="font-bold text-slate-900">{h.nombre}</h3>
                    <p className="mt-1 text-xs text-slate-600">{h.porqueProteger}</p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => cargarHumedalParaEditar(h)}
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 sm:flex-initial sm:py-1"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => eliminarHumedal(h.id)}
                    className="flex-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 sm:flex-initial sm:py-1"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 4: EVENTOS (Con Editar y estado de notificación por correo) */}
      {tab === "eventos" && (
        <section className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-12 lg:gap-8">
          <form
            onSubmit={handleGuardarEvento}
            noValidate
            className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6 lg:col-span-5"
          >
            <h2 className="text-lg font-bold text-slate-900">
              {editandoEvento ? "Editar Evento" : "Crear Nuevo Evento"}
            </h2>

            {errorEvento && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                {errorEvento}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Título del Evento *</label>
              <input
                type="text"
                value={evtTitulo}
                onChange={(e) => setEvtTitulo(e.target.value)}
                placeholder="Ej. Taller de Defensa del Agua"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600">Fecha Inicio *</label>
                <input
                  type="date"
                  value={evtInicio}
                  onChange={(e) => setEvtInicio(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600">Fecha Fin *</label>
                <input
                  type="date"
                  value={evtFin}
                  onChange={(e) => setEvtFin(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Ciudad / Lugar *</label>
              <input
                type="text"
                value={evtCiudad}
                onChange={(e) => setEvtCiudad(e.target.value)}
                placeholder="Ej. Sucre"
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">
                Representante del Colectivo que participará *
              </label>
              <select
                value={evtRepresentante}
                onChange={(e) => setEvtRepresentante(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {opcionesRepresentantes.map((rep) => (
                  <option key={rep} value={rep}>
                    {rep}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">
                Objetivo / ¿Para qué será el evento? *
              </label>
              <textarea
                rows={3}
                value={evtObjetivo}
                onChange={(e) => setEvtObjetivo(e.target.value)}
                placeholder="Describe el propósito de la reunión o actividad..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-[#4d7c0f] py-2.5 text-sm font-bold text-white hover:bg-[#3f6212]"
              >
                {editandoEvento ? "Guardar Cambios" : "Guardar Evento"}
              </button>
              {editandoEvento && (
                <button
                  type="button"
                  onClick={() => {
                    setEditandoEvento(null);
                    setEvtTitulo("");
                    setEvtInicio("");
                    setEvtFin("");
                    setEvtCiudad("");
                    setEvtObjetivo("");
                    setErrorEvento("");
                  }}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <div className="space-y-6 lg:col-span-7">
            <h2 className="text-lg font-bold text-slate-900">
              Eventos, Representantes y Participantes Inscritos
            </h2>

            {eventos.map((ev) => (
              <div
                key={ev.id}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
              >
                <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-3 sm:flex-row sm:items-start">
                  <div>
                    <span className="text-xs font-bold text-emerald-700">
                      {ev.ciudad} • {ev.fechaInicio} al {ev.fechaFin}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                      {ev.titulo}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">{ev.objetivo}</p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() => cargarEventoParaEditar(ev)}
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 sm:flex-initial sm:py-1"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => eliminarEvento(ev.id)}
                      className="flex-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 sm:flex-initial sm:py-1"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500">
                    Persona del colectivo asignada a esta reunión:
                  </label>
                  <select
                    value={ev.representanteColectivo}
                    onChange={(e) => cambiarRepresentanteEvento(ev.id, e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold sm:py-1.5"
                  >
                    {opcionesRepresentantes.map((rep) => (
                      <option key={rep} value={rep}>
                        {rep}
                      </option>
                    ))}
                    {!opcionesRepresentantes.includes(ev.representanteColectivo) && (
                      <option value={ev.representanteColectivo}>
                        {ev.representanteColectivo}
                      </option>
                    )}
                  </select>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-700">
                    Participantes Registrados ({ev.participantes.length})
                  </h4>

                  {ev.participantes.length === 0 ? (
                    <p className="mt-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
                      Aún no hay personas inscritas en este evento.
                    </p>
                  ) : (
                    <div className="mt-2 overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full min-w-[600px] text-left text-xs">
                        <thead className="bg-slate-50 text-slate-600">
                          <tr>
                            <th className="px-3 py-2">Nombre y Apellido</th>
                            <th className="px-3 py-2">CI</th>
                            <th className="px-3 py-2">Teléfono</th>
                            <th className="px-3 py-2">Correo</th>
                            <th className="px-3 py-2">Notificación Correo</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {ev.participantes.map((p) => {
                            const estado = p.estadoNotificacion || "Enviado";
                            return (
                              <tr key={p.id}>
                                <td className="px-3 py-2 font-medium text-slate-900">
                                  {p.nombreApellido}
                                </td>
                                <td className="px-3 py-2">{p.ci}</td>
                                <td className="px-3 py-2 font-medium text-emerald-700">
                                  {p.telefono}
                                </td>
                                <td className="px-3 py-2">{p.correo}</td>
                                <td className="px-3 py-2">
                                  <div className="flex flex-col gap-1">
                                    <select
                                      value={estado}
                                      onChange={(e) =>
                                        actualizarEstadoNotificacionParticipante(
                                          ev.id,
                                          p.id,
                                          e.target.value as ParticipanteEvento["estadoNotificacion"]
                                        )
                                      }
                                      className={`rounded-md border px-2 py-1 text-xs font-bold ${
                                        estado === "Visto"
                                          ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                                          : estado === "Entregado"
                                          ? "border-sky-300 bg-sky-50 text-sky-800"
                                          : "border-amber-300 bg-amber-50 text-amber-800"
                                      }`}
                                    >
                                      <option value="Enviado">Enviado al correo</option>
                                      <option value="Entregado">Le llegó (Entregado)</option>
                                      <option value="Visto">Lo vio (Visto)</option>
                                    </select>
                                    {p.fechaVisto && estado === "Visto" && (
                                      <span className="text-[11px] text-slate-500">
                                        Visto: {p.fechaVisto}
                                      </span>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 5: CALIFICACIONES (1 AL 10) */}
      {tab === "opiniones" && (
        <section className="mt-6 space-y-4 sm:mt-8">
          {opiniones.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              Aún no hay calificaciones ni comentarios enviados.
            </p>
          ) : (
            opiniones.map((op) => (
              <div
                key={op.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-start sm:p-5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                        op.calificacion >= 8
                          ? "bg-emerald-100 text-emerald-800"
                          : op.calificacion >= 5
                          ? "bg-amber-100 text-amber-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      Puntuación: {op.calificacion} / 10
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      {op.nombre} {op.apellido}
                    </span>
                    <span className="text-xs text-slate-500">• {op.fecha}</span>
                  </div>
                  <p className="text-sm text-slate-800">{op.comentario}</p>
                </div>

                <button
                  onClick={() => eliminarOpinion(op.id)}
                  className="w-full rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 sm:w-auto sm:py-1"
                >
                  Eliminar
                </button>
              </div>
            ))
          )}
        </section>
      )}
    </div>
  );
}