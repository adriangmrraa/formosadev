from pathlib import Path
import shutil, textwrap
out=Path(r'C:/Users/Asus/Documents/FORMOSA.DEV/entregables/agenda-y-convocatoria-2026-11-16')
out.mkdir(parents=True,exist_ok=False)
assets=out/'assets'; assets.mkdir()
source=Path(r'C:/Users/Asus/Documents/FORMOSA.DEV/assets para contenido redes')
for src,name in [(source/'logo-formosadev.webp','logo-formosadev.webp'),(source/'fondos-presentacion'/'texture-lapiz-clara.png','texture-lapiz-clara.png'),(source/'fondos-presentacion'/'texture-lapiz-oscura.png','texture-lapiz-oscura.png'),(source/'Entornos'/'plaza san martin.PNG','plaza-san-martin.PNG'),(source/'Entornos'/'banado la estrella.PNG','banado-la-estrella.PNG')]: shutil.copy2(src,assets/name)

def write(name,content): (out/name).write_text(textwrap.dedent(content).strip()+"\n",encoding='utf-8')
write('01-relevamiento-enlaces-y-activos.md', '''
# Relevamiento de enlaces y activos

Fecha de revisión: 2026-11-15. Alcance: árbol local indicado en el brief, repositorio y `https://formosa.dev.ar`.

## Verificado

| Activo necesario | URL/enlace hallado | Fuente | Método de verificación | Estado |
|---|---|---|---|---|
| Sitio público | `https://formosa.dev.ar` | sitio en producción | `Invoke-WebRequest` devolvió HTTP 200 el 2026-11-15 | verificado |
| Comunidad WhatsApp | `https://chat.whatsapp.com/L3PqNeGLdut7QBGPVifdnC` | enlaces del home en producción y `src/lib/content.ts` | HTTP 200 y coincidencia con el enlace público del sitio | verificado |
| Contacto WhatsApp | `https://wa.me/5491162793009` | enlaces del home en producción y `src/lib/content.ts` | HTTP 200; redirige a `api.whatsapp.com/send` | verificado |
| Instagram | `https://www.instagram.com/formosa.dev.ar?stkn=MXZmMmM1OW1oOTd4Mg==` | enlaces del home en producción | extracción de enlaces del HTML servido | verificado |
| Logo oficial | `assets/logo-formosadev.webp` | copiado desde `assets para contenido redes/logo-formosadev.webp` | archivo local existente (38.584 bytes) | verificado |
| Fotos aprobadas | `assets/plaza-san-martin.PNG`, `assets/banado-la-estrella.PNG` | copias de `assets para contenido redes/Entornos/` | archivos locales existentes | verificado |

## Ausente

| Activo necesario | URL/enlace hallado o ausente | Fuente | Método de verificación | Estado |
|---|---|---|---|---|
| Agenda Cal.com de asesorías de 30 min | Ausente | búsqueda `cal.com`, `calendly` y `scheduling` en árbol local, repo y enlaces del home | no se halló URL de reserva | ausente |
| Formulario de postulación al equipo | Ausente | búsqueda de Google Forms, Formspree y formularios en árbol local, repo y enlaces del home | sólo hay placeholders/documentación, sin endpoint verificable | ausente |

## No verificable / no apto para este lanzamiento

| Activo necesario | URL/enlace hallado o ausente | Fuente | Método de verificación | Estado |
|---|---|---|---|---|
| Placeholder de WhatsApp en copy histórico | `https://chat.whatsapp.com/...` | `copy-sitio.md` | contiene `...`; no es un enlace operativo | no verificable |
| Placeholder Formspree | `https://formspree.io/f/...` | `copy-sitio.md` | contiene `...`; no es un endpoint operativo | no verificable |
| Formulario Google de equipos externo | `https://forms.gle/Ej7sGChMBdW1p2WJ9` | documentación de Superteam/Colosseum | existe en documentación de otro flujo; no acredita postulación a Formosa.dev | no verificable |

## Activación pendiente

Para abrir la agenda se requiere una URL de reserva de Cal.com (o equivalente) creada y aprobada para asesorías de 30 minutos. Para la convocatoria se requiere un formulario de postulación aprobado. Hasta entonces, todos los CTAs de esos dos flujos quedan como `PENDIENTE DE ENLACE VERIFICADO`; no se generó QR ni se publicó contenido.
''')
write('02-checklist-canales-y-evidencia.md', '''
# Checklist de canales y evidencia

No se publicó ni se envió contenido. La evidencia disponible corresponde a borradores locales y al relevamiento del 2026-11-15.

| Canal | Pieza / archivo | Copy y CTA | Estado | Evidencia |
|---|---|---|---|---|
| Instagram feed | `03-agenda-copy-y-aviso.md`; `04-agenda-historias.html` | Agenda de asesorías; CTA: `PENDIENTE DE ENLACE VERIFICADO` | borrador listo | HTML editable y copy local; no hay publicación autorizada |
| Instagram stories | `04-agenda-historias.html`; `agenda-historias-png/` | Secuencia de 5 historias; CTA visible pendiente | borrador listo | cinco PNGs exportados localmente |
| Instagram destacadas | `03-agenda-copy-y-aviso.md` | Título y texto de destacada; CTA pendiente | borrador listo | copy local; no se creó destacada |
| LinkedIn | `05-convocatoria-copy.md`; `06-carrusel-convocatoria-equipo.html` | Convocatoria para educadores, organizadores y miembros/colaboradores; CTA pendiente | borrador listo | post/copy y carrusel local; no publicado |
| WhatsApp AVISOS | `03-agenda-copy-y-aviso.md` | aviso corto; CTA pendiente | borrador listo | texto local; no enviado |
| Cal.com | — | falta URL de agenda de 30 minutos | no publicado — sin autorización/conexión | relevamiento sin URL verificable |
| Formulario | — | falta formulario aprobado para postulación | no publicado — sin autorización/conexión | relevamiento sin endpoint verificable |

## Condición de publicación

Antes de publicar o enviar, reemplazar exclusivamente el marcador `PENDIENTE DE ENLACE VERIFICADO` por una URL que haya sido verificada con HTTP o una fuente local inequívoca; luego validar el destino y solicitar autorización específica del responsable del canal.
''')
write('03-agenda-copy-y-aviso.md', '''
# Agenda de asesorías — copy y aviso

Estado del CTA: **PENDIENTE DE ENLACE VERIFICADO**. No se afirma que la agenda esté abierta.

## Post

Estamos preparando una agenda de asesorías de 30 minutos para conversar ideas, desafíos y próximos pasos alrededor de tecnología, desarrollo e innovación.

Queremos que sea un espacio simple para conectar, ordenar una consulta y pensar en comunidad. Cuando el enlace de reserva esté confirmado, lo vamos a compartir por los canales oficiales.

CTA: **PENDIENTE DE ENLACE VERIFICADO**

## Historias (secuencia de 5)

1. Estamos preparando una agenda de asesorías de 30 minutos.
2. Para conversar una idea, un desafío o un próximo paso.
3. Tecnología, desarrollo e innovación, con mirada local.
4. Un espacio breve para conectar y ordenar la conversación.
5. CTA visible: **PENDIENTE DE ENLACE VERIFICADO**. Nota: reemplazar sólo cuando exista URL de reserva verificada.

## Destacada

**Título:** Asesorías

**Texto:** Agenda de asesorías de 30 minutos. Enlace de reserva: **PENDIENTE DE ENLACE VERIFICADO**.

## WhatsApp AVISOS

Estamos preparando una agenda de asesorías de 30 minutos para conversar ideas, desafíos y próximos pasos vinculados a tecnología, desarrollo e innovación. Cuando el enlace de reserva esté confirmado, lo vamos a compartir por este canal.

**PENDIENTE DE ENLACE VERIFICADO**

## Activación

Al contar con URL verificada: reemplazar el marcador en este archivo y en la historia 5; comprobar HTTP 200/redirect válido; luego pedir autorización para publicar/enviar.
''')
write('05-convocatoria-copy.md', '''
# Convocatoria pública al equipo

Estado del CTA: **PENDIENTE DE ENLACE VERIFICADO**. Falta un formulario aprobado de postulación; este material es un borrador, no una publicación.

## Post para Instagram / LinkedIn

Formosa.dev está construyendo comunidad y queremos sumar personas con ganas de aportar.

Buscamos tres vías de participación:

- **Educadores:** personas que quieran compartir conocimiento y abrir conversaciones de aprendizaje.
- **Organizadores de eventos:** personas que disfruten convertir ideas en encuentros cuidados.
- **Miembros y colaboradores:** personas que quieran acompañar, proponer y construir comunidad.

No hace falta encajar en una etiqueta perfecta. Si te interesa aportar desde tu experiencia, queremos conocerte.

CTA: **PENDIENTE DE ENLACE VERIFICADO**

## Caption de Instagram

Construir comunidad también es hacer lugar para más personas.

En Formosa.dev queremos sumar educadores, organizadores de eventos y miembros/colaboradores con ganas de aportar desde lo que saben y lo que están aprendiendo.

Todavía no hay formulario de postulación publicado. Cuando el enlace esté verificado, lo vamos a compartir por los canales oficiales.

**PENDIENTE DE ENLACE VERIFICADO**

## Versión LinkedIn

Formosa.dev está preparando una convocatoria abierta para ampliar su equipo comunitario.

Estamos buscando tres formas de participación: educadores que compartan conocimiento, organizadores de eventos que ayuden a crear encuentros y miembros/colaboradores que quieran aportar al crecimiento de la comunidad.

El formulario aún no está publicado. Compartiremos el enlace únicamente cuando esté verificado y aprobado.

**PENDIENTE DE ENLACE VERIFICADO**
''')

base_css='''
:root{--ink:#0F172A;--cream:#FFF8F5;--pink:#FF2B8A;--yellow:#FFC31A;--lav:#D9A7F5;--peach:#FFD6C1}*{box-sizing:border-box}body{margin:0;background:#211a22;color:var(--ink);font-family:Manrope,Arial,sans-serif}.shell{width:504px;margin:24px auto}.toolbar{display:flex;justify-content:space-between;gap:8px;align-items:center;color:#fff;font-size:12px;margin-bottom:10px}.stage{height:VARHpx;width:504px;position:relative;overflow:hidden;box-shadow:0 18px 55px #000}.slide{position:absolute;inset:0;display:none;overflow:hidden;padding:36px 32px;background:var(--cream)}.slide.active{display:block}.logo{position:absolute;right:26px;top:22px;width:92px;max-height:42px;object-fit:contain;object-position:right top}.eyebrow{font-weight:800;font-size:11px;letter-spacing:.11em;text-transform:uppercase}.headline{position:relative;z-index:2;font-weight:900;letter-spacing:-.065em;font-size:53px;line-height:.91;max-width:425px;margin:90px 0 18px}.bodycopy{position:relative;z-index:2;font-size:17px;font-weight:700;line-height:1.16;max-width:390px}.accent{color:var(--pink)}.cta{position:absolute;z-index:3;left:32px;right:32px;bottom:38px;border:3px solid var(--ink);padding:12px;font-size:13px;line-height:1.1;font-weight:900;text-transform:uppercase;background:var(--yellow)}.dark{background:var(--ink);color:var(--cream)}.dark .cta{border-color:var(--cream);background:var(--pink);color:var(--cream)}.pink{background:var(--pink);color:var(--cream)}.pink .accent{color:var(--yellow)}.peach{background:var(--peach)}.yellow{background:var(--yellow)}.lav{background:var(--lav)}.photo{background-size:cover;background-position:center}.photo:before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,248,245,.96) 0%,rgba(255,248,245,.78) 58%,rgba(255,248,245,.18) 100%)}.hatch{position:absolute;inset:0;background-image:repeating-linear-gradient(115deg,transparent 0 12px,rgba(15,23,42,.10) 12px 14px);clip-path:polygon(0 55%,38% 38%,58% 100%,0 100%);pointer-events:none}.dark .hatch,.pink .hatch{background-image:repeating-linear-gradient(115deg,transparent 0 12px,rgba(255,248,245,.16) 12px 14px)}.controls{width:504px;margin-top:12px;display:flex;gap:8px;flex-wrap:wrap}.controls button{font:800 12px Manrope,Arial;padding:9px 12px;border:0;background:var(--yellow);color:var(--ink);cursor:pointer}.controls .plain{background:transparent;border:1px solid #fff;color:#fff}.thumbs{display:flex;gap:5px;margin:10px 0}.thumbs button{width:20px;height:20px;padding:0;border-radius:50%}@media(max-width:560px){.shell{transform:scale(.86);transform-origin:top center;height:calc(VARHpx*.86 + 110px);margin:12px auto -70px}}body.export{background:transparent}.export .shell{margin:0;width:504px}.export .toolbar,.export .controls,.export .thumbs{display:none}.export .stage{box-shadow:none}.export .slide{display:none}.export .slide.active{display:block}
'''

def html_file(filename,count,h,kind,slides):
 css=base_css.replace('VARH',str(h))
 cards='\n'.join(f'<button onclick="show({i})">{i+1}</button>' for i in range(count))
 sections=[]
 for i,(cl,title,body,cta,img) in enumerate(slides):
  photo=f" style=\"background-image:url('{img}')\"" if img else ''
  active=' active' if i==0 else ''
  cta_html=f'<div class="cta">{cta}</div>' if cta else ''
  sections.append(f'<article class="slide {cl}{active}" id="slide-{i}"{photo}><div class="hatch"></div><img class="logo" src="assets/logo-formosadev.webp" alt="Formosa.dev"><div class="eyebrow">FORMOSA.DEV · {kind}</div><h1 class="headline">{title}</h1><p class="bodycopy">{body}</p>{cta_html}</article>')
 return f'''<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Formosa.dev · {kind}</title><style>{css}</style><script src="https://cdn.jsdelivr.net/npm/@zumer/snapdom@2.24.17/dist/snapdom.js"></script></head><body><main class="shell"><div class="toolbar"><b>{kind}</b><span>Editable · {count} piezas</span></div><div class="stage">{''.join(sections)}</div><div class="thumbs">{cards}</div><div class="controls"><button onclick="downloadCurrent()">Descargar PNG</button><button class="plain" onclick="downloadAll()">Descargar todas</button></div></main><script>const LOCAL_EXPORT_ASSETS={{}};let current=0,total={count};const params=new URLSearchParams(location.search);function show(i){{document.querySelector('#slide-'+current).classList.remove('active');current=i;document.querySelector('#slide-'+current).classList.add('active')}}if(params.has('export')){{document.body.classList.add('export');show(Math.max(0,Math.min(total-1,Number(params.get('export'))||1)-1))}}async function blob(i){{show(i);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const node=document.querySelector('#slide-'+i).cloneNode(true);node.style.display='block';node.style.position='fixed';node.style.left='-10000px';node.style.width='504px';node.style.height='{h}px';document.body.append(node);for(const img of node.querySelectorAll('img')){{if(LOCAL_EXPORT_ASSETS[img.getAttribute('src')]) img.src=LOCAL_EXPORT_ASSETS[img.getAttribute('src')]}}try{{return await snapdom.toBlob(node,{{type:'png',scale:{1080/504},backgroundColor:'#FFF8F5'}})}}finally{{node.remove()}}}}function save(b,n){{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}}async function downloadCurrent(){{save(await blob(current),'{filename}-'+String(current+1).padStart(2,'0')+'.png')}}async function downloadAll(){{for(let i=0;i<total;i++)save(await blob(i),'{filename}-'+String(i+1).padStart(2,'0')+'.png')}}</script></body></html>'''
agenda=[('yellow','Una agenda<br><span class="accent">en preparación.</span>','Asesorías de 30 minutos para conversar ideas, desafíos y próximos pasos.','',''),('dark','Treinta minutos<br>para <span class="accent">conectar.</span>','Un espacio breve para ordenar una conversación alrededor de tecnología, desarrollo e innovación.','',''),('peach','Tu idea<br>merece <span class="accent">aire.</span>','Estamos preparando un espacio simple para pensar, preguntar y construir en comunidad.','',''),('lav','Desde Formosa,<br>con mirada<br><span class="accent">local.</span>','Tecnología, desarrollo e innovación. Una conversación a la vez.','','assets/plaza-san-martin.PNG'),('pink','El enlace llega<br><span class="accent">cuando esté</span><br>verificado.','No afirmamos una agenda abierta hasta contar con una URL de reserva comprobada.','PENDIENTE DE ENLACE VERIFICADO','')]
team=[('yellow','Construyamos<br><span class="accent">comunidad.</span>','Formosa.dev está preparando una convocatoria abierta para sumar personas con ganas de aportar.','',''),('dark','¿Qué<br><span class="accent">buscamos?</span>','Personas que quieran compartir, organizar y acompañar. No hace falta encajar en una etiqueta perfecta.','',''),('peach','Educadores<br>que abran<br><span class="accent">conversaciones.</span>','Para compartir conocimiento, experiencias y preguntas que ayuden a aprender.','',''),('pink','Organizadores<br>de <span class="accent">eventos.</span>','Para transformar ideas en encuentros cuidados, cercanos y posibles.','',''),('lav','Miembros y<br><span class="accent">colaboradores.</span>','Para proponer, acompañar y hacer crecer una comunidad que se construye entre muchas personas.','',''),('dark','Tu aporte<br>también<br><span class="accent">cuenta.</span>','Desde lo que sabés y también desde lo que estás aprendiendo.','','assets/banado-la-estrella.PNG'),('yellow','Queremos<br><span class="accent">conocerte.</span>','El formulario de postulación todavía no está publicado. Compartiremos el enlace cuando esté verificado.','PENDIENTE DE ENLACE VERIFICADO','')]
write('04-agenda-historias.html',html_file('agenda-historia',5,896,'AGENDA · BORRADOR',agenda))
write('06-carrusel-convocatoria-equipo.html',html_file('convocatoria-equipo',7,630,'CONVOCATORIA · BORRADOR',team))
