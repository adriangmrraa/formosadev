# Formosa.dev — agenda y convocatoria pública al equipo

Fecha objetivo: lunes 16 de noviembre de 2026.

## Objetivo
Entregar un paquete público y verificable para Formosa.dev:
1. lanzamiento de una agenda de asesorías de 30 minutos (Cal.com si existe);
2. convocatoria al equipo (educadores, organizadores de eventos y miembros/colaboradores);
3. checklist de publicación y evidencia real de lo publicado o preparado como borrador.

## Reglas de veracidad y publicación
- Primero relevá enlaces existentes en `C:/Users/Asus/Documents/FORMOSA.DEV/`, en este repo y en `https://formosa.dev.ar`. Buscá Cal.com/Cal.com, Cal.com scheduling, formularios, WhatsApp y rutas públicas.
- No inventes ninguna URL, formulario, precio, fecha, alianza, cupo ni canal.
- Una URL sólo puede quedar en copy si la encontraste y verificaste (respuesta HTTP o fuente local inequívoca). Registrá fuente y verificación.
- Si no existe Cal.com o formulario de postulación verificable, NO lo crees en una cuenta ni simules su publicación. El CTA debe quedar marcado de forma honesta como `PENDIENTE DE ENLACE VERIFICADO` y el relevamiento debe explicar qué falta para activarlo.
- No publiques en Instagram, LinkedIn, WhatsApp, Cal.com, Google Forms u otro canal. No hay autorización para publicar ni para enviar mensajes. Prepará drafts y media listos.
- No uses datos personales ni listas de recipients.

## Fuentes obligatorias
Leé antes de diseñar:
- `C:/Users/Asus/Documents/FORMOSA.DEV/AGENTS.md`
- `C:/Users/Asus/Documents/FORMOSA.DEV/DOCUMENTO-MAESTRO.md`
- `C:/Users/Asus/Documents/FORMOSA.DEV/docs/Formosa.dev — Manual de Marca Maestro Unificado v2.4.md`
- `C:/Users/Asus/Documents/FORMOSA.DEV/assets para contenido redes/formosadev-primer-post-presentacion.html` como referencia de exportación/mecánica
- Skill local de carrusel y sus reglas en `C:/Users/Asus/Documents/FORMOSA.DEV/skills/formosadev-carousel-html/`

Usá únicamente logo y activos oficiales reales. Para fotos, sólo los assets locales aprobados de `assets para contenido redes/Entornos/`. Estilo Formosa.dev cálido/editorial: Manrope pesado, rosa lapacho/amarillo/durazno/lavanda/tinta, logo oficial superior derecho, texturas de lápiz sin tapar copy.

## Destino obligatorio de entrega
Creá todo en esta carpeta real (no sólo dentro del worktree):
`C:/Users/Asus/Documents/FORMOSA.DEV/entregables/agenda-y-convocatoria-2026-11-16/`

No alteres archivos existentes fuera de esa nueva carpeta. Podés leer activos y documentos fuente del árbol padre.

## Entregables exactos

### A. Relevamiento + publicación
1. `01-relevamiento-enlaces-y-activos.md`
   - Tabla: activo necesario, URL/enlace hallado o ausente, fuente, método de verificación, estado.
   - Separá `verificado`, `ausente`, `no verificable`.
2. `02-checklist-canales-y-evidencia.md`
   - Tabla por canal (Instagram feed/stories/destacadas, LinkedIn, WhatsApp AVISOS, Cal.com, formulario).
   - Estado honesto: `borrador listo`, `no publicado — sin autorización/conexión`, o `publicado` sólo si existe evidencia verificable en el canal.
   - Para cada draft, indicá archivo exacto + copy + CTA.

### B. Lanzamiento de agenda
3. `03-agenda-copy-y-aviso.md`
   - Copy de post, 5 historias en secuencia, adaptación de destacada, y texto corto para AVISOS de WhatsApp.
   - No afirmes que la agenda está abierta si no hay URL verificable. Usá wording adecuado: si falta, dejá el lugar exacto con `PENDIENTE DE ENLACE VERIFICADO` y una nota de activación.
4. `04-agenda-historias.html`
   - 5 stories estáticas editables, 1080×1920 de exportación, usando lenguaje visual Formosa.dev (no Future IA), con botones individuales de descarga PNG y `Descargar todas`.
   - Si hay un CTA URL verificado, usarlo exactamente. Si no, dejar `PENDIENTE DE ENLACE VERIFICADO` visible y sin QR falso.
5. Exportá las 5 historias como PNG 1080×1920 a `agenda-historias-png/`. Si no se puede automatizar exportar en esta máquina, dejá evidencia precisa del bloqueo y una manera funcional de exportarlo desde el HTML; no inventes PNGs.

### C. Convocatoria pública al equipo
6. `05-convocatoria-copy.md`
   - Post para Instagram/LinkedIn, caption de Instagram, versión LinkedIn y CTA verificable/pendiente según relevamiento.
   - Incluir exactamente las tres vías: educadores, organizadores de eventos y miembros/colaboradores.
7. `06-carrusel-convocatoria-equipo.html`
   - Carrusel editable de 7 slides de 1080×1350 final (canvas 504×630 con export a escala 1080/504), basado en la mecánica probada del template oficial.
   - Estructura sugerida: portada; qué buscamos; educadores; organizadores; colaboradores; cómo aportar; CTA honesto.
   - No uses nombres de personas, fechas, sedes, alianzas ni métricas sin evidencia.
   - Debe contener preview/navegación y descargas individuales + descarga de todos los slides.
   - Mantené `LOCAL_EXPORT_ASSETS`, fuente esperada, inlining de logos/iconos y otras mecánicas necesarias para que no haya placeholders grises.
8. Exportá los 7 PNG a `convocatoria-carrusel-png/`, exactamente 1080×1350 cada uno.
9. `07-qa-visual-y-exportacion.md`
   - Documentá comandos corridos, resultados, lista de PNGs y dimensiones observadas, y revisión visual de cada slide/story.
   - Incluir si se ejecutó `refresh-export-assets.py` y si la exportación de todos los PNGs fue comprobada.

## QA mínimo exigido
- Aplicá el helper `refresh-export-assets.py` al carrusel si cambiás fuentes de imagen.
- Revisá toda la secuencia en preview.
- Inspeccioná exportaciones reales (no sólo HTML): dimensiones exactas con herramienta local y ausencia de placeholders/logos cortados/copy ilegible.
- No uses data URIs como src normal del preview.
- Conservá HTML editable y los PNG exportados juntos.
- Reportá en tu respuesta rutas reales, conteos y comandos con exit code.

## Git
No hagas push, merge, deploy ni publicación. Podés crear un commit en el worktree sólo si contiene un registro útil; los entregables obligatorios viven en el destino real indicado arriba.
