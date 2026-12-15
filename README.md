<p align="center">
  <img src="web/public/brand/logo-completo.jpg" alt="Paula Romero Alimentación" width="360" />
</p>

<h3 align="center">Alimenta tus objetivos. Transforma tus hábitos.</h3>

<p align="center">
  Web de asesoramiento nutricional online de <strong>Paula Romero Alimentación</strong>:<br />
  planes personalizados, asistente «Encuentra tu plan», recursos, recetas y Move Space.
</p>

<p align="center">
  <a href="https://astro.build"><img src="assets/tecnologias/astro.png" alt="Astro" title="Astro 7" height="48" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://nodejs.org"><img src="assets/tecnologias/nodejs.png" alt="Node.js" title="Node.js 24" height="48" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://www.typescriptlang.org"><img src="assets/tecnologias/typescript.png" alt="TypeScript" title="TypeScript" height="48" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://zod.dev"><img src="assets/tecnologias/zod.png" alt="Zod" title="Zod" height="48" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://vitest.dev"><img src="assets/tecnologias/vitest.png" alt="Vitest" title="Vitest" height="48" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://www.sanity.io"><img src="assets/tecnologias/sanity.png" alt="Sanity" title="Sanity" height="48" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://www.netlify.com"><img src="assets/tecnologias/netlify.png" alt="Netlify" title="Netlify" height="48" /></a>
</p>

<p align="center">
  <img alt="Estado" src="https://img.shields.io/badge/estado-versión%20de%20revisión-C3D19D" />
</p>

---

## Índice

- [Sobre el proyecto](#sobre-el-proyecto)
- [Funcionalidades](#funcionalidades)
- [Tecnologías y por qué](#tecnologías-y-por-qué)
- [Arquitectura](#arquitectura)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Modelo de datos](#modelo-de-datos)
- [Idiomas (español e inglés)](#idiomas-español-e-inglés)
- [Puesta en marcha](#puesta-en-marcha)
- [Variables de entorno](#variables-de-entorno)
- [Gestión del contenido](#gestión-del-contenido)
- [Identidad visual](#identidad-visual)
- [Calidad: accesibilidad, SEO y rendimiento](#calidad-accesibilidad-seo-y-rendimiento)
- [Privacidad y analítica](#privacidad-y-analítica)
- [Despliegue](#despliegue)
- [Hoja de ruta](#hoja-de-ruta)
- [Créditos y licencias](#créditos-y-licencias)

---

## Sobre el proyecto

Paula Romero ofrece asesoramiento nutricional 100 % online, personalizado y con acompañamiento. La web tiene cinco objetivos:

1. Transmitir confianza y profesionalidad, lejos de las dietas restrictivas.
2. Convertir visitas de Instagram y Google en solicitudes de asesoramiento.
3. Explicar servicios, precios y condiciones sin repetirlos por WhatsApp.
4. Posicionar la marca en alimentación saludable y hábitos sostenibles.
5. Ser una base escalable para recursos digitales, recetas y eventos.

**Recorrido del cliente:** Instagram o Google → web → asistente o comparativa de planes → solicitud por WhatsApp o formulario → confirmación de plaza → alta en Stenfit → seguimiento.

> **Estado:** versión de revisión (fase F1). La web está completa, con textos, fotos y precios de recursos provisionales y marcados como tales. No se indexa en buscadores hasta la publicación oficial.

## Funcionalidades

| Área | Qué hace |
| --- | --- |
| **Asistente «Encuentra tu plan»** | Cuatro preguntas que recomiendan el plan Rutina, Esencial o Completo, explican el motivo y abren WhatsApp con el plan ya escrito. No pide datos de salud ni guarda respuestas. |
| **Planes** | Comparativa Rutina (29 € cada 6 semanas), Esencial (50 €/mes) y Completo (65 €/mes), con el coste del primer trimestre, el depósito y las condiciones antes de contratar. |
| **WhatsApp contextual** | Botón flotante y botones con mensajes predefinidos según el plan, el recurso o la edición de Move Space. |
| **Recursos digitales** | Catálogo con filtro: los gratuitos se descargan directamente y los de pago se solicitan por WhatsApp (sin carrito ni pasarela). |
| **Recetas** | Listado filtrable y una página por receta con ingredientes, pasos, versión imprimible y datos estructurados `Recipe`. |
| **Move Space** | Presentación, próximas ediciones, galería autorizada e inscripción por formulario o WhatsApp. |
| **Formularios** | Contacto e inscripción con Netlify Forms, campo trampa antispam, casilla de privacidad y alternativa por WhatsApp si el envío falla. |
| **Testimonios** | Solo se publican los marcados como autorizados. |
| **Español e inglés** | Selector ES · EN en la cabecera que lleva a la misma página en el otro idioma. Direcciones traducidas bajo `/en/` y etiquetas `hreflang`. |
| **Modo noche** | Botón luna/sol junto al selector de idioma. Sigue el modo del sistema (día o noche) y recuerda la elección solo si es distinta de la del sistema. Paleta de noche sobre la tinta de la marca (`web/src/styles/noche.css`). |
| **Legal** | Aviso legal, privacidad, cookies y condiciones de contratación (borradores pendientes de revisión profesional). |

## Tecnologías y por qué

| Tecnología | Uso | Por qué |
| --- | --- | --- |
| [**Astro 7**](https://astro.build) | Generador del sitio | Genera HTML estático con muy poco JavaScript: carga casi al instante en el móvil (el tráfico de Instagram) y es ideal para SEO. Sin servidor ni base de datos que mantener. |
| **Colecciones de contenido de Astro** + Zod | Recetas, recursos, ediciones, testimonios y textos legales | Cada elemento es un archivo y su estructura se valida al compilar: un dato obligatorio que falte detiene la compilación en vez de romper la web. |
| [**Sanity**](https://www.sanity.io) | Panel de edición para Paula | Editor visual cómodo con plan gratuito. La web lee de ahí el contenido al compilarse; el proyecto se traspasará a la cuenta de Paula. |
| **TypeScript** | Lógica del asistente, formularios y analítica | Detecta errores antes de publicar. |
| [**Vitest**](https://vitest.dev) | Pruebas | Comprueba las 27 combinaciones del asistente y la construcción de los enlaces de WhatsApp. |
| **CSS propio con variables** | Estilos | Sistema de diseño ligero basado en tokens de marca, sin dependencias de frameworks. |
| **Kanile** (Say Studio) + **Inter** | Tipografía | Kanile es la letra del logotipo: titulares, cifras y etiquetas. Inter se usa en el texto corrido por legibilidad. Ambas se sirven desde la propia web, sin enviar datos a terceros. |
| [**Netlify**](https://www.netlify.com) | Alojamiento, HTTPS y formularios | Plan gratuito, despliegue automático desde GitHub, vistas previas de cada cambio y formularios sin backend propio. |
| [**Umami Cloud**](https://umami.is) | Analítica | Sin cookies ni datos personales: mide visitas y conversiones sin necesidad de banner de cookies (pendiente de validación legal). |
| `@astrojs/sitemap` | SEO | Genera el mapa del sitio para Google Search Console. |

**Coste recurrente previsto:** solo el dominio (unos 10–15 €/año). Alojamiento, panel y analítica usan planes gratuitos.

## Arquitectura

```mermaid
flowchart LR
  subgraph Contenido
    S["Sanity<br/>panel de Paula"]
    A["src/data/*.json · *.md<br/>(copia local, sin conexión)"]
  end
  S --> B["Astro build<br/>valida esquemas y genera HTML"]
  A -. sin SANITY_PROJECT_ID .-> B
  B --> C["Netlify<br/>HTML estático + HTTPS"]
  C --> V((Visitante))
  V -- formularios --> F["Netlify Forms<br/>→ email a Paula"]
  V -- botones --> W["WhatsApp<br/>con mensaje predefinido"]
  V -. eventos anónimos .-> U["Umami"]
```

## Estructura del repositorio

```text
.
├── netlify.toml              Configuración de despliegue (carpeta base: web/)
├── assets/                   Logotipos originales entregados por la marca
├── data/                     Briefing y manual de identidad (paleta y tipografía)
├── prototipo-3-disenos/      Copia del prototipo con las tres propuestas de diseño
├── studio/                   Panel de edición Sanity (esquemas y migración; ver studio/README.md)
└── web/                      La web
    ├── public/
    │   ├── brand/            Logotipo completo y monograma transparente
    │   ├── fonts/            Kanile (Thin, Light y Regular)
    │   └── recursos/         PDF de los recursos gratuitos
    ├── src/
    │   ├── content.config.ts Esquemas de las colecciones de contenido
    │   ├── sanity/           Lectura del contenido de Sanity al compilar (loaders y documentos únicos)
    │   ├── data/             Todo el contenido editable (ver Modelo de datos); en/ = versión inglesa
    │   ├── i18n/             Idiomas: textos de la interfaz, mapa de rutas y utilidades
    │   ├── components/       Componentes .astro (Hero, Planes, Quiz, Recursos…)
    │   ├── layouts/          BaseLayout: SEO, cabecera, pie y analítica
    │   ├── lib/              Lógica: asistente, WhatsApp, formularios, analítica
    │   ├── vistas/           El cuerpo de cada página, compartido por los dos idiomas
    │   ├── pages/            Rutas finas: español en la raíz, inglés en pages/en/
    │   └── styles/           base.css (tokens) · paginas.css · tema.css
    └── tests/                Pruebas con Vitest
```

### Páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio: hero, pilares, objetivos, presentación, metodología, planes, testimonios y preguntas frecuentes |
| `/sobre-mi/` | Historia, filosofía de trabajo, formación y credenciales |
| `/asesoramiento/` | Adaptación del plan, cómo trabajo, Stenfit y WhatsApp, planes y preguntas frecuentes |
| `/encuentra-tu-plan/` | Asistente de recomendación |
| `/recursos/` | Catálogo de recursos gratuitos y de pago |
| `/recetas/` · `/recetas/<id>/` | Listado y detalle de recetas |
| `/move-space/` | Proyecto, ediciones, galería e inscripción |
| `/contacto/` | Formulario, WhatsApp e Instagram |
| `/legal/<id>/` | Textos legales |

Cada página tiene su versión inglesa: `/en/`, `/en/about/`, `/en/coaching/`, `/en/find-your-plan/`, `/en/resources/`, `/en/recipes/`, `/en/move-space/`, `/en/contact/` y `/en/legal/<url>/`.

## Modelo de datos

El contenido se edita en Sanity y la web lo lee al compilarse (con `SANITY_PROJECT_ID`, que ya está en `netlify.toml`). `web/src/data/` es la copia local con la misma forma: se usa sin esa variable (sin conexión y en los tests) y es el origen de la importación inicial. Las colecciones se validan con los esquemas de `web/src/content.config.ts`; el nombre de cada archivo es su identificador (y su dirección, en el caso de las recetas).

### Colecciones

**Recetas**: `recetas/*.md` (los datos en el encabezado y un consejo opcional en el cuerpo)

| Campo | Tipo | Obligatorio | Notas |
| --- | --- | --- | --- |
| `titulo` | texto | Sí | |
| `descripcion` | texto | Sí | También se usa como descripción SEO |
| `tipo` | `Desayuno` · `Comida` · `Cena` · `Snack` | Sí | Alimenta el filtro del listado |
| `minutos` | entero > 0 | Sí | Tiempo total |
| `raciones` | entero > 0 | Sí | |
| `ingredientes` | lista de textos | Sí | Al menos uno |
| `pasos` | lista de textos | Sí | Al menos uno |
| `fecha` | fecha | Sí | Ordena el listado |
| `destacada` | sí/no | No (no) | |
| `publicada` | sí/no | No (sí) | `false` la oculta sin borrarla |
| `ejemplo` | sí/no | No (no) | Muestra el aviso de receta de ejemplo |

**Recursos**: `recursos/*.json`

| Campo | Tipo | Obligatorio | Notas |
| --- | --- | --- | --- |
| `titulo`, `descripcion`, `formato` | texto | Sí | |
| `acceso` | `gratis` · `pago` | Sí | |
| `archivo` | ruta | Si es gratis | PDF en `public/recursos/` |
| `precio` | número > 0 | Si es de pago | En euros |
| `precioEjemplo` | sí/no | No (no) | Muestra «precio de ejemplo» |
| `orden` | número | No (100) | Menor = antes |
| `publicado` | sí/no | No (sí) | |

**Ediciones de Move Space**: `move-space/*.json`

| Campo | Tipo | Obligatorio | Notas |
| --- | --- | --- | --- |
| `titulo`, `lugar`, `descripcion` | texto | Sí | |
| `fecha` | fecha | No | Si falta, se muestra `fechaTexto` |
| `fechaTexto` | texto | No | Por ejemplo, «Fecha por anunciar» |
| `plazas` | entero > 0 | No | |
| `estado` | `proxima` · `abierta` · `completa` · `celebrada` | Sí | Las celebradas no se listan |
| `inscripcion` | `formulario` · `whatsapp` | Sí | |
| `colaboradores` | lista de textos | No | |

**Testimonios**: `testimonios/*.json`

| Campo | Tipo | Obligatorio | Notas |
| --- | --- | --- | --- |
| `texto`, `autor` | texto | Sí | |
| `autorizado` | sí/no | Sí | Solo los `true` se publican en la web oficial |
| `orden` | número | No (100) | |

**Textos legales**: `legal/*.md`

| Campo | Tipo | Obligatorio | Notas |
| --- | --- | --- | --- |
| `titulo`, `descripcion` | texto | Sí | |
| `orden` | número | Sí | Orden en el pie |
| `revisado` | sí/no | No (no) | Si es `false`, muestra el aviso de borrador |

### Archivos de configuración

| Archivo | Contenido |
| --- | --- |
| `site.json` | Eslogan, textos de portada, menú, WhatsApp (número y mensaje), Instagram, email, pilares, objetivos, pasos del método, textos de Sobre mí y Move Space |
| `planes.json` | Planes (nombre, precio, revisiones, grupo), prestaciones comparadas y condiciones comerciales |
| `faq.json` | Preguntas frecuentes (`q`, `a`) |

## Idiomas (español e inglés)

El español es el idioma principal y no lleva prefijo; el inglés vive bajo `/en/` (i18n nativo de Astro, `prefixDefaultLocale: false`). Cada página existe una sola vez en `src/vistas/`; los archivos de `src/pages/` y `src/pages/en/` solo la cargan, y la vista elige textos y datos según `Astro.currentLocale`.

| Qué | Dónde está la versión inglesa |
| --- | --- |
| Botones, títulos y textos fijos de la interfaz | `web/src/i18n/ui.ts` (diccionarios `es` y `en` con las mismas claves; una prueba lo comprueba) |
| Direcciones de cada página en los dos idiomas | `web/src/i18n/rutas.ts` (`RUTAS`) |
| `site.json`, `planes.json`, `faq.json` | `web/src/data/en/` (misma estructura; precios e identificadores iguales) |
| Recursos, ediciones de Move Space y testimonios | Bloque `"en": { … }` dentro del mismo `.json` (solo los textos; fechas, precios y orden se comparten) |
| Recetas y textos legales | Un `.md` con el **mismo nombre** en la subcarpeta `en/` y un campo `url` con la dirección inglesa (p. ej. `url: berry-overnight-oats`) |

- **Selector ES · EN:** lleva a la página equivalente. Si una receta o un texto legal no tiene traducción, lleva a la portada del otro idioma.
- **SEO:** `<html lang>`, `og:locale` y `hreflang` (`es`, `en`, `x-default`) en cada página cuando `PUBLIC_INDEXAR=true`. El sitemap incluye las dos versiones.
- **Formularios:** el nombre del formulario y de los campos es el mismo en los dos idiomas (Netlify Forms los agrupa); un campo oculto `idioma` dice desde qué versión se escribió.
- **Legal:** las versiones inglesas avisan de que, en caso de discrepancia, prevalece la española.
- **404:** Netlify sirve `/en/404/` para las direcciones inexistentes bajo `/en/`.

**Añadir un texto nuevo a la interfaz:** añadirlo en `es` y en `en` de `ui.ts` (si falta en uno, TypeScript y `npm test` avisan).

## Puesta en marcha

**Requisitos:** Node.js 24 o superior y npm.

```bash
cd web
npm install
cp .env.example .env   # opcional
npm run dev            # http://localhost:4321
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Valida el contenido y genera la web en `web/dist/` |
| `npm run preview` | Sirve localmente la versión generada |
| `npm test` | Ejecuta las pruebas |

## Variables de entorno

| Variable | Valores | Efecto |
| --- | --- | --- |
| `PUBLIC_INDEXAR` | `false` (por defecto) · `true` | Con `true`: quita el `noindex`, abre `robots.txt`, añade la URL canónica y oculta los testimonios de ejemplo. Activar solo el día del lanzamiento. |
| `PUBLIC_UMAMI_ID` | ID del sitio en Umami | Activa la analítica. Vacía = sin analítica. |
| `SANITY_PROJECT_ID` | `7f9scjjo` (en `netlify.toml`) | La web lee el contenido de Sanity. Vacía = usa los archivos de `web/src/data/`. |
| `SANITY_DATASET` | `production` (por defecto) | Dataset de Sanity que se lee. |

## Gestión del contenido

| Quiero… | Dónde |
| --- | --- |
| Cambiar textos, eslogan o el número de WhatsApp | `web/src/data/site.json` |
| Cambiar precios o condiciones | `web/src/data/planes.json` |
| Añadir una receta | Copiar un archivo de `web/src/data/recetas/` y editarlo; su traducción va en `recetas/en/` con el mismo nombre |
| Cambiar un texto en inglés | `web/src/data/en/*.json`, el bloque `"en"` del `.json` correspondiente o `web/src/i18n/ui.ts` (ver [Idiomas](#idiomas-español-e-inglés)) |
| Añadir un recurso gratuito | Subir el PDF a `web/public/recursos/` y crear su `.json` con `"acceso": "gratis"` |
| Añadir un recurso de pago | Crear su `.json` con `"acceso": "pago"` y `"precio"` |
| Anunciar una edición de Move Space | Editar o crear un `.json` en `web/src/data/move-space/` |
| Publicar un testimonio | Crear su `.json` con `"autorizado": true` (solo con autorización por escrito) |

> **Ya no se edita aquí:** la web publicada lee el contenido de Sanity, así que todo lo anterior se hace desde su panel, https://paularomero.sanity.studio (ver `studio/README.md`). Los archivos de `web/src/data/` solo cuentan para compilar sin `SANITY_PROJECT_ID`. El menú de navegación (`nav` de `site.json`) y los textos de la interfaz (`web/src/i18n/ui.ts`) siguen en el código.

## Identidad visual

**Paleta oficial** (manual de identidad de Cast Out The Evil Studio):

| Color | HEX | Uso |
| --- | --- | --- |
| Tinta | `#1E0A02` | Textos, botones y bloques oscuros |
| Salvia | `#C3D19D` | Fondos, etiquetas y la estrella (nunca como color de texto) |
| Blanco roto | `#FFFDF8` | Texto sobre tinta y detalles claros |

**Derivados para accesibilidad**, definidos en `web/src/styles/base.css`: fondo `#FFFFFF`, crema `#F5F1E6`, salvia claro `#E7EBD4`, tinta suave `#5A4A42` y verde profundo `#4A5A28` para enlaces y foco. Sin tonos azules.

**Logotipos**: `web/public/brand/logo-completo.jpg` (versión completa) y `web/public/brand/monograma.png` (monograma transparente para la cabecera, generado a partir del JPEG original con fondo negro).

## Calidad: accesibilidad, SEO y rendimiento

- **Accesibilidad (WCAG 2.2 AA):** contraste verificado en todos los pares de color, navegación por teclado, foco visible, encabezados jerárquicos (un `h1` por página), formularios etiquetados y respeto a «reducir movimiento».
- **SEO:** título y descripción por página, URL canónica, Open Graph, sitemap, `robots.txt` controlado por entorno y datos estructurados (`ProfessionalService`, `FAQPage`, `Recipe`).
- **Rendimiento:** HTML estático, JavaScript solo donde hace falta (asistente, filtros, formularios y menú) y fuentes servidas desde la propia web con caché de un año.
- **Seguridad:** HTTPS de Netlify y cabeceras `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy` (en `netlify.toml`).
- **Pruebas:** Vitest para la lógica. Antes de cada entrega se comprueba el sitio completo a 390 y 1440 px: sin desbordes, sin enlaces internos rotos, con el asistente, los filtros y los formularios funcionando.

## Privacidad y analítica

- Ningún formulario pide datos de salud; el asistente no guarda respuestas.
- Analítica sin cookies (Umami), con estos eventos anónimos: `whatsapp_click` (con origen), `quiz_start`, `quiz_result`, `form_submit`, `move_space_signup`, `download`, `resource_request`, `cta_hero` y `cta_header`.
- La conversión final a cliente ocurre en WhatsApp y la registra Paula.

## Despliegue

1. Importar este repositorio en Netlify («Add new site» → «Import an existing project»). `netlify.toml` ya define la carpeta `web`, el comando de compilación, la carpeta `dist`, las cabeceras y Node 24.
2. En **Forms**, activar la detección de formularios (`contacto` y `move-space`) y la notificación por email.
3. Añadir `PUBLIC_UMAMI_ID` en las variables de entorno, si se usa analítica.
4. Conectar el dominio (`paularomeroalimentacion.es`, con `.com` redirigido) a nombre de Paula.
5. El día del lanzamiento: `PUBLIC_INDEXAR=true`, volver a desplegar y dar de alta el sitemap en Google Search Console.

Las vistas previas de ramas y pull requests nunca se indexan.

## Hoja de ruta

- [x] **F0:** propuesta y prototipo con tres direcciones de diseño
- [x] Elección de diseño: «Ritmo» con fondo blanco
- [ ] **F1:** web v1 (hecha en versión de revisión; falta el panel Sanity)
- [ ] **F2:** lanzamiento (dominio, Netlify, Search Console y formación a Paula)
- [ ] **F3:** mejoras según datos (newsletter con Brevo, nuevos recursos)

**Pendiente de Paula:** revisión de la traducción al inglés, logotipo en SVG o PNG transparente, licencia web de Kanile, fotografías propias, número de WhatsApp profesional, biografía y credenciales, condiciones comerciales definitivas, precios de los recursos de pago, fechas de Move Space y revisión de los textos legales.

## Créditos y licencias

- **Cliente y contenidos:** © Paula Romero Alimentación. Proyecto privado; todos los derechos reservados.
- **Identidad visual:** Cast Out The Evil Studio.
- **Tipografía Kanile:** © Say Studio, fuente comercial. Su uso en la web requiere una licencia que lo cubra, y los archivos de la fuente no deben publicarse en un repositorio público.
- **Inter:** SIL Open Font License, vía Fontsource.
