#!/usr/bin/env python3
"""Gera docs/MONITORIZACAO-MATRIZ.md: fonte oficial -> artigos que dependem dela (ligações e chaves {{prazo:}})."""
import re,glob,os,collections
src=collections.defaultdict(set); prazos=collections.defaultdict(set)
for f in sorted(glob.glob("next-app/content/blog/*.mdx"))+["next-app/content/cidadania-portuguesa.mdx","next-app/content/prazos-e-acompanhamento.mdx"]:
    if not os.path.exists(f): continue
    slug=os.path.basename(f)[:-4]; s=open(f,encoding="utf-8").read()
    for u in set(re.findall(r"\]\((https?://[^)\s]+)\)",s)):
        m=re.match(r"https?://(?:www2?\.)?([^/]+)(/[^?#]*)",u)
        if not m: continue
        h,p=m.groups()
        if h=="diariodarepublica.pt":
            k=re.sub(r"-\d{6,}$","",p) if "legislacao-consolidada" in p else p
            src[f"DRE {k}"].add(slug)
        elif h in("justica.gov.pt","irn.justica.gov.pt","portaldascomunidades.mne.gov.pt","nacionalidade.justica.gov.pt","gov.pt"):
            src[f"{h}{p.rstrip('/')}"].add(slug)
    for k in re.findall(r"\{\{prazo:([\w-]+)\}\}",s): prazos[k].add(slug)
o=["# Matriz fonte → artigos (gerada por `scripts/mapa-fontes.py`; não editar à mão)\n","Uso: quando uma fonte mudar (ver `docs/MONITORIZACAO.md`), esta matriz diz que artigos rever.\n","## Chaves de prazos (`next-app/content/prazos-data.ts`)\n","| Chave | Artigos |\n|---|---|"]
for k,v in sorted(prazos.items()): o.append(f"| {k} | {len(v)}: {', '.join(sorted(v)[:6])}{' …' if len(v)>6 else ''} |")
o+=["\n## Fontes oficiais citadas\n","| Fonte | N.º | Artigos |\n|---|---|---|"]
for k,v in sorted(src.items(),key=lambda x:(-len(x[1]),x[0])): o.append(f"| {k} | {len(v)} | {', '.join(sorted(v)[:5])}{' …' if len(v)>5 else ''} |")
open("docs/MONITORIZACAO-MATRIZ.md","w",encoding="utf-8").write("\n".join(o)+"\n"); print(len(src),"fontes;",len(prazos),"chaves")
