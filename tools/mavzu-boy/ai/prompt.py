# Mavzu uchun AI so'rovi: python3 prompt.py t89 > so'rov.txt
import re,sys,html
id=sys.argv[1]
s=open('/home/claude/quvnoqdombogchalar/mashqlar.html',encoding='utf8').read()
st=s.find('<section class="topic" id="%s">'%id); en=s.find('</section>',st)
sec=s[st:en]
title=re.sub(r'<[^>]+>','',re.search(r'<h2>(.*?)</h2>',sec).group(1)).strip()
t=re.sub(r'<(br|/p|/li|/h3|/div)[^>]*>','\n',sec); t=html.unescape(re.sub(r'<[^>]+>','',t))
t=re.sub(r'\n\s*\n+','\n',t).replace('↑ Mundarijaga qaytish','').strip()
t=t.split('\n',1)[1] if '\n' in t else t
print(f"""Sen tajribali matematika o'qituvchisi va darslik muallifisan. Saytimizdagi quyidagi mavzu matni juda yuzaki. Uni o'zbek tilida (lotin yozuvida) maktab va texnikum o'quvchisi tushunadigan qilib to'liq va chuqur qayta yoz.

MAVZU: {title}

HOZIRGI MATN:
{t}

TALABLAR:
1) Tushuncha: aniq ta'rif, nima uchun kerak, hayotiy misol bilan.
2) Barcha asosiy formulalar, qoidalar va xossalar (formulalarni LaTeX bilan, $...$ ichida yoz), har biriga qisqa izoh.
3) Kamida 6 ta yechilgan misol: 2 ta oson, 2 ta o'rta, 2 ta murakkab — har biri qadamma-qadam, oxirida javob.
4) Ko'p uchraydigan xatolar (kamida 4 ta) va foydali maslahatlar.
5) Milliy sertifikat uslubidagi 5 ta test savoli (A, B, C, D variantli), to'g'ri javobi va qisqa yechimi bilan.
6) Mustaqil ishlash uchun 8 ta mashq (oson → qiyin), javoblari bilan.
Faqat mavzu mazmunini Markdown formatida yoz, kirish so'zlarisiz. Barcha hisob-kitoblarni tekshir — xato bo'lmasin.""")
