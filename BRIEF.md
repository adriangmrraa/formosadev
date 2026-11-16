# Formosa.dev — sistema editorial y scouting diario

## Misión
Implementá y verificá un sistema editorial operativo para **Formosa.dev**. El directorio de entrega es `C:/Users/Asus/Documents/FORMOSA.DEV` (la raíz de gestión, no el worktree). El repositorio actual sólo se usa para tu aislamiento y para conservar este brief: **no modifiques la app `sitio-web` salvo que sea imprescindible**. Podés crear y editar los artefactos de gestión/automatización en la raíz de entrega indicada.

## Contexto comprobado
- Fuente estratégica: `C:/Users/Asus/Documents/FORMOSA.DEV/DOCUMENTO-MAESTRO.md`.
- Identidad visual: leer `C:/Users/Asus/Documents/FORMOSA.DEV/documentacion-formal/Formosa.dev — Manual de Marca Maestro Unificado v2.4.md` si existe; si no, conservar los assets aprobados y documentar la limitación.
- Existe el calendario legado `C:/Users/Asus/Documents/FORMOSA.DEV/contenido-redes/calendario-editorial.md`. Es la fuente existente: **actualizalo/evolucionalo; no crees un segundo calendario equivalente**.
- `PLANIFICACION.md` y `CRONOGRAMA.md` contienen planes históricos de julio-octubre; anotá el sistema nuevo en la planificación sin falsificar estados históricos.
- Hoy es domingo 15 de noviembre de 2026. Las piezas de agosto-octubre son históricas y no deben presentarse como agenda vigente.

## Entregables obligatorios
1. Convertí/evolucioná `contenido-redes/calendario-editorial.md` en el **calendario editorial activo, editable por humanos y Hermes**. Conservá el contexto histórico separado y agregá una tabla/plantilla operativa que incluya exactamente: id, fecha/hora sugerida (Argentina), plataforma, formato, objetivo, audiencia, pilar/misión, hecho/fuentes/fecha de corte, dato vs interpretación editorial, hook, copy/caption/CTA, variantes, estado, rutas de media, aprobación y publicación. Debe quedar claro cómo agregar, modificar y reprogramar entradas sin duplicar fuentes de verdad.
2. Implementá una automatización Windows-compatible (Python, no `.sh`) dentro de una ubicación coherente bajo el root, por ejemplo `automation/`, que:
   - lea fuentes confiables configuradas de tecnología, educación, emprendimiento, comunidad y economía del conocimiento relevantes para Formosa/NEA/Argentina;
   - use una lista de fuentes explícita y documentada, con URL, fecha de corte y trazabilidad;
   - descarte ruido y NO invente hechos;
   - mantenga un ledger persistente de URLs/ids/títulos hash y estado para deduplicar;
   - produzca una decisión estructurada: `sin hallazgo publicable` o una única propuesta fuerte;
   - registre cada corrida aun cuando no haya hallazgo;
   - soporte modo `--dry-run` y una corrida real sin credenciales;
   - no loguee secretos ni copie tokens.
3. Implementá un generador de paquete editorial que, frente a una propuesta válida, produzca **un borrador** y no publique. Debe elegir y justificar Reel vertical o Carrusel. Para carrusel usá/reutilizá la skill/plantilla `formosadev-carousel-html`; para video usar `formosadev-video` + HyperFrames si elige Reel. El código/borrador debe dejar: fuentes, fecha de corte, distinción de hecho e interpretación, guion/copy/caption/CTA, 2 variantes, paths de media, QA y estado `pendiente_revision`.
   - No inventes enlaces de inscripción, fechas, partners, cifras, speakers ni venues.
   - Si faltan facts para una pieza segura, la corrida debe registrar sin hallazgo en vez de fabricar contenido.
4. Escribí documentación operativa clara en el proyecto: instalación/ejecución, fuentes, formato de calendario, cómo editar/reprogramar, cómo pausar, cómo ejecutar la corrida manual y cómo revisar/autorizar/publicar. Documentá que el cron diario propuesto corre a las **09:15 America/Argentina/Buenos_Aires** (hora elegida por ser posterior a los primeros updates institucionales); no habilites publicación automática.
5. Prepará un prompt autosuficiente para el job cron de Hermes que:
   - ejecute la automatización diaria;
   - investigue y valide fuentes actuales con evidencia;
   - cree como máximo UN paquete si hay un hecho realmente útil/novedoso;
   - haga QA real de media si generó pieza;
   - NO publique;
   - si hubo un paquete nuevo, devuelva un resumen muy breve con `MEDIA:<absolute path>` y ruta/ID para entrega por Telegram; si no lo hubo, no debe pretender que creó contenido.
   Guardalo como un archivo versionable/documentado que el orquestador pueda usar para registrar el cron.
6. Corrida inicial REAL: ejecutá el proceso de scouting contra fuentes accesibles hoy. Si no hay hallazgo sólido, dejá la evidencia `sin hallazgo publicable` y no inventes media. Si hay uno, generá un paquete editorial real con media y aplicá el QA de la skill elegida. Verificá en disco el calendario y el ledger/resultados.

## Restricciones
- No publicar en redes, no mandar mails, no modificar configuraciones globales de Hermes, no registrar/activar el cron: el orquestador lo hará después de revisar los artefactos.
- No usar credenciales en archivos, reportes o logs.
- No borrar ni reescribir de forma destructiva assets existentes.
- Todo copy para redes debe estar en español argentino y usar sólo hechos sustentados por fuentes.
- Si necesitás investigar, usá HTTP/curl/Python estándar o herramientas disponibles y guardá las URLs concretas utilizadas.

## Gates de aceptación
- Una corrida real debe terminar con código de salida 0 y generar/actualizar un registro de corrida rastreable.
- El calendario activo debe contener todos los campos obligatorios y al menos el resultado de la corrida inicial.
- Ledger y run report existen en disco, con deduplicación demostrable (ejecutá dry-run/repetición si es seguro y explicá el resultado).
- Si se generó carrusel: PNGs 1080x1350, editable HTML, export map actualizado y QA documentado.
- Si se generó reel: `npm run check` 0, contact sheet revisada, MP4 1080x1920 y `ffprobe` documentado.
- Validá sintaxis Python (`python -m py_compile`) y cualquier test/check útil sin inventar resultados.
- Al final: reportá paths exactos, comandos corridos + exit codes, fuente/fecha de corte de la corrida inicial, decisión, y limitaciones reales.

## Git
No hagas push ni PR. Si modificás algo dentro del worktree, hacé un commit convencional con paths explícitos. Los artefactos del root de gestión no están versionados: verificá cada uno explícitamente en disco.
