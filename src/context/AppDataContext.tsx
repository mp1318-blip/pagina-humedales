"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Denuncia {
  id: string;
  codigo: string;
  nombre: string;
  ci: string;
  telefono: string;
  lugar: string;
  causa: string;
  descripcion: string;
  fecha: string;
  estado: "Pendiente" | "En revisión" | "Atendida";
}

export interface Humedal {
  id: string;
  nombre: string;
  ubicacion: string;
  latitud: string;
  longitud: string;
  imagen: string;
  descripcion: string;
  porqueProteger: string;
}

export interface Noticia {
  id: string;
  titulo: string;
  categoria: string;
  fecha: string;
  imagen: string;
  resumen: string;
  contenido: string;
}

export interface ParticipanteEvento {
  id: string;
  nombreApellido: string;
  ci: string;
  telefono: string;
  correo: string;
  fechaRegistro: string;
}

export interface Evento {
  id: string;
  titulo: string;
  fechaInicio: string;
  fechaFin: string;
  ciudad: string;
  objetivo: string;
  representanteColectivo: string;
  participantes: ParticipanteEvento[];
}

export interface OpinionProyecto {
  id: string;
  calificacion: "Muy bueno" | "Bien" | "Regular" | "Mal";
  comentario: string;
  fecha: string;
}

const HUMEDALES_INICIALES: Humedal[] = [
  {
    id: "hum-1",
    nombre: "Humedal Alto Andino",
    ubicacion: "Zona Altiplánica",
    latitud: "-19.0333",
    longitud: "-65.2627",
    imagen: "/images/carrusel-1.jpg",
    descripcion:
      "Ecosistema acuático de altura que alberga aves migratorias, flamencos andinos y bofedales esenciales para el ciclo hídrico.",
    porqueProteger:
      "Regula el suministro de agua dulce para las comunidades cercanas, captura carbono y sirve como refugio de reproducción para especies vulnerables frente a la expansión urbana y minera.",
  },
];

const NOTICIAS_INICIALES: Noticia[] = [
  {
    id: "not-1",
    titulo: "Iniciamos el monitoreo participativo de humedales 2026",
    categoria: "Monitoreo Ambiental",
    fecha: "06/12/2026",
    imagen: "/images/carrusel-1.jpg",
    resumen:
      "El colectivo junto a voluntarios locales comienza el levantamiento de coordenadas y estado ecológico de nuestros cuerpos de agua.",
    contenido:
      "Con el objetivo de documentar amenazas ambientales y fortalecer la defensa territorial, nuestro equipo inició jornadas de inspección en campo. Invitamos a la ciudadanía a reportar cualquier afectación a través de nuestro canal confidencial de denuncias.",
  },
];

const EVENTOS_INICIALES: Evento[] = [
  {
    id: "evt-1",
    titulo: "Jornada de Limpieza y Monitoreo Comunitario",
    fechaInicio: "2026-12-15",
    fechaFin: "2026-12-16",
    ciudad: "Sucre",
    objetivo:
      "Evaluar el estado del agua, recolectar residuos sólidos y coordinar acciones de protección vecinal con la comunidad local.",
    representanteColectivo: "Coordinación General",
    participantes: [],
  },
];

interface AppDataContextType {
  denuncias: Denuncia[];
  agregarDenuncia: (nueva: Omit<Denuncia, "id" | "codigo" | "fecha" | "estado">) => string;
  cambiarEstadoDenuncia: (id: string, estado: Denuncia["estado"]) => void;
  eliminarDenuncia: (id: string) => void;
  humedales: Humedal[];
  agregarHumedal: (nuevo: Omit<Humedal, "id">) => void;
  eliminarHumedal: (id: string) => void;
  noticias: Noticia[];
  agregarNoticia: (nueva: Omit<Noticia, "id" | "fecha">) => void;
  actualizarNoticia: (noticia: Noticia) => void;
  eliminarNoticia: (id: string) => void;

  eventos: Evento[];
  agregarEvento: (nuevo: Omit<Evento, "id" | "participantes">) => void;
  cambiarRepresentanteEvento: (eventoId: string, representante: string) => void;
  eliminarEvento: (eventoId: string) => void;
  registrarParticipanteEvento: (
    eventoId: string,
    participante: Omit<ParticipanteEvento, "id" | "fechaRegistro">
  ) => void;

  opiniones: OpinionProyecto[];
  agregarOpinion: (nueva: Omit<OpinionProyecto, "id" | "fecha">) => void;
  eliminarOpinion: (id: string) => void;
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [denuncias, setDenuncias] = useState<Denuncia[]>([]);
  const [humedales, setHumedales] = useState<Humedal[]>(HUMEDALES_INICIALES);
  const [noticias, setNoticias] = useState<Noticia[]>(NOTICIAS_INICIALES);
  const [eventos, setEventos] = useState<Evento[]>(EVENTOS_INICIALES);
  const [opiniones, setOpiniones] = useState<OpinionProyecto[]>([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    const den = localStorage.getItem("empoderate_denuncias");
    const hum = localStorage.getItem("empoderate_humedales");
    const not = localStorage.getItem("empoderate_noticias");
    const evt = localStorage.getItem("empoderate_eventos");
    const opi = localStorage.getItem("empoderate_opiniones");

    if (den) setDenuncias(JSON.parse(den));
    if (hum) setHumedales(JSON.parse(hum));
    if (not) setNoticias(JSON.parse(not));
    if (evt) setEventos(JSON.parse(evt));
    if (opi) setOpiniones(JSON.parse(opi));
    setCargado(true);
  }, []);

  useEffect(() => {
    if (!cargado) return;
    localStorage.setItem("empoderate_denuncias", JSON.stringify(denuncias));
    localStorage.setItem("empoderate_humedales", JSON.stringify(humedales));
    localStorage.setItem("empoderate_noticias", JSON.stringify(noticias));
    localStorage.setItem("empoderate_eventos", JSON.stringify(eventos));
    localStorage.setItem("empoderate_opiniones", JSON.stringify(opiniones));
  }, [denuncias, humedales, noticias, eventos, opiniones, cargado]);

  const agregarDenuncia = (
    nueva: Omit<Denuncia, "id" | "codigo" | "fecha" | "estado">
  ) => {
    const codigo = `DEN-${Math.floor(1000 + Math.random() * 9000)}`;
    const registro: Denuncia = {
      ...nueva,
      id: crypto.randomUUID(),
      codigo,
      fecha: new Date().toLocaleDateString("es-BO", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      estado: "Pendiente",
    };
    setDenuncias((prev) => [registro, ...prev]);
    return codigo;
  };

  const cambiarEstadoDenuncia = (id: string, estado: Denuncia["estado"]) => {
    setDenuncias((prev) =>
      prev.map((d) => (d.id === id ? { ...d, estado } : d))
    );
  };

  const eliminarDenuncia = (id: string) => {
    setDenuncias((prev) => prev.filter((d) => d.id !== id));
  };

  const agregarHumedal = (nuevo: Omit<Humedal, "id">) => {
    setHumedales((prev) => [{ ...nuevo, id: crypto.randomUUID() }, ...prev]);
  };

  const eliminarHumedal = (id: string) => {
    setHumedales((prev) => prev.filter((h) => h.id !== id));
  };

  const agregarNoticia = (nueva: Omit<Noticia, "id" | "fecha">) => {
    const registro: Noticia = {
      ...nueva,
      id: crypto.randomUUID(),
      fecha: new Date().toLocaleDateString("es-BO", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    };
    setNoticias((prev) => [registro, ...prev]);
  };

  const actualizarNoticia = (actualizada: Noticia) => {
    setNoticias((prev) =>
      prev.map((n) => (n.id === actualizada.id ? actualizada : n))
    );
  };

  const eliminarNoticia = (id: string) => {
    setNoticias((prev) => prev.filter((n) => n.id !== id));
  };

  const agregarEvento = (nuevo: Omit<Evento, "id" | "participantes">) => {
    const registro: Evento = {
      ...nuevo,
      id: crypto.randomUUID(),
      participantes: [],
    };
    setEventos((prev) => [registro, ...prev]);
  };

  const cambiarRepresentanteEvento = (eventoId: string, representante: string) => {
    setEventos((prev) =>
      prev.map((ev) =>
        ev.id === eventoId ? { ...ev, representanteColectivo: representante } : ev
      )
    );
  };

  const eliminarEvento = (eventoId: string) => {
    setEventos((prev) => prev.filter((ev) => ev.id !== eventoId));
  };

  const registrarParticipanteEvento = (
    eventoId: string,
    participante: Omit<ParticipanteEvento, "id" | "fechaRegistro">
  ) => {
    const nuevoParticipante: ParticipanteEvento = {
      ...participante,
      id: crypto.randomUUID(),
      fechaRegistro: new Date().toLocaleDateString("es-BO", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    };

    setEventos((prev) =>
      prev.map((ev) =>
        ev.id === eventoId
          ? { ...ev, participantes: [...ev.participantes, nuevoParticipante] }
          : ev
      )
    );
  };

  const agregarOpinion = (nueva: Omit<OpinionProyecto, "id" | "fecha">) => {
    const registro: OpinionProyecto = {
      ...nueva,
      id: crypto.randomUUID(),
      fecha: new Date().toLocaleDateString("es-BO", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setOpiniones((prev) => [registro, ...prev]);
  };

  const eliminarOpinion = (id: string) => {
    setOpiniones((prev) => prev.filter((op) => op.id !== id));
  };

  return (
    <AppDataContext.Provider
      value={{
        denuncias,
        agregarDenuncia,
        cambiarEstadoDenuncia,
        eliminarDenuncia,
        humedales,
        agregarHumedal,
        eliminarHumedal,
        noticias,
        agregarNoticia,
        actualizarNoticia,
        eliminarNoticia,
        eventos,
        agregarEvento,
        cambiarRepresentanteEvento,
        eliminarEvento,
        registrarParticipanteEvento,
        opiniones,
        agregarOpinion,
        eliminarOpinion,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error("useAppData debe usarse dentro de AppDataProvider");
  }
  return context;
}