import type { Content } from "./types";

export const es: Content = {
  profile: {
    name: "Bryan Gersain Bonilla Nandayapa",
    shortName: "Bryan Bonilla",
    role: "Ingeniero de Software Full-Stack",
    location: "Quer\u00e9taro, M\u00e9xico",
    tagline:
      "4+ a\u00f1os trazando c\u00f3digo full-stack a trav\u00e9s del Grand Line \u2014 desde las salas de m\u00e1quinas del backend hasta la cofa del frontend.",
    summary:
      "Ingeniero de software full-stack con m\u00e1s de 4 a\u00f1os de experiencia construyendo sistemas en producci\u00f3n de principio a fin, m\u00e1s recientemente con los equipos de Innovation & KLO en Petco. C\u00f3modo movi\u00e9ndome entre servicios backend, infraestructura en la nube e interfaces pulidas en React/Next.js \u2014 y cada vez m\u00e1s trabajando junto a herramientas de pair-programming con IA como Claude Code para avanzar m\u00e1s r\u00e1pido sin sacrificar calidad.",
    email: "bryanbona0406@gmail.com",
    linkedin: "https://linkedin.com/in/BryanBN",
    github: "https://github.com/BryanBonilla",
    linkedinLabel: "linkedin.com/in/BryanBN",
    githubLabel: "github.com/BryanBonilla",
  },

  nav: {
    logBook: "Bit\u00e1cora",
    arsenal: "Arsenal",
    treasures: "Tesoros",
    honors: "Honores",
    contact: "Contacto",
  },

  hero: {
    kicker: "Log Pose sellado",
    ctaPrimary: "Leer la bit\u00e1cora",
    ctaSecondary: "Enviar mensaje",
    stat1: "4+ a\u00f1os en el mar",
    stat2: "Ingeniero Full-Stack",
    stat3: "Actualmente: Petco \u2014 Innovation & KLO",
  },

  waypoints: {
    logBook: {
      bearing: "Punto 01",
      title: "La Bit\u00e1cora",
      subtitle: "Sobre m\u00ed y experiencia",
    },
    arsenal: {
      bearing: "Punto 02",
      title: "El Arsenal",
      subtitle: "Herramientas y tecnolog\u00edas",
    },
    treasures: {
      bearing: "Punto 03",
      title: "Tesoros Registrados",
      subtitle: "Proyectos seleccionados \u2014 toca una fruta para probar su poder",
    },
    honors: {
      bearing: "Punto 04",
      title: "Marcas del Viaje",
      subtitle: "Educaci\u00f3n y logros",
    },
    contact: {
      bearing: "Punto 05",
      title: "Den Den Mushi",
      subtitle: "Ponte en contacto",
    },
  },

  logBook: [
    {
      id: "petco",
      bearing: "LAT 20\u00b035'N \u2014 D\u00cdA ACTUAL",
      role: "Ingeniero de Software",
      org: "Petco \u2014 Innovation & KLO Teams",
      period: "Mar 2025 \u2013 Abr 2026",
      points: [
        "Constru\u00ed y entregu\u00e9 funcionalidades full-stack de principio a fin en herramientas internas y sistemas de cara al cliente.",
        "Diagnostiqu\u00e9 y resolv\u00ed incidentes de producci\u00f3n registrados en ServiceNow, manteniendo tiempos de respuesta cortos bajo presi\u00f3n.",
        "Escrib\u00ed y mantuve cobertura de pruebas end-to-end con Playwright para detectar regresiones antes de que se lanzaran.",
        "Optimic\u00e9 vistas con mucha carga de datos usando paginaci\u00f3n y ajuste de consultas para mantener grandes vol\u00famenes de datos r\u00e1pidos y responsivos.",
        "Trabaj\u00e9 con distintos servicios de AWS para infraestructura, y adopt\u00e9 Claude Code como herramienta diaria de pair-programming en el flujo de desarrollo.",
      ],
      stack: ["React", "Next.js", "Node.js", "AWS", "Playwright", "Claude Code"],
    },
    {
      id: "fif",
      bearing: "LAT 20\u00b035'N \u2014 VIAJE ANTERIOR",
      role: "Desarrollador Backend",
      org: "Centro de Desarrollo FIF / NutriSmartTR",
      period: "Nov 2021 \u2013 Ago 2024",
      points: [
        "Dise\u00f1\u00e9 y constru\u00ed servicios backend y modelos de datos usando Prisma sobre MongoDB.",
        "Trabaj\u00e9 en distintas capas de un producto enfocado en nutrici\u00f3n, desde el modelado de datos hasta el dise\u00f1o de APIs.",
        "Pas\u00e9 casi tres a\u00f1os en la misma tripulaci\u00f3n \u2014 el tipo de permanencia que te ense\u00f1a cada corriente de un c\u00f3digo base.",
      ],
      stack: ["Node.js", "Prisma", "MongoDB"],
    },
  ],

  arsenal: [
    { id: "languages", label: "Lenguajes", items: ["JavaScript", "TypeScript", "Python", "SQL"] },
    { id: "frontend", label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
    { id: "backend", label: "Backend", items: ["Node.js", "NestJS", "Microservices", "SOLID"] },
    { id: "data", label: "Datos y Almacenamiento", items: ["PostgreSQL", "MongoDB", "Prisma"] },
    {
      id: "cloud",
      label: "Cloud y DevOps",
      items: [
        "AWS S3",
        "AWS Lambda",
        "DynamoDB",
        "CloudWatch",
        "IAM",
        "Secrets Manager",
        "Docker",
        "CI/CD",
        "Git / GitHub",
      ],
    },
    {
      id: "practice",
      label: "Pr\u00e1cticas y Herramientas",
      items: ["Playwright", "AI-Assisted Development (Claude Code)"],
    },
  ],

  treasures: [
    {
      id: "catalogo-ia",
      name: "Cat\u00e1logo + IA",
      role: "Creador y Desarrollador",
      statusKey: "in-progress",
      summary:
        "Un panel de gesti\u00f3n de cat\u00e1logo para sub-productos anidados, junto con un asistente de IA en lenguaje natural que le permite a un operador no t\u00e9cnico gestionar inventario y precios simplemente describiendo qu\u00e9 quiere cambiar.",
      points: [
        "Estructura de cat\u00e1logo con sub-productos anidados y CRUD completo, pensada para la complejidad real de un cat\u00e1logo y no para una simple lista plana de productos.",
        "Una capa de asistente en lenguaje natural que interpreta peticiones simples y las convierte en operaciones de cat\u00e1logo seguras y estructuradas.",
        "Integraci\u00f3n con Stripe para precios y flujos de checkout conectados directamente al modelo de datos del cat\u00e1logo.",
      ],
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "AI Assistant"],
      epithet: "Poder desconocido \u2014 Logia, cat\u00e1logo y comercio",
    },
    {
      id: "petmatch",
      name: "PetMatch",
      role: "L\u00edder T\u00e9cnico",
      statusKey: "shipped",
      summary:
        "Una plataforma de adopci\u00f3n que conecta directamente a adoptantes con cl\u00ednicas veterinarias y refugios \u2014 combinando matching de adopci\u00f3n con un marketplace de productos para mascotas basado en comisiones.",
      points: [
        "Lider\u00e9 un equipo de cinco desarrolladores en decisiones de arquitectura, revisi\u00f3n de c\u00f3digo y entrega.",
        "Dise\u00f1\u00e9 el flujo de matching que conecta adoptantes con cl\u00ednicas veterinarias y refugios, adem\u00e1s de un modelo de comisiones para venta de productos.",
        "Constru\u00ed la interfaz en Next.js con NextUI, respaldada por MongoDB y AWS (S3, Lambda, IAM) para almacenamiento, medios y control de acceso.",
      ],
      stack: ["Next.js", "NextUI", "MongoDB", "AWS S3", "AWS Lambda", "IAM"],
      crew: "Equipo de 5 desarrolladores",
      honors: ["Seleccionado para DetonaFest 2024 (feria de inversi\u00f3n de la UAQ)"],
      epithet: "Poder desconocido \u2014 Paramecia, conecta adoptantes y refugios",
    },
    {
      id: "petco-ai",
      name: "Asistente de IA Interno",
      role: "Colaborador",
      statusKey: "confidential",
      summary:
        "Un asistente de IA interno construido durante mi tiempo en el equipo de Innovation de Petco. Est\u00e1 bajo NDA, as\u00ed que el c\u00f3digo se queda sellado en la bodega del barco \u2014 pero, en resumen: ayud\u00f3 al equipo a moverse m\u00e1s r\u00e1pido en flujos de trabajo internos.",
      points: [],
      stack: [],
      locked: true,
      epithet: "Poder desconocido \u2014 sellado por NDA",
    },
  ],

  education: {
    degree: "Ingenier\u00eda en Software",
    school: "Universidad Aut\u00f3noma de Quer\u00e9taro",
    period: "Jul 2021 \u2013 Dic 2025",
    honors: [
      "Hackathon Troyano UAQ \u2014 2023 y 2024",
      "Ganador, Proy\u00e9ctate 5\u00aa edici\u00f3n",
      "Participante, DetonaFest 2024",
    ],
  },

  ui: {
    wantedLabel: "SE BUSCA",
    tapShip: "Toca el barco para ver la bit\u00e1cora",
    voyageShipLabel: "Barco del viaje",
    lineIsOpen: "L\u00ednea abierta",
    tapToAnswer: "Toca para contestar",
    ringTone: "Purururu\u2026 purururu\u2026\ncha-lin~",
    contactIntro:
      "Abierto a roles full-stack y problemas interesantes. La l\u00ednea est\u00e1 abierta \u2014 deja tu mensaje y te contesto.",
    sealedNote:
      "El poder de esta fruta se queda sellado por NDA \u2014 sin c\u00f3digo, sin detalles, solo el hecho de que existe y ayud\u00f3 al equipo a moverse m\u00e1s r\u00e1pido.",
    tapFruit: "Toca para probar su poder",
    sealedTapAnyway: "Sellada \u2014 toca de todos modos",
    statusShipped: "Entregado",
    statusInProgress: "En desarrollo",
    statusConfidential: "Confidencial",
    footerTagline: "Todav\u00eda trazando el Grand Line del c\u00f3digo",
    themeToLight: "Cambiar a tema claro",
    themeToDark: "Cambiar a tema oscuro",
    copy: "Copiar",
    copied: "Copiado",
    closeModal: "Cerrar",
    openMenu: "Abrir men\u00fa",
    closeMenu: "Cerrar men\u00fa",
    notFoundTitle: "Fuera del Mapa",
    notFoundMessage:
      "Esta p\u00e1gina naveg\u00f3 m\u00e1s all\u00e1 del borde del mapa. Ni el Log Pose puede encontrarle un rumbo.",
    notFoundCta: "Volver a aguas seguras",
    githubLive: "En vivo desde GitHub",
    githubRepos: "repos p\u00fablicos",
    githubFollowers: "seguidores",
    githubUnavailable:
      "Las estad\u00edsticas de GitHub est\u00e1n dormidas ahorita \u2014 el link de arriba sigue funcionando.",
    contactFormOr: "O deja un mensaje escrito",
    contactFormName: "Nombre",
    contactFormEmail: "Correo",
    contactFormMessage: "Mensaje",
    contactFormSubmit: "Enviar mensaje",
    contactFormSending: "Enviando\u2026",
    contactFormSuccess: "Mensaje enviado \u2014 te contesto pronto.",
    contactFormError: "Algo sali\u00f3 mal. Intenta de nuevo, o escr\u00edbeme directo por correo.",
  },
};
