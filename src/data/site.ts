// Todos los textos del portfolio. Editá acá y no hace falta tocar los componentes.

export const persona = {
  nombre: 'Leo Coronel',
  rol: 'full stack developer, buenos aires',
  linkedin: 'https://linkedin.com/in/leo-m-coronel',
  cv: '/CV_Leonardo_Coronel_FullStack.pdf', // el archivo está en public/
  // Un párrafo por línea en "Hola, soy Leo"
  sobre: [
    'Soy desarrollador full stack y bombero voluntario.',
    'Desde 2023 trabajo en la banca digital de Banco Comafi.',
    'Estudio Desarrollo de Software en la UNSAM.',
  ],
};

// Formulario de contacto: cada mensaje se agrega a una planilla de Google mediante Apps Script.
// Pegá acá la URL de la aplicación web (la que termina en /exec).
export const contacto = {
  formAction: 'https://script.google.com/macros/s/AKfycbyjacLV07su4YiKY2_96GiG26BOES-aChraqzWIfvPgPzLqU_p8tNe37F1NYD_kMTBsbA/exec',
};

export const terminal = [
  { cmd: 'whoami', out: 'leo, full stack en Banco Comafi' },
  { cmd: 'stack', out: 'react angular node aws' },
];

export const experiencia = [
  {
    periodo: '2023 a hoy',
    lugar: 'Banco Comafi, vía ITR',
    detalle: 'Trabajé en la digitalización de la venta de productos financieros.',
  },
  { periodo: '2022', lugar: 'Developer trainee en ITR' },
];

export const herramientas = [
  { nombre: 'React' },
  { nombre: 'Angular' },
  { nombre: 'TypeScript' },
  { nombre: 'Node.js' },
  { nombre: 'AWS', destacada: true },
  { nombre: 'Tailwind' },
];

export const estudios = 'Desarrollo de Software en la UNSAM, en curso. Inglés B2.';

type Seccion = { titulo: string; texto?: string; lista?: string[] };

export type Proyecto = {
  id: 'centralbv' | 'kiki';
  nombre: string;
  descripcion: string;
  stack: string;
  demo: string;
  demoLabel: string;
  sitio?: string;
  caso: {
    resumen: string;
    ficha: { dato: string; valor: string }[];
    secciones: Seccion[];
  };
};

export const proyectos: Proyecto[] = [
  {
    id: 'centralbv',
    nombre: 'CentralBV',
    descripcion: 'Sistema para cuarteles de bomberos voluntarios. Proyecto en equipo de la UNSAM.',
    stack: 'react + nestjs + supabase',
    demo: 'https://centralbv.com.ar/demo',
    demoLabel: 'Probar la demo',
    sitio: 'https://centralbv.com.ar',
    caso: {
      resumen: 'Sistema para cuarteles de bomberos voluntarios.',
      ficha: [
        { dato: 'Rol', valor: 'Desarrollo full stack' },
        { dato: 'Equipo', valor: 'Proyecto integrador UNSAM' },
        { dato: 'Tecnologías', valor: 'React, Vite, NestJS, Supabase, Vercel y Figma' },
        { dato: 'Estado', valor: 'En uso en José C. Paz' },
      ],
      secciones: [
        {
          titulo: 'Para qué sirve',
          texto: 'Que un cuartel de bomberos voluntarios tenga su flota, sus revisiones y sus constancias en un solo lugar.',
        },
        {
          titulo: 'Qué hace',
          lista: [
            'Estado de cada móvil de un vistazo.',
            'Solicitudes de constancia, de pendiente a firmada.',
            'Ficha de cada móvil con QR para cargar revisiones.',
            'Modo demo para probarlo sin cuenta.',
          ],
        },
        { titulo: 'El equipo', texto: 'Lo hicimos en conjunto como proyecto integrador de la UNSAM.' },
        { titulo: 'Hoy', texto: 'Lo empezó a usar hace poco el cuartel de José C. Paz.' },
        {
          titulo: 'Lo que aprendí',
          lista: ['NestJS para el back.', 'Mucho de lo demás ya lo traía del trabajo.'],
        },
      ],
    },
  },
  {
    id: 'kiki',
    nombre: "Kiki's makeup",
    descripcion: 'Tienda online de maquillaje con pedidos por WhatsApp.',
    stack: 'astro + firebase',
    demo: 'https://leocoronel.github.io/kikis/',
    demoLabel: 'Ver la tienda',
    caso: {
      resumen: 'Tienda online de maquillaje con pedidos por WhatsApp.',
      ficha: [
        { dato: 'Rol', valor: 'Desarrollador full stack' },
        { dato: 'Tecnologías', valor: 'Astro, Firebase y Figma' },
        { dato: 'Estado', valor: 'Online' },
      ],
      secciones: [
        { titulo: 'Cómo surgió', texto: 'Mi hermana tiene un emprendimiento de maquillaje y necesitaba una web.' },
        {
          titulo: 'Para qué sirve',
          texto: 'Vender maquillaje online sin pasarela de pago: el pedido se cierra por WhatsApp.',
        },
        {
          titulo: 'Qué hace',
          lista: [
            'Catálogo por categoría, con tonos y stock.',
            'Pedido con el total calculado.',
            'Mensaje de WhatsApp armado, listo para enviar.',
          ],
        },
        {
          titulo: 'Lo difícil',
          texto:
            'Idearla: qué mostrar y cómo hacer que pedir sea simple. El desarrollo, con ayuda de IA, fue la parte más rápida.',
        },
      ],
    },
  },
];
