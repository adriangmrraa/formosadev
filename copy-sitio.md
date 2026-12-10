# Copy del Sitio Web — Formosa.dev

> **Idioma:** Espanol (Argentina)
> **Tono:** Profesional pero accesible. Calido pero no informal. Sin falsa urgencia ni marketing agresivo.
> **Uso:** Texto listo para copiar y pegar en cada seccion del sitio web.

---

## HEAD / META

```html
<title>Formosa.dev — Comunidad Tech del Norte Argentino</title>
<meta name="description" content="Formosa.dev es el punto de encuentro del talento tech del norte argentino. Comunidad abierta de desarrolladores, emprendedores y estudiantes de tecnologia." />
<meta property="og:title" content="Formosa.dev — Comunidad Tech del Norte Argentino" />
<meta property="og:description" content="El punto de encuentro del talento tech del norte argentino. Unite gratis." />
<meta property="og:image" content="/og-image.png" />
```

---

## NAVBAR

```
[Logo: Formosa.dev]  [WhatsApp] [Eventos] [Recursos] [Blog] [Contacto]
```

---

## SECTION 1: HERO

### Titulo principal

```html
<h1>Formosa.dev</h1>
```

### Tagline

```html
<p class="tagline">
  El punto de encuentro del talento tech del norte argentino.
</p>
```

### Descripcion secundaria

```html
<p class="description">
  Una comunidad abierta de desarrolladores, disenadores, emprendedores y estudiantes
  de tecnologia. Con sede en Formosa, conectando al NEA con el mundo.
</p>
```

### CTAs

```html
<a href="https://chat.whatsapp.com/..." class="btn-primary">
  Unite al grupo de WhatsApp
</a>

<a href="#eventos" class="btn-secondary">
  Proximo evento
</a>
```

### Barra de metricas

```html
<div class="metrics-bar">
  <div class="metric">
    <span class="metric-number">+200</span>
    <span class="metric-label">miembros en WhatsApp</span>
  </div>
  <div class="metric">
    <span class="metric-number">Mensuales</span>
    <span class="metric-label">eventos presenciales</span>
  </div>
  <div class="metric">
    <span class="metric-number">100%</span>
    <span class="metric-label">gratuito y abierto</span>
  </div>
</div>
```

---

## BLOQUE DESTACADO: LAPACHO LAB

- Etiqueta: Aprendizaje interactivo
- Título: Lapacho Lab
- Descripción: El laboratorio de Formosa.dev para aprender haciendo. Practicá inglés o español técnico con desafíos de programación y agentes de IA.
- CTA: Conocé Lapacho Lab
- Destino: https://aprendenglish.vercel.app/sobre-lapacho

## SECTION 2: QUE ES FORMOSA.DEV?

### Titulo

```html
<h2>Que es Formosa.dev?</h2>
```

### Cuerpo

```html
<p>
  Formosa.dev es una comunidad abierta de tecnologia, desarrollo, innovacion y
  emprendimiento digital con sede en Formosa Capital, Argentina.
</p>

<p>
  Nacimos para conectar al talento tech del norte argentino que esta disperso,
  subconectado y sin acceso a las mismas oportunidades que existen en Buenos Aires,
  Cordoba o Rosario. Porque creemos que el talento federal no deberia tener que
  mudarse para crecer.
</p>

<p>
  No somos una academia, no somos una consultora, no somos un hub de coworking.
  <strong>Somos el punto de encuentro</strong> —digital y fisico— de la gente que
  hace tecnologia en Formosa. Sin agenda oculta, sin humo, sin venderse.
</p>
```

### Tarjetas de pilares

```html
<div class="pillars-grid">
  <div class="pillar-card">
    <div class="pillar-icon">💬</div>
    <h3>Comunidad digital</h3>
    <p>Grupo de WhatsApp activo con discusiones tecnicas, dudas, anuncios y networking diario.</p>
  </div>

  <div class="pillar-card">
    <div class="pillar-icon">📅</div>
    <h3>Eventos presenciales</h3>
    <p>Meetups, talleres, hackathons y code jams en Formosa Capital. Networking real, caras visibles.</p>
  </div>

  <div class="pillar-card">
    <div class="pillar-icon">🧠</div>
    <h3>Conocimiento compartido</h3>
    <p>Charlas tecnicas, mentorias, code reviews, biblioteca de recursos y contenido curado.</p>
  </div>

  <div class="pillar-card">
    <div class="pillar-icon">🎁</div>
    <h3>Gratuito y abierto</h3>
    <p>Sin costo de membresia, sin cursos que vender, sin agenda comercial oculta. Solo comunidad.</p>
  </div>
</div>
```

---

## SECTION 3: BENEFICIOS DE SUMARSE

### Titulo

```html
<h2>Por que sumarte a Formosa.dev?</h2>
```

### Por perfil: Desarrolladores

```html
<div class="benefit-card" data-profile="developer">
  <h3>Para desarrolladores</h3>
  <ul>
    <li>✅ Una comunidad activa donde resolver dudas tecnicas, compartir logros y aprender de otros.</li>
    <li>✅ Contenido curado y relevante: arquitectura, buenas practicas, herramientas, tendencias.</li>
    <li>✅ Oportunidades laborales y de proyectos publicadas exclusivamente para miembros.</li>
    <li>✅ Eventos presenciales donde conocer en persona a otros devs de la provincia.</li>
  </ul>
</div>
```

### Por perfil: Estudiantes

```html
<div class="benefit-card" data-profile="student">
  <h3>Para estudiantes</h3>
  <ul>
    <li>✅ Acceso a profesionales en ejercicio que pueden orientar tu carrera.</li>
    <li>✅ Charlas y workshops pensados para quienes estan dando los primeros pasos.</li>
    <li>✅ Una red de contactos que acelera la insercion laboral.</li>
    <li>✅ Mentorias 1:1 con desarrolladores con experiencia.</li>
  </ul>
</div>
```

### Por perfil: Emprendedores Tech

```html
<div class="benefit-card" data-profile="entrepreneur">
  <h3>Para emprendedores tech</h3>
  <ul>
    <li>✅ Feedback tecnico real de una audiencia calificada.</li>
    <li>✅ Posibilidad de encontrar co-fundadores, colaboradores o early adopters.</li>
    <li>✅ Visibilidad dentro del ecosistema tech local.</li>
    <li>✅ Espacio para mostrar tu producto y recibir critica constructiva.</li>
  </ul>
</div>
```

### Por perfil: Empresas

```html
<div class="benefit-card" data-profile="company">
  <h3>Para empresas</h3>
  <ul>
    <li>✅ Un canal directo al talento tech de Formosa para publicar busquedas laborales.</li>
    <li>✅ Visibilidad de marca empleadora dentro de la comunidad.</li>
    <li>✅ Oportunidad de sponsorizar eventos y conectar con profesionales locales.</li>
    <li>✅ Identificacion temprana de talento para tu equipo.</li>
  </ul>
</div>
```

### CTA

```html
<a href="https://chat.whatsapp.com/..." class="btn-primary">
  💬 Unite al WhatsApp — es gratis
</a>
```

---

## SECTION 4: EVENTOS

### Titulo

```html
<h2>Eventos</h2>
<p>Los encuentros de la comunidad: lo que ya pasó y lo que viene.</p>
```

### Próximo evento confirmado

- **Meta Meetup | Agentes de IA, APIs y soluciones para empresas x Formosa.dev**
- Sábado 31 de octubre de 2026, de 16:00 a 20:00 h.
- Diario El Comercial — Hipólito Yrigoyen 58, Formosa Capital.
- Participación gratuita con inscripción previa en Luma.
- Página pública: `https://luma.com/k5a27ahf`
- Embed: `https://luma.com/embed/event/evt-6OyO6NIs8NAPFz8/simple`

El registro embebido debe conservar una altura de 450 px y un ancho responsivo, con
un máximo aproximado de 600 px en pantallas grandes para no ocupar más espacio del necesario.

### Propuesta de cowork recurrente (en conversación)

Formosa.dev está preparando una propuesta de actividad continua de cowork para
Formosa Capital. La idea está en conversación: **no hay fecha confirmada ni
registro publicado**. La sede propuesta es El Comercial; Formosa.dev organizaría
la actividad y El Comercial facilitaría el espacio.

- Estado visible: `Próximamente` / `Idea en conversación`.
- Frecuencia propuesta: segundo y último sábado de cada mes.
- Horario propuesto: 16 a 20 h.
- Dinámica: cowork con merienda, charlas breves, trabajo continuo en proyectos,
  muestras de avances y conversaciones sobre cómo construir y usar agentes.
- CTA permitido ahora: invitar a sumarse a la comunidad para recibir novedades.
- No presentar a El Comercial como colaborador confirmado ni inventar enlace de
  Luma; el logo enlaza únicamente a su home oficial.
- Pie obligatorio: `Propuesta de sede en conversación con El Comercial. La fecha
  y la agenda se anunciarán solo cuando estén confirmadas.`

### Evento pasado (con recap)

El Road to Colosseum X Formosa (3/10/2026, Pepe Club) ya se realizó: quedó como
primer evento pasado con galería de fotos y video recap en
`public/assets/eventos/road-to-colosseum/` (webp + h264 mp4 optimizados).
Cuando haya más de un evento pasado, la sección muestra un selector horizontal
de eventos (más reciente primero en `pastEvents`); cada uno con su propia ficha
y galería.

```html
<article class="past-event">
  <p class="event-kicker">Road to Colosseum · Superteam Argentina</p>
  <h3>Superteam Argentina Hackathon | Road to Colosseum X Formosa</h3>
  <p class="event-meta">Sábado 3 de octubre de 2026 · Pepe Club — 9 de Julio 629, Formosa Capital</p>
  <p class="event-description">
    La primera jornada presencial co-organizada por Formosa.dev: equipos
    trabajando en sus proyectos para el track argentino de Colosseum, la
    hackathon global de Solana.
  </p>
  <a href="https://luma.com/usz4536h">Ver la publicación del evento</a>
  <!-- galería masonry + lightbox + video recap -->
</article>
```

### Con evento activo

```html
<div class="event-card">
  <div class="event-info">
    <p class="event-kicker">Road to Colosseum · Superteam Argentina</p>
    <h3>Superteam Argentina Hackathon | Road to Colosseum X Formosa</h3>
    <p class="event-location">📍 Pepe Club — 9 de Julio 629, Formosa Capital</p>
    <p class="event-description">
      Formosa.dev co-organiza el encuentro presencial en Formosa Capital.
      Registrate en Luma para recibir la agenda, los enlaces a las sesiones y
      las novedades de la hackathon: workshop week online, mentorías para los
      equipos seleccionados y el track de Superteam Argentina en Colosseum.
    </p>
    <a href="https://luma.com/usz4536h" class="btn-event">Reservar lugar</a>
    <p class="event-note">Entrada gratuita con registro previo en Luma, sujeta a la capacidad del espacio.</p>
  </div>
  <iframe
    src="https://luma.com/embed/event/evt-umoVbiRegG4qFLO/simple"
    title="Registro al evento: Superteam Argentina Hackathon | Road to Colosseum X Formosa"
    loading="lazy"
    allow="fullscreen; payment"
  ></iframe>
</div>
```

> El copy se toma de la página pública del evento (`https://luma.com/usz4536h`).
> No publicar fechas, speakers ni capacidad que no estén verificados ahí.
> El embed va a ancho completo (sin `width`/`height` fijos) para no desbordar en mobile.


### Sin eventos (estado vacio)

```html
<div class="events-empty">
  <p>Todavia no tenemos eventos agendados.</p>
  <p>Seguinos en <a href="https://instagram.com/formosa.dev">Instagram</a> para enterarte cuando anunciemos el proximo.</p>
</div>
```

### Call for speakers

```html
<div class="call-for-speakers">
  <h3>Queres dar una charla?</h3>
  <p>Formosa.dev es de la comunidad y para la comunidad. Si tenes un tema tecnico que te apasiona, proponelo.</p>
  <a href="#contacto" class="btn-secondary">Proponer charla</a>
</div>
```

---

## SECTION 5: COMUNIDAD — WHATSAPP

### Titulo

```html
<h2>Sumate a la conversacion</h2>
```

### Cuerpo

```html
<p class="community-text">
  El corazon de Formosa.dev late en WhatsApp. Ahi es donde pasan las discusiones
  tecnicas, las oportunidades laborales, los anuncios de eventos y el dia a dia
  de la comunidad.
</p>

<p class="community-text">
  Sin spam, sin ruido, con respeto y ganas de compartir. Mas de 200 miembros ya
  estan adentro. Te esperamos.
</p>
```

### CTA principal

```html
<a href="https://chat.whatsapp.com/..." class="btn-whatsapp">
  💬 UNITE AL GRUPO DE WHATSAPP
</a>
```

### Codigo de conducta

```html
<p class="conduct-link">
  Al unirte aceptas nuestro
  <a href="/codigo-conducta">Codigo de Conducta</a>.
</p>
```

---

## SECTION 6: RECURSOS

### Titulo

```html
<h2>Recursos utiles</h2>
```

### Tarjetas

```html
<div class="resources-grid">
  <a href="https://github.com/formosa-dev" class="resource-card" target="_blank">
    <span class="resource-icon">🐙</span>
    <span class="resource-title">GitHub</span>
    <span class="resource-desc">Codigo abierto y proyectos colaborativos</span>
  </a>

  <a href="https://instagram.com/formosa.dev" class="resource-card" target="_blank">
    <span class="resource-icon">📸</span>
    <span class="resource-title">Instagram</span>
    <span class="resource-desc">Contenido visual, eventos, comunidad</span>
  </a>

  <a href="https://linkedin.com/company/formosa-dev" class="resource-card" target="_blank">
    <span class="resource-icon">💼</span>
    <span class="resource-title">LinkedIn</span>
    <span class="resource-desc">Contenido profesional, oportunidades laborales</span>
  </a>

  <a href="https://youtube.com/@formosa-dev" class="resource-card" target="_blank">
    <span class="resource-icon">▶️</span>
    <span class="resource-title">YouTube</span>
    <span class="resource-desc">Charlas grabadas y workshops (proximamente)</span>
  </a>

  <a href="/blog" class="resource-card">
    <span class="resource-icon">📝</span>
    <span class="resource-title">Blog</span>
    <span class="resource-desc">Articulos tecnicos y novedades</span>
  </a>

  <a href="/recursos" class="resource-card">
    <span class="resource-icon">📚</span>
    <span class="resource-title">Biblioteca</span>
    <span class="resource-desc">Links, herramientas y tutoriales recomendados</span>
  </a>
</div>
```

---

## SECTION 7: BLOG / NOVEDADES

### Titulo

```html
<h2>Novedades</h2>
```

### Con posts

```html
<div class="blog-list">
  <article class="blog-card">
    <img src="/blog/thumbnail-1.jpg" alt="Thumbnail del post" />
    <div class="blog-content">
      <span class="blog-date">15 Sep 2026</span>
      <span class="blog-category">Eventos</span>
      <h3>Anuncio de lanzamiento: Formosa.dev llega en Octubre</h3>
      <p>Confirmamos la fecha del evento de lanzamiento de la comunidad. Todos los detalles aca.</p>
      <a href="/blog/lanzamiento-octubre-2026">Leer mas →</a>
    </div>
  </article>

  <article class="blog-card">
    <img src="/blog/thumbnail-2.jpg" alt="Thumbnail del post" />
    <div class="blog-content">
      <span class="blog-date">1 Sep 2026</span>
      <span class="blog-category">Comunidad</span>
      <h3>Conoce al equipo detras de Formosa.dev</h3>
      <p>Las caras y las historias de quienes estan construyendo esta comunidad.</p>
      <a href="/blog/conoce-al-equipo">Leer mas →</a>
    </div>
  </article>
</div>
```

### Sin posts

```html
<div class="blog-empty">
  <p>Todavia no hay publicaciones.</p>
  <p>Seguinos en <a href="https://instagram.com/formosa.dev">Instagram</a> para no perderte nada.</p>
</div>
```

### CTA

```html
<a href="/blog" class="btn-secondary">Ver todas las novedades</a>
```

---

## SECTION 8: CONTACTO

### Titulo

```html
<h2>Contacto</h2>
```

### Cuerpo

```html
<p>
  Queres colaborar, proponer una charla, sponsorizar un evento o simplemente
  saludar? Escribinos por cualquiera de estos canales.
</p>
```

### Redes

```html
<div class="social-links">
  <a href="https://instagram.com/formosa.dev" class="social-icon" target="_blank">Instagram</a>
  <a href="https://linkedin.com/company/formosa-dev" class="social-icon" target="_blank">LinkedIn</a>
  <a href="https://chat.whatsapp.com/..." class="social-icon" target="_blank">WhatsApp</a>
</div>
```

### Formulario

```html
<form class="contact-form" action="https://formspree.io/f/..." method="POST">
  <label for="name">Nombre</label>
  <input type="text" id="name" name="name" placeholder="Tu nombre" required />

  <label for="email">Email</label>
  <input type="email" id="email" name="email" placeholder="tu@email.com" required />

  <label for="message">Mensaje</label>
  <textarea id="message" name="message" rows="5" placeholder="Contanos en que podemos ayudarte..." required></textarea>

  <button type="submit" class="btn-primary">Enviar mensaje</button>
</form>
```

### Email directo

```html
<p class="email-fallback">
  O escribinos directamente a
  <a href="mailto:hola@formosa.dev">hola@formosa.dev</a>
</p>
```

---

## FOOTER

```html
<footer class="site-footer">
  <div class="footer-brand">
    <img src="/logo-white.svg" alt="Formosa.dev" />
    <p>Comunidad tech del norte argentino.</p>
  </div>

  <div class="footer-links">
    <a href="#inicio">Inicio</a>
    <a href="/eventos">Eventos</a>
    <a href="/blog">Blog</a>
    <a href="/recursos">Recursos</a>
    <a href="/codigo-conducta">Codigo de Conducta</a>
  </div>

  <div class="footer-social">
    <a href="https://instagram.com/formosa.dev" target="_blank">Instagram</a>
    <a href="https://linkedin.com/company/formosa-dev" target="_blank">LinkedIn</a>
    <a href="https://github.com/formosa-dev" target="_blank">GitHub</a>
    <a href="https://youtube.com/@formosa-dev" target="_blank">YouTube</a>
  </div>

  <div class="footer-bottom">
    <p>&copy; 2026 Formosa.dev. Hecho con ❤️ desde Formosa, Argentina.</p>
    <p>Comunidad hermana de <a href="https://fusalabs.com">Fusa Labs</a>.</p>
  </div>
</footer>
```

---

## PAGINA: CODIGO DE CONDUCTA

### Titulo

```html
<h1>Codigo de Conducta</h1>
```

### Cuerpo

```html
<p>
  Formosa.dev se compromete a mantener un entorno seguro, inclusivo y respetuoso
  para todos sus miembros, independientemente de su nivel de experiencia, identidad
  de genero, orientacion sexual, discapacidad, apariencia fisica, raza, religion o
  cualquier otra caracteristica personal.
</p>

<h2>Comportamiento esperado</h2>
<ul>
  <li>Tratar a todos los miembros con respeto y dignidad.</li>
  <li>Utilizar un lenguaje inclusivo y acogedor.</li>
  <li>Aceptar criticas constructivas con apertura.</li>
  <li>Enfocarse en lo que es mejor para la comunidad.</li>
  <li>Mostrar empatia hacia otros miembros.</li>
</ul>

<h2>Comportamiento inaceptable</h2>
<ul>
  <li>Acoso, discriminacion o comentarios ofensivos de cualquier tipo.</li>
  <li>Spam, autopromocion no solicitada o mensajes comerciales no autorizados.</li>
  <li>Compartir informacion privada de otros miembros sin su consentimiento.</li>
  <li>Conducta violenta, intimidatoria o amenazante.</li>
  <li>Publicacion de contenido politico o religioso.</li>
</ul>

<h2>Aplicacion</h2>
<p>
  El equipo organizador es responsable de aplicar este codigo de conducta. Las
  consecuencias ante una falta pueden incluir:
</p>
<ol>
  <li><strong>Advertencia:</strong> Notificacion privada sobre la falta cometida.</li>
  <li><strong>Silencio temporal:</strong> Restriccion de participacion por 24 horas.</li>
  <li><strong>Exclusion:</strong> Eliminacion permanente del grupo y canales de la comunidad.</li>
</ol>
<p>
  Las faltas graves (acoso, discriminacion, amenazas) resultan en exclusion directa
  sin advertencia previa.
</p>

<h2>Reportar un incidente</h2>
<p>
  Si experimentas o presencias una violacion de este codigo de conducta, contacta
  al equipo organizador por:
</p>
<ul>
  <li>Instagram: @formosa.dev</li>
  <li>Email: hola@formosa.dev</li>
  <li>WhatsApp: contacto directo con cualquier organizador</li>
</ul>

<p class="license-note">
  Este codigo de conducta esta adaptado del
  <a href="https://www.contributor-covenant.org/">Contributor Covenant</a>, version 2.1.
</p>
```

---

## Pagina /metameetup (guia interactiva del workshop)

Ruta: `/metameetup/` — companion interactivo del Meta Meetup (vie 30/10/2026, 17-21 h, Diario El Comercial).

No es una landing: es un wizard/timeline navegable de 8 pasos con estado persistido
en `localStorage` (static export, sin backend). Copy fuente: `src/lib/metameetup.ts`
(adaptado de la guia del participante y el documento maestro del evento — el anexo
de inscriptos NO se publica, es confidencial).

Pasos:
1. Inicio — logistica, que se aprende vs. que no se promete, CTAs a Luma y al repo.
2. Tu caso — formulario del negocio/caso de uso del participante.
3. Entorno — checklist de preparacion (Git, Node, agente, cuentas) con barra de progreso.
4. El sistema — simulador del viaje de un mensaje + comparativa agente de programacion vs. agente comercial.
5. Canal — arbol de decision de proveedor (YCloud/Zernio/Kapso/demo) + webhooks.
6. El viernes — agenda + 4 checkpoints con semaforo (verde/amarillo/rojo/N-A).
7. Prompts — prompts copiables generados desde el estado guardado (placeholders si falta data).
8. Tu estado — tablero resumen, reglas de seguridad, recursos, PDF descargable, reset.

Archivos:
- `src/app/metameetup/page.tsx` — ruta + metadata.
- `src/lib/metameetup.ts` — contenido estatico (pasos, agenda, checkpoints, proveedores, glosario).
- `src/lib/metameetup-store.ts` — estado, persistencia defensiva, derivaciones puras.
- `src/lib/metameetup-prompts.ts` — builders de prompts puros.
- `src/components/metameetup/*` — MetameetupApp (shell + stepper) y los 8 pasos.
- `src/lib/__tests__/metameetup.test.ts` — tests vitest (store, prompts, arbol, rutas).
- `public/assets/meta-meetup/meta-meetup-2026-guia-participantes.pdf` — guia descargable.

Tests: `npm run test` (vitest).
