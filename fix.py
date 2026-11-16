p='build_deliverables.py'
lines=open(p,encoding='utf8').read().splitlines()
out=[]
for line in lines:
 if line.strip().startswith('sections.append(f\'<article'):
  out += ["  active=' active' if i==0 else ''", "  cta_html=f'<div class=\"cta\">{cta}</div>' if cta else ''", "  sections.append(f'<article class=\"slide {cl}{active}\" id=\"slide-{i}\"{photo}><div class=\"hatch\"></div><img class=\"logo\" src=\"assets/logo-formosadev.webp\" alt=\"Formosa.dev\"><div class=\"eyebrow\">FORMOSA.DEV · {kind}</div><h1 class=\"headline\">{title}</h1><p class=\"bodycopy\">{body}</p>{cta_html}</article>')"]
 else: out.append(line)
open(p,'w',encoding='utf8').write('\n'.join(out)+'\n')
