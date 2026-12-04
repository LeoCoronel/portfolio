// Todos los textos del portfolio. Editá acá y no hace falta tocar los componentes.

export const persona = {
  nombre: 'Leo Coronel',
  rol: 'full stack developer, buenos aires',
  email: 'leomcoronel99@gmail.com',
  linkedin: 'https://linkedin.com/in/leo-m-coronel',
  cv: '/CV_Leonardo_Coronel_FullStack.pdf', // el archivo está en public/
  bio: 'Trabajo en la banca digital de Banco Comafi: interfaces en React y Angular, y flujos serverless en AWS.',
};

export const terminal = [
  { cmd: 'whoami', out: 'leo, full stack en Banco Comafi' },
  { cmd: 'stack', out: 'react angular node aws' },
];

export const experiencia = [
  {
    periodo: '2023 a hoy',
    lugar: 'Banco Comafi, vía ITR',
    detalle:
      'Trabajé en la digitalización de la venta de productos financieros y en la optimización de procesos de transacciones con Lambda, Step Functions y DynamoDB.',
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

export const proyectos = [
  {
    id: 'centralbv',
    nombre: 'CentralBV',
    descripcion:
      'El sistema de un cuartel de bomberos voluntarios. Proyecto en equipo de la UNSAM, en producción.',
    stack: 'react + nestjs + supabase',
    demo: 'https://centralbv.com.ar/demo',
    demoLabel: 'Probar la demo',
    sitio: 'https://centralbv.com.ar',
  },
  {
    id: 'kiki',
    nombre: "Kiki's makeup",
    descripcion:
      'Tienda online de maquillaje y skincare en San Miguel. Se arma el pedido en la web y se cierra por WhatsApp, sin pagos online.',
    stack: 'astro + css',
    demo: 'https://leocoronel.github.io/kikis/',
    demoLabel: 'Ver la tienda',
  },
];
