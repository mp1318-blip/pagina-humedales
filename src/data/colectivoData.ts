export interface Integrante {
  id: string;
  nombre: string;
  rol: string;
  descripcion: string;
  imagen: string;
}

export interface Aliado {
  id: string;
  nombre: string;
  tipo: "ONG" | "Universidad" | "Institución" | "Colectivo";
  descripcion: string;
  logo: string;
  web?: string;
}

export const INFO_COLECTIVO = {
  nombre: "Colectivo de Derechos Humanos Empoderate",
  slogan: "Protegiendo nuestros ecosistemas acuáticos y la biodiversidad local.",
  mision:"Somos un equipo multidisciplinario comprometido con los derechos humanos, que promueve investigación, educación y acceso a la justicia social y ambiental a través de la acción comunitaria, la incidencia política, participación ciudadana, la generación de conocimiento para promover la sostenibilidad, el desarrollo y la conservación de los ecosistemas.",
  vision:"Ser un referente institucional, creíble y consolidado, que coadyuva en la construcción de una sociedad democrática, incluyente y respetuosa de los derechos humanos y ambientales a través de la educación, la investigación, la gestión de proyectos y la cooperación entre todos los actores sociales para un desarrollo justo y responsable.",
  objetivos: [
    "Lograr el empoderamiento de las personas y grupos en situación de vulnerabilidad",
    "Generar conciencia social y ambiental.",
    "Incidir ante el Estado para el diseño de políticas públicas de atención a problemáticas sociales  y ambientales.",
    "Acompañar esfuerzos individuales y colectivos contra arbitrariedades, injusticias e impunidad",
    "Lograr el acceso a justicia social y ambiental.",
  ],
  contacto: {
    telefono: "+591 68626708",
    whatsapp: "591 68626708",
    correo: "Empoderatecolectivo@gmail.com",
    ubicacion: "Potosi, Bolivia",
  },
};

export const INTEGRANTES: Integrante[] = [
  {
    id: "1",
    nombre: "Vivian Lagrava",
    rol: "Jefa",
    descripcion: "La administracion de todo el colectivo",
    imagen: "/imagenes/1-2.jpg",
  },
  {
    id: "2",
    nombre: "MP1318",
    rol: "Encargado de Sistemas ",
    descripcion: "Encargado/a del seguimiento de reportes ambientales y normativa.",
    imagen: "/imagenes/pose.jpg",
  },
  {
    id: "3",
    nombre: "Cynthia Noelia Bravo",
    rol: "Coordinadora de talleres",
    descripcion: "Responsable de talleres comunitarios y salidas de campo a los humedales.",
    imagen: "/imagenes/2-2.jpg",
  },
  {
    id:"4",
    nombre: "Martha Mamani Aguirre",
    rol:"Integrante",
    descripcion:"",
    imagen:"imagenes/3-3.jpg",
  },
  {
    id:"5",
    nombre:"Luis Fernando Moreno",
    rol:"Integrante",
    descripcion:"",
    imagen:"imagenes/4.jpg",
  },
  {
    id:"6",
    nombre:"David Lopez Cortez",
    rol:"Integrante",
    descripcion:"",
    imagen:"imagenes/5.jpg"
  },
  {
    id:"7",
    nombre:"Gabriela Cinthia Armijo Paz",
    rol:"Integrante",
    descripcion:"",
    imagen:"imagenes/6.jpg",
  },
  {
    id:"8",
    nombre:"Ariana Sandy Tapia",
    rol:"Integrante",
    descripcion:"",
    imagen:"imagenes/7.jpg",
  },
  {
    id:"9",
    nombre:"Daniela Hinojosa Ayllón",
    rol:"Integrante",
    descripcion:"",
    imagen:"imagenes/8.jpg",
  },
  {
    id:"10",
    nombre:"Ninette Lourdez Cardozo Gonzales",
    rol:"Integrante",
    descripcion:"",
    imagen:"imagenes/9.jpg",
  },
  {
    id:"11",
    nombre:"Ninoska Dalma Avillos Rios",
    rol:"Integrante",
    descripcion:"",
    imagen:"imagenes/10.jpg",
  },
  {
    id:"12",
    nombre:"Juan Carlos Fuertes Mamani",
    rol:"Integrante",
    descripcion:"",
    imagen:"imagenes/11.jpg",
  },
  {
    id:"13",
    nombre:"Zulma Victoria",
    rol:"Integrante",
    descripcion:"",
    imagen:"imagenes/12.jpg",
  },
  {
    id:"14",
    nombre:"Elsa H. Villca Paniagua",
    rol:"Integrante",
    descripcion:"",
    imagen:"imagenes/13.jpg",
  },
];

export const ALIADOS: Aliado[] = [
  {
    id: "1",
    nombre: "Alianza Humedales Andinos",
    tipo: "ONG",
    descripcion: "Apoyo en investigación biológica, análisis de aguas y voluntariado estudiantil.",
    logo: "/imagenes/alianza.jpg",
  },
  {
    id: "2",
    nombre: "OPSAL Observatorio Plurinacional de Salares Andinos",
    tipo: "ONG",
    descripcion: "La Alianza reúne a diversas organizaciones socioambientales con el objetivo de promover la protección y conservación de los humedales andinos, así como de los territorios de las comunidades locales, campesinas e indígenas que dependen de ellos en Latinoamérica, especialmente en Argentina, Bolivia y Chile.",
    logo: "/imagenes/opsal.jpg",
  },
];