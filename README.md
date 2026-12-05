# Portfolio de Leo Coronel

Sitio estático hecho con [Astro](https://astro.build).

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve el build
```

## Estructura

```
src/
  data/site.ts              textos: bio, experiencia, herramientas, proyectos, links
  layouts/Base.astro        <head>, fuentes y meta tags
  styles/global.css         colores, tipografías y estilos compartidos
  components/
    Nav.astro               barra que queda fija al scrollear y marca la sección actual
    Hero.astro              nombre, botones a proyectos y CV, y terminal
    Sobre.astro             "Hola, soy Leo", experiencia, herramientas, estudios
    Proyectos.astro         proyectos apilados, cada uno con su demo
    CentralbvDemo.astro     animación del modo demo de CentralBV (solo CSS)
    KikiDemo.astro          animación de la tienda Kiki's makeup (solo CSS)
    Contacto.astro          "Hablemos", formulario y pie
  pages/index.astro         arma la página
  pages/proyectos/[id].astro  página de caso de cada proyecto (/proyectos/centralbv, /proyectos/kiki)
```

Para cambiar un texto, editá `src/data/site.ts`. Los textos de cada caso de estudio están en `proyectos[].caso`.

El formulario de contacto guarda cada mensaje en una planilla de Google mediante Apps Script; la URL de la aplicación web va en `contacto.formAction` de `src/data/site.ts`. El código del script está en `apps-script/Codigo.gs`: si lo cambiás, pegalo en el editor de Apps Script y publicá una versión nueva.

Para sumar un proyecto, agregalo al array `proyectos` con un `id` nuevo, creá su componente de animación y registralo en el objeto `demos` de `Proyectos.astro`.

Las imágenes de la demo de Kiki están en `public/kiki/`. El CV que se descarga es `public/CV_Leonardo_Coronel_FullStack.pdf`: para actualizarlo, reemplazá ese archivo. La imagen que se ve al compartir el link es `public/og.png` (1200×630).

## Deploy

Funciona en cualquier hosting estático. En Vercel o Netlify: importá el repo y listo (detectan Astro solos). El dominio (`www.leocoronel.dev`) está configurado en `site`, en `astro.config.mjs`.
