# Panel de edición (Sanity Studio)

Panel desde el que Paula editará el contenido de la web sin tocar código. Los esquemas reproducen los de `web/src/content.config.ts` y los datos de `web/src/data/`.

> **Estado:** proyecto `7f9scjjo` creado de momento en la cuenta del desarrollador, para pasarlo a Paula después (ver «Traspaso a Paula»). Contenido importado (español e inglés), panel publicado en https://paularomero.sanity.studio y la web ya lee de Sanity al compilarse (`web/src/sanity/`). El webhook «Netlify · publicar la web» (sanity.io/manage → API → Webhooks) relanza la compilación en Netlify cada vez que se publica, cambia o borra contenido; los borradores no la disparan. Tarda un par de minutos en verse en la web.

## Inglés

- **Recetas, recursos, Move Space, testimonios y textos legales:** cada ficha tiene un bloque plegado «Traducción al inglés». Una receta o un texto legal solo aparece en la web inglesa si su traducción tiene título y dirección web. En recursos, ediciones y testimonios, lo que se deja vacío se muestra en español.
- **Páginas, planes, preguntas frecuentes y ajustes:** cada uno tiene dos documentos, «Español» y «English». Los datos que no se traducen (contacto, precios, revisiones, compromiso y depósito) solo se editan en el español; en el inglés están ocultos.

## Qué puede editar Paula

| Menú | Tipo | Equivale a |
| --- | --- | --- |
| Recetas | colección | `recetas/*.md` (el cuerpo pasa a ser el campo «Consejo») |
| Recursos digitales | colección | `recursos/*.json` (el PDF se sube al panel) |
| Ediciones de Move Space | colección | `move-space/*.json` |
| Testimonios | colección | `testimonios/*.json` |
| Planes y precios | documento único | `planes.json` (Rutina, Esencial y Completo son fijos) |
| Preguntas frecuentes | documento único | `faq.json` |
| Páginas → Inicio, Sobre mí, Asesoramiento, Move Space | documentos únicos | Las secciones correspondientes de `site.json` |
| Textos legales | colección | `legal/*.md` (texto con formato y tablas) |
| Ajustes generales | documento único | Marca, SEO y contacto de `site.json` |

El **menú de navegación** (`nav` de `site.json`) se queda en el código, porque sus enlaces dependen de las rutas de la web.

## Fotos

Cada hueco «Foto propia» de la web se rellena subiendo la foto en Sanity. Mientras un hueco no tenga foto, la web sigue mostrando el marcador.

| Hueco | Dónde se sube |
| --- | --- |
| Portada: foto en acción, cocina y retrato de la sección «Sobre mí» | Páginas › Inicio › Español |
| Página «Sobre mí»: retrato, piscina y equipo | Páginas › Sobre mí › Español |
| Captura de Stenfit | Páginas › Asesoramiento › Español |
| Galería de Move Space (de tres en tres) | Páginas › Move Space › Español |
| Foto de cada receta | Recetas › la receta |

- Las fotos se suben solo en el documento en español; la versión inglesa usa las mismas.
- Con el botón del punto de mira se marca la parte importante (la cara, el plato) y la web la mantiene a la vista al recortar.
- «Descripción de la foto» y «Descripción en inglés» son el texto alternativo para lectores de pantalla y Google.
- La web pide cada foto al CDN de Sanity en el tamaño justo y en WebP o AVIF, así que se puede subir la original sin reducirla.

## Uso

```bash
cd studio
npm install
cp .env.example .env     # y poner el id del proyecto de Paula
npm run dev              # http://localhost:3333
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Panel en local |
| `npm run validar` | Comprueba que los esquemas son correctos |
| `npm run build` | Compila el panel |
| `npm run deploy` | Publica el panel en `https://paularomero.sanity.studio` |
| `npm run migracion` | Genera `migracion/contenido.ndjson` a partir de `web/src/data/` |

> **Cuidado:** una vez que Paula edite en el panel, no vuelvas a importar con `--replace`: sobrescribiría sus cambios con los archivos de `web/src/data/`.

## Traspaso a Paula

El proyecto conserva su id, contenido, panel y webhook al cambiar de dueño, así que la web no se toca.

1. Paula crea su cuenta en [sanity.io](https://www.sanity.io), siempre con el mismo método de acceso: Google, GitHub y email cuentan como cuentas distintas.
2. Una de dos:
   - en [sanity.io/manage](https://www.sanity.io/manage), en el proyecto, abre *Settings → Transfer project* y elige la organización de Paula;
   - o invítala como administradora de la organización actual y sal tú después.

## Puesta en marcha desde cero (si hiciera falta otro proyecto)

1. Paula crea la cuenta y un proyecto en [sanity.io/manage](https://www.sanity.io/manage) (plan gratuito, dataset `production`) y te invita como administrador.
2. Pon el id del proyecto en `studio/.env`.
3. `npx sanity login`
4. Importa el contenido actual:
   ```bash
   npm run migracion
   npx sanity datasets import migracion/contenido.ndjson production --replace
   npx sanity documents validate -y
   ```
   Los ids son fijos, así que repetir la importación con `--replace` sobrescribe en lugar de duplicar.
5. `npm run deploy` para publicar el panel.
6. En **API → CORS origins**, añadir la dirección de la web y la de Netlify.

Después: poner el id del proyecto en `SANITY_PROJECT_ID` de `netlify.toml` y crear en Netlify un *build hook* y en Sanity el webhook que lo llama (solo documentos publicados).
