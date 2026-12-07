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
  mision:
    "Promover la conservación, restauración y defensa legal y comunitaria de los humedales mediante la educación ambiental, la investigación participativa y la denuncia ciudadana.",
  vision:
    "Ser un referente regional en la protección de ecosistemas hídricos, logrando que comunidades e instituciones reconozcan y garanticen los derechos de la naturaleza y el acceso al agua limpia.",
  objetivos: [
    "Monitorear y documentar el estado ecológico de los humedales de la región.",
    "Canalizar denuncias ambientales de forma segura y acompañar acciones de defensa.",
    "Fomentar la educación ambiental en escuelas, universidades y juntas vecinales.",
    "Articular redes de trabajo con organizaciones sociales, científicas y académicas.",
  ],
  contacto: {
    telefono: "+591 68626708",
    whatsapp: "591 68626708",
    correo: "Empoderatecolectivo@gmail.com",
    ubicacion: "Sucre, Bolivia",
  },
};

export const INTEGRANTES: Integrante[] = [
  {
    id: "1",
    nombre: "Vivian Lagrava",
    rol: "Coordinación General",
    descripcion: "Breve descripción de su trabajo, profesión o rol dentro del colectivo.",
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
    rol: "",
    descripcion: "Responsable de talleres comunitarios y salidas de campo a los humedales.",
    imagen: "/imagenes/2-2.jpg",
  },
  {
    id:"4",
    nombre: "Martha Mamani Aguirre",
    rol:"",
    descripcion:"prueba",
    imagen:"imagenes/3-3.jpg",
  },
  {
    id:"5",
    nombre:"Luis Fernando Moreno",
    rol:"",
    descripcion:"",
    imagen:"imagenes/4.jpg",
  },
  {
    id:"6",
    nombre:"David Lopez Cortez",
    rol:"",
    descripcion:"",
    imagen:"imagenes/5.jpg"
  },
  {
    id:"7",
    nombre:"Gabriela Cinthia Armijo Paz",
    rol:"",
    descripcion:"",
    imagen:"imagenes/6.jpg",
  },
  {
    id:"8",
    nombre:"Ariana Sandy Tapia",
    rol:"",
    descripcion:"",
    imagen:"imagenes/7.jpg",
  },
  {
    id:"9",
    nombre:"Daniela Hinojosa Ayllón",
    rol:"",
    descripcion:"",
    imagen:"imagenes/8.jpg",
  },
  {
    id:"10",
    nombre:"Ninette Lourdez Cardozo Gonzales",
    rol:"",
    descripcion:"",
    imagen:"imagenes/9.jpg",
  },
  {
    id:"11",
    nombre:"Ninoska Dalma Avillos Rios",
    rol:"",
    descripcion:"",
    imagen:"imagenes/10.jpg",
  },
  {
    id:"12",
    nombre:"Juan Carlos Fuertes Mamani",
    rol:"",
    descripcion:"",
    imagen:"imagenes/11.jpg",
  },
  {
    id:"13",
    nombre:"Zulma Victoria",
    rol:"",
    descripcion:"",
    imagen:"imagenes/12.jpg",
  },
  {
    id:"14",
    nombre:"Elsa H. Villca Paniagua",
    rol:"",
    descripcion:"",
    imagen:"imagenes/13.jpg",
  },
];

export const ALIADOS: Aliado[] = [
  {
    id: "1",
    nombre: "Universidad Colaboradora",
    tipo: "Universidad",
    descripcion: "Apoyo en investigación biológica, análisis de aguas y voluntariado estudiantil.",
    logo: "/images/aliados/universidad.png",
  },
  {
    id: "2",
    nombre: "ONG Ambiental Aliada",
    tipo: "ONG",
    descripcion: "Asesoría jurídica y articulación en campañas de defensa territorial.",
    logo: "/images/aliados/ong.png",
  },
];