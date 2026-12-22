# Životopis v dvoch jazykoch: cv-robert-durica-sk.pdf a cv-robert-durica.pdf. Spustenie: python3 tools/cv/cv.py
# Fotky sú desk.jpg a portrait.jpg, podpis sign.png je len lokálne (nie je v repozitári), bez neho sa vynechá.
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "downloads"))
from zaklad import *
HERE = os.path.dirname(os.path.abspath(__file__))
T = {
'en': dict(
 lang='en', roles='AI helper · Event producer · CG operator · Graphic designer · Brand builder · DJ · Jack of all trades',
 profile='Versatile creative with a background in marketing, branding, graphic design, live broadcast graphics and event production. Today I drive the Red Bull event car, run my own events and build AI tools that save me and other people time.',
 profile2='I learn fast, I like dynamic environments and I keep my promises. Sometimes I say no, but that’s because I have another solution to think through.',
 exp_h='Expertise', exp=['<b>AI tools and automation</b> built on real work and real data','<b>event production</b>, from idea to stage','<b>live graphics (CG)</b> and data for broadcasts','<b>creative marketing</b> that people actually notice','<b>brand identities</b> and <b>graphic design</b> for digital &amp; print','reliable help with <b>video production and livestreams</b>'],
 work_h='Work experience',
 jobs=[
  ('Red Bull','Event car driver · Event producer','05/2024 – present',['Driving the event car (Zubor, Sugga), producing smaller events, production assistant on big ones.','Freak x Yzomandias: pop-up production with the event car.']),
  ('Own projects','Founder · Organiser · Builder','2024 – present',['<b>GOSko</b>: co-organiser and host of the Game of Skate series in Bratislava and Žilina (2026), brand and partners.','<b>Drop Ups</b>: my own pop-up events on mobile stages, e.g. KALAMITA, a winter rave under a bridge in Bratislava.','<b>Event Hub</b> (live) and <b>Questwave</b> (beta): apps I build with AI.','<b>AI help</b> for small businesses, students and anyone lost in AI.']),
  ('Futbalic','Logo · Marketing · Match production','2024 – 2025',['Visual identity, marketing and production of matches.']),
  ('RECIN – Broadcast Your Event','Camera operator · CG operator · Graphic designer','01/2023 – 09/2023',['Main camera at several Kaufland Children’s Festival events, ski races and smaller events; CG operation, graphic design and livestream production.']),
  ('REPUBLEAGUE','Co-founder · Brand builder · Marketing specialist · Content production','09/2020 – 04/2023',['Co-founded REPUBLEAGUE and grew it from a fun Instagram into an esports brand and tournament: marketing, social media, livestreaming, content, online events and video editing.','Built a complete tournament system in a spreadsheet, wired to the live graphics.']),
  ('Motor-Car Group','Online marketing specialist · Graphic designer · Photography','2019 – 2020',['Online marketing, graphics and DTP for Mercedes-Benz, KIA, Fiat and Jeep.']),
  ('142 DESIGN','Founder · Graphic designer','2011 – present',['Graphic design, logos and print for clients such as Summit Motors Slovakia, T.O.P. AUTO Bratislava, Hotel BRATISLAVA, Holiday Inn Bratislava, Slovkarpatia Group, Winfinity Esport Team and Sound Healing Slovakia. Today 142 design s.r.o. also invoices my AI services.']),
 ],
 esp_h='Esport production projects', esp=[('ESL IEM Cologne 2022 (B&nbsp;stream)','CG operator'),('REPUBLEAGUE Season 1, 2, 3','CG designer, CG operator, graphic designer'),('Champion of Champions Tour 2023','CG operator'),('Drone Champions League 2022','CG operator, data operator')],
 oth_h='Other production projects', oth=[('REVERS PRODUCTION','production assistant'),('WPT Prime Liechtenstein 2023','CG designer, CG operator, data operator'),('EPT Cyprus 2023','CG and camera'),('Futbalic 2024 – 2025','match production')],
 edu_h='Education', edu=[('Pan-European University of Bratislava','Faculty of Mass Media, Bachelor’s degree','2013 – 2017'),('Gymnasium of Ladislav Novomeský','Bratislava','')],
 sk_h='Skillset', skills=[
  ('Graphic design','since 2011','Adobe Photoshop, Illustrator and Premiere Pro. Graphics and design for all kinds of media.'),
  ('Marketing','since 2019','Strategy and brand building, mostly esports and gaming, but also car dealerships, hotels and restaurants.'),
  ('AI tools','since 2022','Claude Code, Grok, ChatGPT, Midjourney. I build working apps with AI, like Event Hub and Questwave.'),
  ('Event production','since 2024','Concept, tech, logistics and stage building, from pop-ups to big brand events.'),
  ('CG design &amp; operation','2020 – 2023','Live graphics in broadcasts and events with CharacterWorks, NewBlue and GT Title Designer, driven by live data.'),
  ('Live-stream production','since 2020','vMix and OBS Studio, camera work and editing.'),
  ('Project management','','Overseeing tasks and timelines of a production team so projects get done.'),
  ('Office software','','Google Docs and Microsoft Office for documentation, communication and data for CG.'),
  ('DJing and hosting','now and then','Drum &amp; bass, jungle, hip hop, rap, techno. Hosting events like GOSko.'),
 ],
 lang_h='Languages', langs=[('English','B2'),('German','learning'),('Slovak','native')],
 more_h='Also', more=['Driving licence B','Happy to travel','Bratislava'],
 field_h='From the field', field=[('sugga-roof','Red Bull event car'),('dcl-control','DCL control room'),('gosko-mic','Hosting GOSko')],
 closing='My journey has been marked by continuous learning and a relentless pursuit of excellence in every project I take on. I thrive in dynamic environments, love working with like-minded people and I’m driven by bringing creative ideas to life. I’m looking for people and teams to work with and to show what AI can do today. Let’s connect.',
 date='5 October 2026', more_on='More, with photos and videos:',
),
'sk': dict(
 lang='sk', roles='AI pomocník · Event producent · CG operátor · Grafický dizajnér · Brand builder · DJ · Všetko v jednom',
 profile='Všestranný kreatívec so skúsenosťami z marketingu, brandingu, grafického dizajnu, live grafiky do prenosov a event produkcie. Dnes jazdím s Red Bull event autom, robím vlastné eventy a s AI staviam nástroje, ktoré šetria čas mne aj iným.',
 profile2='Rýchlo sa učím, mám rád dynamické prostredie a dodržím, čo sľúbim. Niekedy poviem nie, ale to preto, že mám v hlave iné riešenie, ktoré si chcem premyslieť.',
 exp_h='V čom som dobrý', exp=['<b>AI nástroje a automatizácia</b> na reálnej práci a reálnych dátach','<b>event produkcia</b>, od nápadu po stage','<b>live grafika (CG)</b> a dáta do prenosov','<b>kreatívny marketing</b>, ktorý si ľudia všimnú','<b>vizuálna identita</b> a <b>grafický dizajn</b> pre web aj tlač','spoľahlivá pomoc pri <b>video produkcii a livestreamoch</b>'],
 work_h='Pracovné skúsenosti',
 jobs=[
  ('Red Bull','Event car driver · Event producent','05/2024 – dnes',['Jazdím s event autom (Zubor, Sugga), produkujem menšie eventy, na veľkých som produkčný asistent.','Freak x Yzomandias: produkcia pop-upu s event autom.']),
  ('Vlastné projekty','Zakladateľ · Organizátor · Staviteľ','2024 – dnes',['<b>GOSko</b>: spoluorganizátor a moderátor série Game of Skate v Bratislave a Žiline (2026), značka a partneri.','<b>Drop Ups</b>: vlastné pop-up eventy na mobilných stageoch, napríklad KALAMITA, zimný rave pod mostom v Bratislave.','<b>Event Hub</b> (live) a <b>Questwave</b> (beta): appky, ktoré staviam s AI.','<b>Pomoc s AI</b> pre malé firmy, študentov a každého, kto sa v AI stratil.']),
  ('Futbalic','Logo · Marketing · Produkcia zápasov','2024 – 2025',['Vizuálna identita, marketing a produkcia zápasov.']),
  ('RECIN – Broadcast Your Event','Kameraman · CG operátor · Grafický dizajnér','01/2023 – 09/2023',['Hlavná kamera na viacerých podujatiach Kaufland Detský festival, lyžiarske preteky a menšie akcie; CG, grafika a produkcia livestreamov.']),
  ('REPUBLEAGUE','Spoluzakladateľ · Brand builder · Marketing · Tvorba obsahu','09/2020 – 04/2023',['Spoluzaložil som REPUBLEAGUE a zo zábavného Instagramu z neho vyrástla esports značka a turnaj: marketing, sociálne siete, livestreamy, obsah, online eventy a strih videa.','Postavil som kompletný turnajový systém v tabuľke, prepojený s live grafikou.']),
  ('Motor-Car Group','Online marketing · Grafický dizajnér · Fotografia','2019 – 2020',['Online marketing, grafika a DTP pre Mercedes-Benz, KIA, Fiat a Jeep.']),
  ('142 DESIGN','Zakladateľ · Grafický dizajnér','2011 – dnes',['Grafika, logá a tlačoviny pre klientov ako Summit Motors Slovakia, T.O.P. AUTO Bratislava, Hotel BRATISLAVA, Holiday Inn Bratislava, Slovkarpatia Group, Winfinity Esport Team a Sound Healing Slovakia. Dnes cez 142 design s.r.o. fakturujem aj služby s AI.']),
 ],
 esp_h='Esportové produkcie', esp=[('ESL IEM Cologne 2022 (B&nbsp;stream)','CG operátor'),('REPUBLEAGUE Season 1, 2, 3','CG dizajnér, CG operátor, grafický dizajnér'),('Champion of Champions Tour 2023','CG operátor'),('Drone Champions League 2022','CG operátor, dátový operátor')],
 oth_h='Ďalšie produkcie', oth=[('REVERS PRODUCTION','produkčný asistent'),('WPT Prime Liechtenstein 2023','CG dizajnér, CG operátor, dátový operátor'),('EPT Cyprus 2023','CG a kamera'),('Futbalic 2024 – 2025','produkcia zápasov')],
 edu_h='Vzdelanie', edu=[('Paneurópska vysoká škola, Bratislava','Fakulta masmédií, bakalársky titul (Bc.)','2013 – 2017'),('Gymnázium Ladislava Novomeského','Bratislava','')],
 sk_h='Zručnosti', skills=[
  ('Grafický dizajn','od 2011','Adobe Photoshop, Illustrator a Premiere Pro. Grafika a dizajn pre všetky médiá.'),
  ('Marketing','od 2019','Stratégia a budovanie značky, hlavne esports a gaming, ale aj autosalóny, hotely a reštaurácie.'),
  ('AI nástroje','od 2022','Claude Code, Grok, ChatGPT, Midjourney. S AI staviam fungujúce appky, napríklad Event Hub a Questwave.'),
  ('Event produkcia','od 2024','Koncept, technika, logistika a stavba stage, od pop-upov po veľké eventy značiek.'),
  ('CG dizajn a operátor','2020 – 2023','Live grafika do prenosov a eventov v CharacterWorks, NewBlue a GT Title Designer, poháňaná živými dátami.'),
  ('Produkcia livestreamov','od 2020','vMix a OBS Studio, kamera a strih.'),
  ('Projektový manažment','','Dohľad nad úlohami a termínmi produkčného tímu, aby sa veci dotiahli.'),
  ('Kancelársky softvér','','Google Docs a Microsoft Office na dokumentáciu, komunikáciu a dáta pre CG.'),
  ('DJ a moderovanie','občas','Drum &amp; bass, jungle, hip hop, rap, techno. Moderovanie eventov ako GOSko.'),
 ],
 lang_h='Jazyky', langs=[('Angličtina','B2'),('Nemčina','učím sa'),('Slovenčina','rodná')],
 more_h='Navyše', more=['Vodičák sk. B','Rád cestujem za prácou','Bratislava'],
 field_h='Z terénu', field=[('sugga-roof','Red Bull event auto'),('dcl-control','Réžia DCL'),('gosko-mic','Moderujem GOSko')],
 closing='Moja cesta je o neustálom učení a o tom, aby každý projekt bol dotiahnutý naozaj dobre. Darí sa mi v dynamickom prostredí, rád robím s ľuďmi, ktorí to cítia podobne, a baví ma meniť kreatívne nápady na skutočné veci. Hľadám ľudí a tímy na spoluprácu a chcem im ukazovať, čo dnes dokáže AI. Ozvi sa.',
 date='5. októbra 2026', more_on='Viac aj s fotkami a videami:',
),
}
CSS2 = '''
.p{padding:0 14mm 14mm}body{font-size:9.4pt;line-height:1.38}h1,h2{text-wrap:balance}
.hero{position:relative;margin:0 -14mm;height:54mm;background-color:#0B0B10;background-repeat:no-repeat;background-size:100% 100%,100% 100%,auto 124%;background-position:0 0,0 0,right 40%;color:#fff}.hero h1{position:absolute;left:14mm;bottom:14mm;margin:0;color:#fff;font-size:52pt;line-height:.9;max-width:none}.hero .r{position:absolute;left:14mm;bottom:7.4mm;margin:0;font:600 9.4pt/1.2 Barlow}.hero .d{position:absolute;right:14mm;top:9mm;height:13mm}
.kon{margin:0 -14mm;padding:3.4mm 14mm;background:#E30406;color:#fff;display:flex;justify-content:space-between;font:600 9.2pt/1.2 Barlow}.kon a{color:#fff;text-decoration:none}
.st{display:grid;grid-template-columns:1fr 56mm;gap:8mm;margin-top:5.5mm}.lead{font-size:11pt;line-height:1.42;color:#09090E;margin:0 0 1.6mm}.sl{color:#55535B}h2{font-size:17.5pt;margin:4mm 0 1.8mm}.st>div>h2:first-child,.vpravo h2:first-child{margin-top:0}
.job{padding:1.9mm 0 2.1mm;border-top:.3mm solid #DCD8CF;break-inside:avoid}.job .t{display:flex;justify-content:space-between;align-items:baseline;gap:4mm}.job b.n{font-size:11.4pt}.job .w{font:600 8.8pt/1 Barlow;color:#C00305;white-space:nowrap}.job .r{color:#55535B;margin:0 0 .7mm;font-size:9pt}.job li,.ex li{margin:.5mm 0;padding-left:3.8mm}.job li::before,.ex li::before{width:1.5mm;height:1.5mm;top:1.7mm}.job ul,.ex{margin:0}
.vpravo{background:#F2F0EB;border-radius:4.6mm;padding:4.4mm 4.6mm 4mm;align-self:start}.it{padding:1.15mm 0;border-top:.3mm solid #DCD8CF;line-height:1.3}.it b{display:block}.it span{color:#55535B;font-size:8.8pt}
.zr{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm}.zr .k{padding:2.4mm 3.2mm 2.6mm;border-radius:3.4mm}.zr .k.t p{color:#DEDDE3}.zr b{font-size:10.8pt;line-height:1.2}.zr small{margin:0 0 .6mm;font-size:8.4pt}.zr p{font-size:8.8pt;line-height:1.32}
.ch{display:flex;flex-wrap:wrap;gap:1.6mm}.ch span{padding:1.1mm 3mm 1.3mm;border-radius:4mm;background:#17171C;color:#fff;font:600 9pt/1.2 Barlow}.dv{display:grid;grid-template-columns:1fr 1fr;gap:8mm}
.fo{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm}.fo figure{margin:0}.fo img{width:100%;aspect-ratio:1/.82;object-fit:cover;object-position:50% 22%;border-radius:3.6mm;display:block;filter:grayscale(1) contrast(1.08)}.fo figcaption{font:600 9pt/1.2 Barlow;margin-top:1.4mm}
.zav{display:grid;grid-template-columns:1fr 46mm;gap:8mm;align-items:end;margin-top:4mm;padding-top:3.4mm;border-top:.3mm solid #DCD8CF}.zav p{font-size:9.9pt;line-height:1.42;margin-bottom:1.4mm}.zav img{width:44mm;display:block;margin:0 0 1mm auto}.zav small{display:block;text-align:right;color:#55535B;font-size:8.6pt}.p2{padding-top:12mm}.jo{grid-template-columns:1fr 1.5fr;gap:7mm}.vpravo h2{font-size:15pt;margin:3.6mm 0 1.4mm}.jo .job{border-top:0;border-bottom:.3mm solid #DCD8CF}
'''
WEB = 'durica.si'
def html(L):
    t = T[L]; it = lambda x: ''.join(f'<div class="it"><b>{a[0]}</b><span>{a[1]}{" · " + a[2] if len(a) > 2 and a[2] else ""}</span></div>' for a in x)
    job = lambda x: ''.join(f'<div class="job"><div class="t"><b class="n">{n}</b><span class="w">{w}</span></div><p class="r">{r}</p><ul>' + ''.join(f'<li>{i}</li>' for i in li) + '</ul></div>' for n, r, w, li in x)
    desk = Image.open(os.path.join(HERE, 'desk.jpg')).convert('RGB'); D = subor("img/brand/duriica-D.svg", "image/svg+xml").replace("", ""); podpis = os.path.join(HERE, 'sign.png')
    foto = ''.join(f'<figure><img src="{obr(f"img/{f}.webp", 520)}" alt=""><figcaption>{c}</figcaption></figure>' for f, c in t['field'])
    n = t['jobs']; hd = lambda i: f'<div class="ft"><span>Robert Ďurica · {"CV" if L == "en" else "životopis"}</span><a href="https://{WEB}">{WEB}</a><span>{i} / 2</span></div>'
    return f'''<section class="p"><div class="hero" style="background-image:linear-gradient(90deg,#0B0B10 21%,#0B0B1000 46%),linear-gradient(0deg,#0B0B10E6 4%,#0B0B1000 44%),url({jpg(desk, 86)})"><h1>Robert<br>Ďurica</h1><p class="r">{t['roles']}</p></div>
<div class="kon"><a href="mailto:rdurica1995@gmail.com">rdurica1995@gmail.com</a><a href="tel:+421908109541">+421 908 109 541</a><a href="https://{WEB}">{WEB}</a><a href="https://www.linkedin.com/in/durica">linkedin.com/in/durica</a><span>Bratislava · 1995</span></div>
<div class="st"><div><p class="lead">{t['profile']}</p><p class="sl">{t['profile2']}</p><h2>{t['work_h']}</h2>{job(n[:5])}</div>
<div class="vpravo"><h2>{t['exp_h']}</h2><ul class="ex">{''.join(f'<li>{x}</li>' for x in t['exp'])}</ul><h2>{t['esp_h']}</h2>{it(t['esp'])}<h2>{t['oth_h']}</h2>{it(t['oth'])}</div></div>{hd(1)}</section>
<section class="p p2"><div class="dv jo">{job(n[5:])}</div><h2>{t['sk_h']}</h2><div class="zr">{''.join(f'<div class="k{" t" if i in (2, 3) else ""}">{f'<small>{w}</small>' if w else ''}<b>{a}</b><p>{p}</p></div>' for i, (a, w, p) in enumerate(t['skills']))}</div>
<div class="dv"><div><h2>{t['edu_h']}</h2>{it(t['edu'])}</div><div><h2>{t['lang_h']}</h2><div class="ch">{''.join(f'<span>{a} · {b}</span>' for a, b in t['langs'])}</div><h2>{t['more_h']}</h2><div class="ch">{''.join(f'<span>{m}</span>' for m in t['more'])}</div></div></div>
<h2>{t['field_h']}</h2><div class="fo"><figure><img src="{obr(os.path.join(HERE, "portrait.jpg"))}" alt=""><figcaption>Robert Ďurica</figcaption></figure>{foto}</div>
<div class="zav"><div><p>{t['closing']}</p><p><b>{t['more_on']}</b> <a style="color:#C00305;font-weight:700;text-decoration:none" href="https://{WEB}/kto-som/">{WEB}/kto-som</a></p></div><div>{f'<img src="{b64(open(podpis, "rb").read(), "image/png")}" alt="">' if os.path.exists(podpis) else ''}<small>Robert Ďurica · {t['date']}</small></div></div>{hd(2)}</section>'''
if __name__ == '__main__':
    export(strany(html('sk'), 'Robert Ďurica – životopis', 'sk', CSS2), 'cv-robert-durica-sk.pdf', 'na-stiahnutie/cv.webp', 600)
    export(strany(html('en'), 'Robert Ďurica – CV', 'en', CSS2), 'cv-robert-durica.pdf')
