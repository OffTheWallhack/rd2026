# heroc.py : writes the layer boxes into home.css (between /*VRSTVY*/ and /*KONIEC VRSTIEV*/) and saves the <picture> markup for index.html to r/hero.html
import json,os,re
H=os.path.dirname(os.path.abspath(__file__)); os.chdir(H)
K=('stena','logo','zem','zadne','robo','veci'); R={m:json.load(open(f'r/crop_{m}.json')) for m in ('tall','wide') if os.path.exists(f'r/crop_{m}.json')}
if 'wide' not in R: R['wide']=R['tall']
#      speed v, start offset v0 px, start scale, pointer depth d
M={'stena':(.22,0,1.05,-8),'logo':(.12,-34,.95,10),'zem':(0,16,1,5),'zadne':(.05,26,1,3),'robo':(0,40,1.04,6),'veci':(0,78,1.06,10)}
W={'stena':.16,'logo':.05,'zadne':.02}
css='/*VRSTVY*/\n'+' '.join(f".v-{k} {{ --l: {R['tall'][k]['l']:.2f}%; --o: {R['tall'][k]['t']:.2f}%; --w: {R['tall'][k]['w']:.2f}%; --v: {M[k][0]}; --v0: {M[k][1]}; --s0: {M[k][2]}; --d: {M[k][3]}; }}" for k in K)+' .sc img { transform-origin: 50% 100%; }\n@media (min-aspect-ratio: 1/1) { '+' '.join(f".v-{k} {{ --l: {R['wide'][k]['l']:.2f}%; --o: {R['wide'][k]['t']:.2f}%; --w: {R['wide'][k]['w']:.2f}%;{f' --v: {W[k]};' if k in W else ''} }}" for k in K)+' }\n/*KONIEC VRSTIEV*/'
p=H+'/../../assets/home.css'; s=open(p).read()
s=re.sub(r'/\*VRSTVY\*/.*?/\*KONIEC VRSTIEV\*/',lambda m:css,s,flags=re.S) if '/*KONIEC VRSTIEV*/' in s else s.replace('/*VRSTVY*/',css); open(p,'w').write(s)
A='Robert Ďurica stojí pri betónovej stene pod svojím 3D logom duriica, okolo neho skateboard, koleso, sprej a slúchadlá'; AE='Robert Ďurica standing by a concrete wall under his 3D duriica logo, with a skateboard, a wheel, a spray can and headphones around him'
h='<div class="sc">'
for k in K:
    t,w=R['tall'][k]['px'],R['wide'][k]['px']; al=f'alt="{A}" data-en-alt="{AE}"' if k=='logo' else 'alt=""'
    h+=f'<picture><source media="(max-aspect-ratio: 1/1)" srcset="img/brand/hero/tall_{k}.webp" width="{t[0]}" height="{t[1]}"><img class="v-{k}" src="img/brand/hero/wide_{k}.webp" width="{w[0]}" height="{w[1]}" {al}></picture>'
open('r/hero.html','w').write(h+'</div>'); print(sum(x['kb'] for x in R['tall'].values()),sum(x['kb'] for x in R['wide'].values()))
