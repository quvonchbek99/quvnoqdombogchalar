#!/usr/bin/env python3
"""Hissa qo'shganlar yillarini Wikidata bilan solishtiradi. Natija: tools/fan-tarix/wikidata.json (havolalar) va ekranda farqlar."""
import re,json,subprocess,urllib.request,urllib.parse,os,time
D=os.path.dirname(os.path.abspath(__file__))
M=json.loads(subprocess.check_output(['node','-e',f'process.stdout.write(JSON.stringify({{...require("{D}/malumot-1.js"),...require("{D}/malumot-2.js")}}))']))
def api(**k):
    k.update(format='json'); r=urllib.request.Request('https://www.wikidata.org/w/api.php?'+urllib.parse.urlencode(k),headers={'User-Agent':'KuvonchAcademy/1.0 (kuvonch.uz)'})
    for a in range(5):
        try: return json.load(urllib.request.urlopen(r,timeout=40))
        except Exception: time.sleep(4*(a+1))
    return {}
F=os.path.join(D,'wikidata.json'); W=json.load(open(F)) if os.path.exists(F) else {}
def yil(e,p):
    o=[]
    for s in e.get('claims',{}).get(p,[]):
        v=s['mainsnak'].get('datavalue',{}).get('value')
        if v: o.append((int(v['time'][:5]) if v['time'][5]=='-' else 0,v['precision'],s['rank']))
    return o
nomlar=[n for n in dict.fromkeys(o[1] for x in M.values() for o in x['ol']) if n not in W]
def sp(q):
    r=urllib.request.Request('https://query.wikidata.org/sparql',data=urllib.parse.urlencode({'query':q}).encode(),headers={'Accept':'application/sparql-results+json','User-Agent':'KuvonchAcademy/1.0 (kuvonch.uz)'})
    return json.loads(urllib.request.urlopen(r,timeout=90).read(),strict=False)['results']['bindings']
for k in range(0,len(nomlar),25):
    b=nomlar[k:k+25]; v=' '.join(json.dumps(n,ensure_ascii=False)+'@'+l for n in b for l in ('en','uz','mul'))
    R=sp('SELECT DISTINCT ?l ?p ?s WHERE { VALUES ?l { '+v+' } { ?p rdfs:label ?l } UNION { ?p skos:altLabel ?l } ?p wdt:P31 wd:Q5; wikibase:sitelinks ?s }')
    top={}
    for x in R:
        c=(int(x['s']['value']),x['p']['value'].split('/')[-1]); n=x['l']['value']; top[n]=max(top.get(n,(0,'')),c)
    for n in b:
        if re.match(r'Q\d+$',n): top[n]=(1,n)
    if not top: continue
    E={}
    for kk,pp in (('b','P569'),('d','P570')):
        for x in sp('SELECT ?p ?t ?pr WHERE { VALUES ?p { '+' '.join(sorted({'wd:'+c[1] for c in top.values()}))+' } ?p p:'+pp+' ?st. ?st psv:'+pp+' ?v. ?v wikibase:timeValue ?t; wikibase:timePrecision ?pr }'):
            y=int(re.match(r'-?\d+',x['t']['value'])[0]); E.setdefault(x['p']['value'].split('/')[-1],{'b':[],'d':[]})[kk].append((y,int(x['pr']['value'])))
    L={}
    for x in sp('SELECT ?p ?a WHERE { VALUES ?p { '+' '.join('wd:'+c[1] for c in top.values())+' } ?a schema:about ?p; schema:isPartOf ?w. FILTER(?w IN (<https://uz.wikipedia.org/>,<https://en.wikipedia.org/>)) }'):
        a=x['a']['value']; L.setdefault(x['p']['value'].split('/')[-1],{})[a[8:10]]=a
    for n,c in top.items(): W[n]={'q':c[1],**E.get(c[1],{'b':[],'d':[]}),'uz':L.get(c[1],{}).get('uz'),'en':L.get(c[1],{}).get('en')}
    for n in b: W.setdefault(n,None)
json.dump(W,open(F,'w'),ensure_ascii=False,indent=0)
seen=set()
for f,x in M.items():
    for ol in x['ol']:
        if ol[1] in seen: continue
        seen.add(ol[1]); w=W[ol[1]]
        if not w: print('TOPILMADI',f,ol[:4]); continue
        for nm,mine,lst in (('tug',ol[2],w['b']),('vaf',ol[3],w['d'])):
            if mine is None: continue
            if not any(abs(l[0]-mine)<=(0 if l[1]>=9 else 100) for l in lst): print('FARQ',f,ol[0],nm,mine,lst,w['q'],w['en'])
