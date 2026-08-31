# Bryan Bonilla — Portfolio

Portafolio personal construido con **Next.js 14 (App Router) + TypeScript + Tailwind CSS**, con una temática de *One Piece* explícita pero ejecutada de forma minimalista y profesional: pensada para que un reclutador la lea en 30 segundos y quede memorable, no para verse como fan-art.

## Concepto de diseño

- **Paleta oscura (default)**: tinta abisal (`#0B141D`) como base, oro de doblón (`#C79A44`) como acento principal, rojo lacre (`#8F3A32`) como acento secundario muy comedido.
- **Paleta clara**: velas/off-white (`#FEFEFE`) como base, rojo terracota (`#C8472C`, el chaleco de Luffy / el logo de la saga) como acento principal, azul océano (`#105EDD`) como acento secundario, amarillo del sombrero de paja (`#F8DE3C`) como detalle puntual, y marrón cuero (`#412A1E`) para el texto de encabezados.
- **Tipografía**: `Cinzel` (display, grabado tipo mapa/sello) para títulos, `Inter` para todo el texto de lectura, `JetBrains Mono` para etiquetas, fechas y "coordenadas" (el detalle de bitácora de viaje).
- **Elemento firma**: una "columna de ruta" (route spine) a la izquierda de cada sección, con un punto de "waypoint" y una coordenada inventada — la estructura de bitácora de navegación que conecta Hero → Log Book → Arsenal → Treasures → Honors → Contact.
- Todos los íconos temáticos (Jolly Roger, brújula Log Pose, caracol Den Den Mushi) son SVG originales dibujados para este proyecto — no son artwork con derechos de autor de la franquicia.

## Cómo correrlo en local

```bash
npm install
cp .env.example .env.local   
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # build de producción
npm run start   # sirve el build de producción
npm run lint    # ESLint
```

## Estructura

```
app/
  layout.tsx      # fuentes (auto-hospedadas) + script de tema (anti-flash) + Providers + metadata SEO
  page.tsx        # async: hace fetch de GitHub stats server-side, ensambla todas las secciones
  not-found.tsx   # página 404 temática, bilingüe
  globals.css     # variables CSS de tema (dark/light), foco de teclado, prefers-reduced-motion
  icon.svg        # favicon
  api/
    contact/route.ts # POST: valida, aplica honeypot + rate limit, manda el correo con Resend
components/
  Providers.tsx       # LanguageProvider + MotionConfig, montado una vez en app/layout.tsx
  Nav.tsx             # barra "Log Pose" (incluye ThemeToggle y LanguageToggle)
  ThemeToggle.tsx     # botón sol/luna para cambiar de tema, persiste en localStorage
  LanguageToggle.tsx  # botón EN/ES, persiste en localStorage
  Hero.tsx
  Waypoint.tsx        # wrapper de sección (columna de ruta + encabezado + ícono opcional)
  LogBookSection.tsx  # About + experiencia como carteles "WANTED"; ícono: brújula Log Pose
  ArsenalSection.tsx  # skills agrupadas, hover revela ícono; ícono: cañón que dispara
  TreasuresSection.tsx# monta el grid de frutas del diablo; ícono: cofre que abre/cierra
  DevilFruitGrid.tsx  # proyectos como "frutas del diablo" + modal de detalle (Motion)
  HonorsSection.tsx   # barco temblando -> clic -> ola revela educación/logros
  ContactSection.tsx  # Den Den Mushi -> "contestar" revela contacto + GitHubPanel + ContactForm
  GitHubPanel.tsx     # muestra stats de GitHub recibidas por props (o mensaje si vienen null)
  ContactForm.tsx     # formulario real: nombre/correo/mensaje -> POST a /api/contact
  Footer.tsx
  icons.tsx           # SVG originales (Jolly Roger, brújula, caracol, silueta wanted, fruta del diablo, barco, cañón, cofre)
  Reveal.tsx          # fade-up al hacer scroll (respeta prefers-reduced-motion)
  CopyButton.tsx      # copiar email al portapapeles
lib/
  i18n/
    types.ts      # forma compartida del contenido (Content, Project, LogEntry, ...)
    en.ts         # contenido en inglés
    es.ts         # contenido en español
    index.ts      # exporta { translations, ...types }
  github.ts       # fetch server-side a la API de GitHub, cacheado 1h, null si falla
  LanguageContext.tsx # contexto de React: { locale, setLocale, t }, persiste en localStorage
  useInView.ts    # hook de IntersectionObserver de dos vías (entra/sale), para los íconos de waypoint
  techIcons.tsx   # mapa "nombre de tecnología" → ícono (react-icons / lucide)
  themeScript.ts  # script inyectado en <head> para fijar el tema antes del hidratado
  waveClip.ts     # los dos polígonos clip-path (cerrado/abierto) que comparten Honors y Contact
declarations.d.ts # declara los módulos *.css y @fontsource/* para el editor/TS
.env.example      # variables de entorno necesarias (RESEND_API_KEY, GITHUB_TOKEN opcional)
playwright.config.ts # config de Playwright (levanta el sitio solo antes de correr pruebas)
tests/
  homepage.spec.ts
  theme-and-language.spec.ts
  devil-fruit-modal.spec.ts
  contact-form.spec.ts
.github/workflows/ci.yml # lint + typecheck + Playwright + chequeo de build de Docker
Dockerfile        # build multi-stage con output: standalone
.dockerignore
```

## Editar el contenido

Todo el texto (nombre, experiencia, skills, proyectos, educación, contacto, y toda la microcopy de la interfaz) vive en **`lib/i18n/en.ts`** y **`lib/i18n/es.ts`** — un archivo por idioma, misma forma exacta en ambos (ver `lib/i18n/types.ts`, que define esa forma compartida; si falta traducir un campo en un idioma, TypeScript lo marca como error). No es necesario tocar los componentes para actualizar contenido — basta con editar esos dos archivos.

Pendientes conocidos:

- **Links de proyectos**: no hay URLs asignadas a PetMatch ni al repo de Catálogo+IA todavía. En cuanto se agregue algo como `links: [{ label: "Ver repo", href: "https://github.com/..." }]` al proyecto correspondiente (en **ambos** `en.ts` y `es.ts`), el botón aparece solo en la tarjeta — no requiere tocar ningún componente.
- **`metadataBase`** en `app/layout.tsx` tiene un dominio placeholder (`https://bryanbonilla.dev`). Debe actualizarse por el dominio real una vez desplegado, para que las imágenes de Open Graph se generen bien.
- El favicon (`app/icon.svg`) es un sello simplificado del emblema — puede reemplazarse si se quiere algo distinto.

## Idioma (EN/ES)

El toggle "EN / ES" vive en la barra de navegación, junto al de tema. Cómo funciona:

- `lib/i18n/` contiene el contenido bilingüe completo (ver arriba). `lib/LanguageContext.tsx` expone un contexto de React con `{ locale, setLocale, t }`, donde `t` ya es el objeto de contenido resuelto para el idioma activo — cualquier componente que necesite texto llama a `useLanguage()` y lee de `t` directamente (por ejemplo `t.hero.ctaPrimary`, `t.treasures`, `t.ui.copy`).
- El servidor siempre renderiza en **inglés** por default (no hay forma de leer `localStorage` durante el render en el servidor sin una capa extra de cookies/middleware, que no se agregó para no sobre-complicar un sitio personal). Si el visitante ya había elegido español antes, el cambio ocurre justo después de hidratar la página — un único cambio, no un parpadeo constante. Un visitante nuevo no nota nada raro, porque no tiene preferencia guardada todavía.
- La preferencia se guarda en `localStorage` bajo la key `locale`.
- Los nombres de tecnologías (`React`, `AWS Lambda`, etc.) y los datos de contacto (email, links) son iguales en ambos idiomas a propósito — solo el texto narrativo y la microcopy de interfaz están traducidos.

## Personalizar colores / tipografía

- Colores: los valores reales viven en `app/globals.css` (variables CSS, ver sección de abajo). `tailwind.config.ts` solo define los *nombres* de las clases (`ink`, `parchment`, `gold`, `seal`, `foam`, `mist`, `flag`) y los apunta a esas variables — normalmente no hace falta tocarlo.
- Tipografías: están auto-hospedadas vía `@fontsource` (sin dependencia de red en runtime). Para cambiar de fuente, instalar el paquete `@fontsource/...` correspondiente, actualizar los imports en `app/layout.tsx` y los nombres en `tailwind.config.ts` → `theme.extend.fontFamily`.

## Modo claro / oscuro

El toggle (ícono de sol/luna) vive en la barra de navegación, junto a los links. Funciona así:

- Todos los colores del sitio (`ink`, `gold`, `seal`, `foam`, `mist`, etc.) están definidos como variables CSS en `app/globals.css`: los valores de **modo oscuro** viven en `:root` y los de **modo claro** en `[data-theme="light"]`. Ningún componente sabe en qué tema está — solo usan clases como `bg-ink` o `text-gold`, y el valor real lo decide el atributo `data-theme` del `<html>`.
- `lib/themeScript.ts` se inyecta como `<script>` en el `<head>` (ver `app/layout.tsx`) y corre **antes** de que React hidrate la página, así que fija el tema correcto (guardado en `localStorage`, o si no hay nada guardado, según la preferencia del sistema operativo) sin parpadeo. (Nota: este truco funciona porque el tema solo cambia *CSS*; el idioma cambia *texto*, que el servidor no puede adivinar sin cookies, por eso el mecanismo es distinto — ver la sección de arriba.)
- `components/ThemeToggle.tsx` cambia el atributo `data-theme` y guarda la preferencia en `localStorage`.

Para ajustar cualquiera de las dos paletas, basta con editar los valores `R G B` (sin comas) dentro de `:root` o `[data-theme="light"]` en `app/globals.css` — no hace falta tocar `tailwind.config.ts` ni ningún componente.

## Símbolos animados por Waypoint

Log Book, Arsenal y Treasures tienen su propio ícono en la columna de ruta (en vez del punto dorado genérico), cada uno reaccionando a si esa sección está en pantalla — usan **`lib/useInView.ts`**, un hook con `IntersectionObserver` que, a diferencia de `Reveal`, se aplica en ambas direcciones (entra Y sale), no solo una vez:

- **La Bitácora**: una brújula Log Pose que gira lentamente mientras la sección está a la vista, y se detiene al salir.
- **El Arsenal**: un cañón que dispara una bala cada vez que la sección *entra* a la vista (puede dispararse de nuevo si el visitante sale y vuelve a entrar).
- **Tesoros Registrados**: un cofre cuya tapa se abre (con un pequeño brillo adentro) mientras la sección está visible, y se cierra al salir — esta animación es un `transition` de CSS normal sobre la propiedad `transform` del SVG, no usa Motion, por simplicidad.

Honors y Contact no tienen ícono de waypoint propio a propósito — ya tienen su barco y su caracol como elemento interactivo dentro del contenido.

## Página 404

`app/not-found.tsx` reemplaza la página 404 genérica de Next.js con una versión temática ("Fuera del Mapa" / "Off the Charts"), también bilingüe.

## Íconos por tecnología (Arsenal)

Cada pill en "The Arsenal" revela el logo de la tecnología correspondiente al pasar el mouse (usa `react-icons` para logos de marca — React, TypeScript, Docker, PostgreSQL, etc. — y `lucide-react` como respaldo genérico para conceptos sin logo oficial, como SOLID o Microservices).

El mapeo vive en **`lib/techIcons.tsx`**: es un objeto `{ "Nombre exacto en lib/data.ts": ÍconoComponente }`. Si se agrega una tecnología nueva a `lib/data.ts` y se quiere que también tenga ícono, solo hace falta añadir la entrada correspondiente ahí — conviene revisar primero si `react-icons/si` (Simple Icons) ya trae el logo que se busca.

> Nota: `react-icons` no incluye logos de AWS ni de Playwright en su set de Simple Icons (algunas marcas piden no incluir su logo ahí), así que esos usan un ícono de respaldo (`FaAws` de FontAwesome, y un ícono genérico de tubo de ensayo para Playwright).

## Carteles de "Wanted" (Log Book)

Cada experiencia laboral se renderiza como un cartel de "se busca" pirata: papel envejecido (`bg-parchment`), borde doble, "clavos" en las esquinas superiores, ligera inclinación aleatoria (pero determinista — nada de `Math.random()`, que rompería la hidratación de Next.js) y se endereza al pasar el mouse. El marco es puro Tailwind, sin animación JS.

- El texto del cartel usa un color de tinta fijo (`text-poster-ink`) que **no cambia** entre modo claro/oscuro — el papel siempre es claro en ambos temas, así que el texto siempre necesita ser oscuro.
- No hay foto real: el espacio de "retrato" usa una silueta genérica (`WantedSilhouette` en `icons.tsx`).
- Para agregar más inclinaciones o ajustar el ángulo, se edita el array `TILT_CLASSES` en `LogBookSection.tsx` — tienen que ser clases completas y literales (no una plantilla de texto armada en tiempo de ejecución), porque Tailwind necesita verlas escritas tal cual en el código para generarlas.

## Frutas del Diablo + modal (Treasures)

Cada proyecto es una "fruta del diablo" (ícono original, no una reproducción de ninguna fruta canónica de la serie) que al hacer clic abre un modal con el detalle completo. Vive todo en **`components/DevilFruitGrid.tsx`** (client component) — `TreasuresSection.tsx` solo lo monta dentro del `Waypoint`.

- El ícono de la tarjeta y el del modal comparten un `layoutId` de Motion, así que la fruta literalmente "crece" de la tarjeta al modal en vez de solo aparecer — es la transición de layout compartido de Motion, no algo hecho a mano con keyframes. También gira 360° mientras crece (un `animate={{ rotate: 360 }}` con su propia transición, independiente de la del layout).
- El proyecto marcado como confidencial (`locked: true` en `lib/data.ts`) se ve envuelto en una cadena dibujada a mano (mismo ícono, con `locked` activado) y el modal muestra una nota de "sellado por NDA" en vez del detalle completo.
- El modal cierra con Escape, con clic en el fondo, o con el botón ×; bloquea el scroll del body mientras está abierto, mueve el foco al botón de cerrar al abrir, y lo regresa a la tarjeta que lo abrió al cerrar.
- Los colores/epítetos de cada fruta están en el objeto `FRUIT_STYLE` dentro de `DevilFruitGrid.tsx`, indexado por `project.id` — no fue necesario tocar `lib/data.ts` para esto.

## El barco (Marks of the Voyage) y el Den Den Mushi (Contact)

Ambas secciones siguen el mismo patrón interactivo: un elemento que **tiembla periódicamente** para invitar al clic, y al hacer clic el contenido real **sube como una ola** (un `clip-path` con borde superior ondulado, animado con Motion) mientras el barco/caracol se hace a un lado.

- El "temblor" es un `animate` con un array de keyframes de `x`/`rotate` que se repite cada ~3s con una pausa (`repeatDelay`) — no es una vibración constante, es un "escalofrío" ocasional.
- La ola de revelado vive en **`lib/waveClip.ts`** (`WAVE_CLOSED` / `WAVE_OPEN` / `WAVE_TRANSITION`), compartida entre `HonorsSection.tsx` y `ContactSection.tsx`. Son dos polígonos de `clip-path` con el mismo número de puntos (requisito para que el navegador pueda interpolar entre ellos) — para una ola más pronunciada, se ajustan los porcentajes de altura ahí.
- El acomodo del barco/caracol a un lado usa el prop `layout` de Motion: las posiciones no se calculan a mano, Motion detecta el cambio de ancho (Tailwind) y anima la transición solo.
- **Nota de derechos de autor**: la referencia original correspondía específicamente al *Thousand Sunny* (con su cabeza de león característica) — un diseño de vehículo/personaje bastante reconocible de la franquicia. En vez de recrearlo, se diseñó un **barco pirata original** (`VoyageShip` en `icons.tsx`) con su propia figura de proa (un pergamino/ola tallada, no un león) que mantiene el mismo espíritu "barquito de sticker" sin reproducir un diseño específico con derechos de autor.
- El Den Den Mushi usa el ícono `SnailReceiver` ya existente; el globo de diálogo con "Purururu... purururu... cha-lin~" es un div posicionado encima, con un pulso de opacidad para que se sienta "sonando".

### Providers

`reducedMotion="user"` se configura **una sola vez**, globalmente, en `components/Providers.tsx` (junto con `LanguageProvider`, montado desde `app/layout.tsx`) — cualquier componente nuevo que use Motion en el futuro hereda el soporte de accesibilidad automáticamente, sin tener que repetirlo.

### ¿Por qué Motion (Framer Motion) y no GSAP?

Ambas son opciones sólidas y, a la fecha, **GSAP es 100% gratis** (incluyendo todos los plugins que antes eran de pago) desde que Webflow lo adquirió en 2025 — así que la licencia ya no es un factor. La diferencia es de ajuste con el proyecto:

- **Motion** es nativo de React: `AnimatePresence` maneja solas las animaciones de salida cuando un componente se desmonta (justo lo que necesita un modal), y `layoutId` da la transición de "elemento compartido" (tarjeta → modal) casi gratis, sin cálculos manuales de posición.
- **GSAP** brilla más en timelines complejos, animación de SVG (morphing), efectos ligados al scroll con `ScrollTrigger`, o canvas — cosas que este sitio no necesita todavía.

Para un timeline de scroll más elaborado en el Log Book más adelante, GSAP + `ScrollTrigger` sería buena opción — y ya no tiene costo. Por ahora, para "una tarjeta que se convierte en un modal", Motion es menos código y menos fricción.

## Formulario de contacto (envío real por Resend)

Dentro de la sección de Contact, después de los links directos, hay un formulario real (nombre, correo, mensaje) que sí manda el correo — no es un `mailto:`.

**Cómo está armado:**
- `components/ContactForm.tsx` — el formulario (client component). Maneja sus propios estados (`idle` / `sending` / `success` / `error`) y hace `fetch("/api/contact", { method: "POST", ... })`.
- `app/api/contact/route.ts` — el Route Handler que recibe el POST, valida todo *otra vez en el servidor* (nunca hay que confiar solo en la validación del navegador), y manda el correo con el SDK de Resend.
- El correo llega a `bryanbona0406@gmail.com` (tomado de `lib/i18n/en.ts`, ya que el email es el mismo en ambos idiomas), con `replyTo` puesto al correo de quien escribió — se puede responder directo desde la bandeja de entrada.

**Para que funcione, se necesita:**
1. Crear una cuenta gratis en [resend.com](https://resend.com).
2. Verificar el correo con el que se registra la cuenta (o un dominio propio, para mandar desde `contacto@tudominio.com` en vez de la dirección de pruebas `onboarding@resend.dev`).
3. Generar un API key y ponerlo en `RESEND_API_KEY` — en `.env.local` para desarrollo local, y en las variables de entorno del proyecto en Vercel para producción.

> **Límite del plan gratis de Resend sin dominio verificado**: solo se puede *mandar* correos hacia la dirección con la que se registró la cuenta en Resend. Con `bryanbona0406@gmail.com` como correo de registro, todo funciona tal como está. Al verificar un dominio propio más adelante, se puede mandar a cualquier destinatario.

**Protección básica anti-spam** (ambas cosas son "mejor que nada", no garantías absolutas — para algo más sólido más adelante, Upstash Redis + `@upstash/ratelimit` es la opción estándar):
- **Honeypot**: un campo oculto (`company`) que un usuario real nunca llena ni ve, ni con lector de pantalla (`aria-hidden` + `display:none`). Si llega lleno, el servidor finge éxito y no manda nada — así el bot no aprende que fue bloqueado.
- **Rate limit en memoria**: máximo 3 envíos cada 10 minutos por IP. Ojo: como vive en memoria del proceso, en Vercel se puede resetear si la función serverless tiene un "cold start" — es una primera barrera barata, no una garantía.

El endpoint completo fue probado en local (validación de email, honeypot, mensaje corto, y el rate limit) — los cuatro casos responden como se espera.

## GitHub stats en vivo

El panel dentro de Contact (`components/GitHubPanel.tsx`) muestra datos reales del perfil de GitHub configurado: repos públicos, seguidores, lenguajes más usados (contados sobre los repos no-fork) y los 3 repos con más estrellas (o más recientes si hay empate en estrellas).

- `lib/github.ts` hace el fetch server-side, cacheado **una hora** (`next: { revalidate: 3600 }`) — así el sitio nunca depende de que el navegador del visitante llame a GitHub, y el límite de la API (60 solicitudes/hora sin autenticación) es más que suficiente para un sitio personal, sin importar cuánto tráfico tenga.
- `app/page.tsx` es un Server Component `async` que llama a `getGitHubStats()` y le pasa el resultado a `<ContactSection>` por props.
- Si GitHub no responde (límite de solicitudes agotado, sin internet, lo que sea), la función regresa `null` y `GitHubPanel` muestra un mensaje discreto en vez de romper la página — este comportamiento fue verificado en la práctica: el entorno de construcción ya había agotado el límite de solicitudes sin autenticar al momento de construir esto, así que el *build* real terminó ejercitando exactamente esa ruta de error, no solo en teoría.
- Opcional: para un límite más alto, se puede poner un [token clásico sin permisos](https://github.com/settings/tokens) en `GITHUB_TOKEN` — no es necesario para que funcione.

## Testing (Playwright)

```bash
npx playwright install --with-deps chromium   # una sola vez
npm run test:e2e        # corre toda la suite (compila y levanta el sitio solo)
npm run test:e2e:ui     # modo interactivo, para ir viendo cada paso
```

`playwright.config.ts` arranca un build de producción y lo levanta en `:3000` antes de correr las pruebas (`webServer`), así que `npm run test:e2e` funciona solo, sin pasos previos.

Las pruebas viven en `tests/` y cubren, a propósito, las partes más "vivas" del sitio — no solo que la página cargue:

- **`homepage.spec.ts`** — título correcto, el nombre aparece en el `<h1>`, los links del nav saltan a la sección correcta.
- **`theme-and-language.spec.ts`** — el toggle de tema cambia `data-theme` de ida y vuelta; el toggle de idioma cambia el contenido visible (EN ↔ ES).
- **`devil-fruit-modal.spec.ts`** — clic en una fruta abre el modal (`role="dialog"`), Escape lo cierra.
- **`contact-form.spec.ts`** — dos cosas separadas, a propósito:
  - El flujo de éxito en la UI usa `page.route()` para **interceptar** la llamada a `/api/contact` y simular una respuesta exitosa — nunca toca el servidor real ni Resend, así que no necesita `RESEND_API_KEY` y jamás manda un correo real durante las pruebas.
  - Las pruebas de validación (email inválido, mensaje muy corto, honeypot) sí le pegan al servidor real, pero solo ejercitan las rutas que responden *antes* de tocar Resend — igual, cero correos reales, cero necesidad del API key. Cada una manda un `x-forwarded-for` distinto para no compartir el rate-limit del endpoint entre sí.

La suite de Playwright no pudo ejecutarse en el entorno donde se construyó este proyecto, por una restricción de red del sandbox que impidió instalar los navegadores — sí se verificó que todo tipa y compila correctamente (`tsc --noEmit`, `next build`, `next lint`, los tres limpios con los archivos de prueba incluidos). Se recomienda correr `npm run test:e2e` en un entorno con acceso completo para confirmar.

## CI/CD (GitHub Actions)

`.github/workflows/ci.yml` corre en cada push y PR a `main`, con dos jobs en paralelo:

1. **`test`** — `npm ci` → lint → `tsc --noEmit` → instala Chromium → corre la suite de Playwright (que de paso hace el build de producción, ver arriba) → sube el reporte HTML como artefacto del run (útil para ver *qué* falló sin tener que reproducirlo local).
2. **`docker`** — corre `docker build .` nada más, para asegurar que el Dockerfile no se rompa con el tiempo. No hace push a ningún registro — Vercel sigue siendo lo que realmente está desplegado; este job es solo para mantener el Dockerfile honesto.

## Docker

```bash
docker build -t bryan-portfolio .
docker run -p 3000:3000 --env-file .env.local bryan-portfolio
```

El `Dockerfile` es un build multi-stage apoyado en `output: "standalone"` de Next.js (ya activado en `next.config.js`): la imagen final de `runner` solo lleva el servidor standalone + los estáticos que ese modo no empaqueta por su cuenta (`.next/static`, `public/`) + un `node_modules` ya podado — nada de código fuente ni del `node_modules` completo de desarrollo. Corre como usuario no-root (`nextjs`, uid 1001).

`RESEND_API_KEY` no hace falta en build time (el Dockerfile no la necesita para compilar) — solo en runtime, cuando de verdad llega una petición al formulario. Se pasa con `-e RESEND_API_KEY=...` o `--env-file`.

> El comando `docker build` no pudo ejecutarse en el entorno donde se construyó este proyecto, por no contar con Docker instalado ahí — se recomienda correrlo en un entorno con Docker disponible para confirmar. El patrón multi-stage + `output: standalone` es el que documenta Next.js oficialmente para este caso, así que la estructura debería ser sólida, pero conviene verificarlo con un build real.

## Accesibilidad y rendimiento

- Foco de teclado siempre visible (`:focus-visible`).
- Respeta `prefers-reduced-motion` (desactiva animaciones/transiciones).
- Fuentes auto-hospedadas: sin llamadas externas a Google Fonts, ni en build ni en runtime.
- Sin dependencias pesadas de animación; solo un `IntersectionObserver` ligero para el fade-up al hacer scroll.