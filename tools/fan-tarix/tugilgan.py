#!/usr/bin/env python3
"""Wikidata yig'masidan (wd.json) olimlar/boshqa-MM.json: har kun, har turkumdan eng mashhur 5 kishi.  python3 tugilgan.py wd.json"""
import datetime,urllib.parse,json,sys,re,collections,os
W=json.load(open(sys.argv[1])); P,C=W['p'],W['c']
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../olimlar')
T=dict(zip('абвгдзийклмнопрстуфхэ','abvgdziyklmnoprstufxe')); T.update({'ё':'yo','ж':'j','ц':'s','ч':'ch','ш':'sh','щ':'shch','ъ':"'",'ы':'i','ь':'','ю':'yu','я':'ya','ў':"o'",'қ':'q','ғ':"g'",'ҳ':'h','і':'i','ї':'yi','є':'ye'})
def tr(s):
    o='';pv=' '
    for ch in s:
        l=ch.lower()
        if l=='е': r='ye' if (not pv.isalpha() or pv in 'аеёиоуыэюяъь') else 'e'
        else: r=T.get(l,ch)
        if ch!=l and r: r=r[0].upper()+r[1:]
        o+=r;pv=l
    return re.sub(r'\bs(?=ts)','s',o)
CYR=re.compile('[а-яё]',re.I)
def hx(o,en):
    # inglizcha/nemischa H rus tilida Х bo'lib kelgan: Heyli, Haruki
    a=re.findall(r"[A-Za-zÀ-ž'-]+",en or ''); w=o.split()
    if len(a)==len(w):
        for i,(x,y) in enumerate(zip(w,a)):
            if y[:1]=='H' and x[:1]=='X': w[i]='H'+x[1:]
            if y[:1]=='J' and x[:2]=='Dj': w[i]='J'+x[2:]
            if y[:1]=='G' and x[:2]=='Dj': w[i]='J'+x[2:]
    return ' '.join(w).replace('Dj','J').replace('dj','j')
OT=re.compile(r'(ovich|yevich|evich|ovna|yevna|evna|ich|ichna)$')
def uzn(p):
    n=urllib.parse.unquote(p['w'].split('/wiki/')[-1]).replace('_',' '); n=re.sub(r'\s*\(.*','',n); n=re.sub("[ʻʼ‘’`]","'",tr(n) if CYR.search(n) else n)
    w=n.split()
    if len(w)==3 and OT.search(w[2]): w=[w[1],w[0]]
    elif len(w)==3 and OT.search(w[1]): w=[w[0],w[2]]
    elif len(w)==2 and re.search(r'(ov|ev|ova|eva|in|ina)$',w[0]) and not re.search(r'(ov|ev|ova|eva|iy|y)$',w[1]): w=[w[1],w[0]]
    return ' '.join(x[:1].upper()+x[1:] for x in w)
def nom(p):
    if p.get('w') and (p.get('uzb') or p.get('q') in QOL): return uzn(p)
    n=nom0(p)
    if not n: return n
    w=n.split()
    if len(w)==3 and p.get('ru') and CYR.search(p['ru']) and OT.search(w[1]): n=w[0]+' '+w[2]
    elif len(w)==3 and p.get('ru') and ',' in p['ru'] and OT.search(w[1]): n=w[0]+' '+w[2]
    return hx(n,p.get('en'))
def nom0(p):
    uz,ru,en=p.get('uz'),p.get('ru'),p.get('en')
    if uz and (p.get('uzb') and p.get('w')): return re.sub(r'[ʻʼ‘’`]',"'",tr(uz) if CYR.search(uz) else uz.split(',')[0])
    if ru:
        ru=re.sub(r'\s*\(.*?\)','',ru)
        if ',' in ru: a,b=ru.split(',',1); ru=b.strip()+' '+a.strip()
        if CYR.search(ru): return tr(ru)
    if uz: return tr(uz) if CYR.search(uz) else uz
    return en
DEM=dict(l.split(':') for l in """American:AQSh|French:Fransiya|German:Germaniya|Uzbekistani:O'zbekiston|Uzbek:O'zbekiston|Uzbekistan:O'zbekiston|Russian:Rossiya|British:Buyuk Britaniya|English:Angliya|Italian:Italiya|Soviet:SSSR|Japanese:Yaponiya|Spanish:Ispaniya|Austrian:Avstriya|Polish:Polsha|Ukrainian:Ukraina|Dutch:Niderlandiya|Swedish:Shvetsiya|Czech:Chexiya|Indian:Hindiston|Swiss:Shveysariya|Hungarian:Vengriya|Canadian:Kanada|Scottish:Shotlandiya|Chinese:Xitoy|Brazilian:Braziliya|Danish:Daniya|Israeli:Isroil|Estonian:Estoniya|Belgian:Belgiya|Australian:Avstraliya|Norwegian:Norvegiya|Irish:Irlandiya|Greek:Yunoniston|Finnish:Finlandiya|Romanian:Ruminiya|Georgian:Gruziya|South Korean:Janubiy Koreya|Turkish:Turkiya|Iranian:Eron|Persian:Eron|Bulgarian:Bolgariya|Serbian:Serbiya|Azerbaijani:Ozarbayjon|Belarusian:Belarus|Mexican:Meksika|Portuguese:Portugaliya|Croatian:Xorvatiya|Cuban:Kuba|Armenian:Armaniston|Slovenian:Sloveniya|Slovene:Sloveniya|Argentine:Argentina|Argentinian:Argentina|Egyptian:Misr|Kazakhstani:Qozog'iston|Kazakh:Qozog'iston|Chilean:Chili|South African:JAR|Lithuanian:Litva|Albanian:Albaniya|Latvian:Latviya|Slovak:Slovakiya|Welsh:Uels|New Zealand:Yangi Zelandiya|Peruvian:Peru|Jamaican:Yamayka|Moldovan:Moldova|Mongolian:Mo'g'uliston|Pakistani:Pokiston|Icelandic:Islandiya|Colombian:Kolumbiya|Flemish:Flandriya|Nigerian:Nigeriya|Thai:Tailand|Kenyan:Keniya|Uruguayan:Urugvay|Czechoslovak:Chexoslovakiya|Catalan:Ispaniya|Macedonian:Shimoliy Makedoniya|Ethiopian:Efiopiya|Tajikistani:Tojikiston|Tajik:Tojikiston|Tunisian:Tunis|Algerian:Jazoir|Syrian:Suriya|Iraqi:Iroq|Prussian:Prussiya|Senegalese:Senegal|Indonesian:Indoneziya|Venetian:Italiya|Florentine:Italiya|Austro-Hungarian:Avstriya-Vengriya|Ottoman:Usmonlilar davlati|Malaysian:Malayziya|Lebanese:Livan|Venezuelan:Venesuela|Kyrgyz:Qirg'iziston|Kyrgyzstani:Qirg'iziston|Vietnamese:Vyetnam|Ghanaian:Gana|Ivorian:Kot-d'Ivuar|Cameroonian:Kamerun|Bosnian:Bosniya|Turkmen:Turkmaniston|Baltic German:Boltiqbo'yi""".split('|'))
def dav(p):
    t=p.get('t') or ''
    for k in sorted(DEM,key=len,reverse=True):
        if re.match(r'(the )?(\d+\S* ?century )?'+k+r'\b',t): return DEM[k]
    m=re.search(r'\b('+'|'.join(sorted(DEM,key=len,reverse=True))+r')\b',t)
    return DEM[m[1]] if m else ''
# Wikidata inglizcha tavsifidagi kasb: odam aynan shu soha bilan tanilganini tekshiradi
KS=[('novelist','yozuvchi','adab'),('writer','yozuvchi','adab'),('author','yozuvchi','adab'),('poet','shoir','adab'),('playwright','dramaturg','adab'),('dramatist','dramaturg','adab'),('essayist','yozuvchi','adab'),
('linguist','tilshunos','til'),('philologist','filolog','til'),('lexicographer',"lug'atshunos",'til'),('turkologist','turkolog','til'),('orientalist','sharqshunos','til'),('translator','tarjimon','til'),
('composer','bastakor','mus'),('songwriter',"qo'shiq muallifi",'mus'),('pianist','pianinochi','mus'),('painter','rassom','san'),('sculptor','haykaltarosh','san'),('architect',"me'mor",'san'),('artist','rassom','san'),
('historian','tarixchi','tar'),('archaeologist','arxeolog','tar'),('archeologist','arxeolog','tar'),('jurist','huquqshunos','huq'),('lawyer','huquqshunos','huq'),('judge','sudya','huq'),('legal scholar','huquqshunos','huq'),
('economist','iqtisodchi','iqt'),('geographer','geograf','geo'),('explorer','sayyoh','geo'),('cartographer','kartograf','geo'),('navigator','dengiz sayyohi','geo'),('philosopher','faylasuf','fay'),
('pedagogue','pedagog','ped'),('educator','pedagog','ped'),('educationist','pedagog','ped'),('teacher',"o'qituvchi",'ped'),('engineer','muhandis','muh'),('astronaut','astronavt','muh'),('cosmonaut','kosmonavt','muh'),('inventor','ixtirochi','muh'),
('association football player','futbolchi','spo'),('footballer','futbolchi','spo'),('football player','futbolchi','spo'),('tennis','tennischi','spo'),('basketball','basketbolchi','spo'),('boxer','bokschi','spo'),('chess','shaxmatchi','spo'),('gymnast','gimnastikachi','spo'),('swimmer','suzuvchi','spo'),('judoka','dzyudochi','spo'),('wrestler','kurashchi','spo'),('sprinter','yuguruvchi','spo'),('runner','yuguruvchi','spo'),('athlete','yengil atletikachi','spo'),('jumper','yengil atletikachi','spo'),('thrower','yengil atletikachi','spo'),('hurdler','yuguruvchi','spo')]
QOL={'Q503340':'Uzbek poet, linguist and philosopher','Q797848':'Uzbek writer and poet','Q1884979':'Uzbek writer, playwright and pedagogue','Q11826':'geographer, historian and philosopher','Q1952656':'Uzbek writer and pedagogue'}
def kasblar(p):
    t=(p.get('t') or '').lower(); o=[]
    for en,uz,c in KS:
        m=re.search(r'\b'+en+r's?\b',t)
        if m and (c in p['c'] or p.get('t') in QOL.values()) or (m and c in ('til','tar') and p.get('uzb')): o.append((m.start(),uz,c))
    o.sort(); u=[];f=[]
    for _,a,c in o:
        if a not in u: u.append(a)
        if c not in f: f.append(c)
    return u,f
YOQ=re.compile(r'politician|president|prime minister|dictator|emperor|\bking\b|queen|pornograph|erotic|serial killer|terroris|murder|convict|criminal|nazi|fascis',re.I)
# zo'ravonlik va diktatura bilan tanilganlar bolalar saytida chiqmaydi
TAQIQ=set('Q123867 Q51552 Q41594 Q33391 Q4391082 Q352 Q855 Q23559 Q5816 Q60045 Q44329 Q46721 Q16410 Q7207 Q36591x Q1317 Q29179 Q37151 Q34660 Q123421 Q1394 Q43067 Q47906 Q57337 Q60029 Q16867x Q41568 Q46083 Q152245 Q8447 Q37155 Q1057 Q37123'.split())
M=collections.defaultdict(lambda:collections.defaultdict(list))
for q,p in P.items():
    p['q']=q
    if q in TAQIQ or not p.get('en') or not (p.get('e') or p.get('w')): continue
    kun={(b[0],b[1]) for b in p['b']}
    if len({k[0] for k in kun})!=1: continue
    b,cal=next(iter(kun)); m=re.match(r'^(\d{4})-(\d\d)-(\d\d)',b)
    if not m: continue
    y,mo,d=int(m[1]),m[2],m[3]
    if y>2006 or y<900: continue
    if p.get('pol') and y>(1930 if p.get('uzb') else 1880): continue
    if q in QOL: p['t']=QOL[q]
    if YOQ.search(p.get('t') or ''): continue
    if cal.endswith('1985786') and y<1582: # Yulian kuniga qaytarish — kitoblarda shu sana yoziladi
        jd=datetime.date(y,int(mo),int(d))-datetime.timedelta(days=(y-(1 if int(mo)<3 else 0))//100-(y-(1 if int(mo)<3 else 0))//400-2); y,mo,d=jd.year,'%02d'%jd.month,'%02d'%jd.day
    n=nom(p)
    if not n or CYR.search(n) or len(n)>48: continue
    kasb,f=kasblar(p)
    if not f: continue
    k=mo+'-'+d
    if n=='Zulfiya': k='03-01'
    if n=='Bobur': n='Zahiriddin Muhammad Bobur'
    if n in ('Abdulhafiz Jalolov','Shuhrat Bobojonov'): continue # siyosatchi
    it={'n':n,'e':p['en'],'y':y,'f':f,'t':(' va '.join(kasb[:2]).capitalize())+(' · '+dav(p) if dav(p) else ''),'_s':p['s']+((25 if f==['spo'] else 70) if p.get('uzb') and dav(p) in ("O'zbekiston",'SSSR','') else 0)}
    if p.get('d') and re.match(r'^\d{4}',p['d']): it['dy']=int(p['d'][:4])
    if p.get('w'): it['wu']=p['w']
    elif p.get('e'): it['we']=p['e']
    M[k[:2]][k].append(it)
tot=0;cat=collections.Counter()
for mm,D in sorted(M.items()):
    o={}
    for k,l in sorted(D.items()):
        l.sort(key=lambda x:-x['_s']); c=collections.Counter(); r=[]
        for x in l:
            if any(c[f]<5 for f in x['f']):
                for f in x['f']: c[f]+=1
                r.append({a:b for a,b in x.items() if a!='_s'})
        o[k]=r; tot+=len(r)
        for f in c: cat[f]+=1
    json.dump(o,open(f'{OUT}/boshqa-{mm}.json','w'),ensure_ascii=False,separators=(',',':'))
print(tot,'kishi; turkum bor kunlar:',dict(cat))
