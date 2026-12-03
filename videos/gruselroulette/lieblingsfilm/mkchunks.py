# Untertitel-Chunks (1–3 Wörter), ein Akzentwort pro Satz; Ghostface-Sätze (g) werden als roter Anruf-Untertitel gezeigt
import json,re
ws=[w for w in json.load(open('audio/align2.json'))['words'] if w['text'].strip()]
lines=open('audio/plain.txt').read().strip().split('\n'); i=0; S=[]
for l in lines:
    n=len(l.split()); L=ws[i:i+n]; i+=n; cur=[]
    for w in L:
        cur.append(w)
        if re.search(r'[.?!]“?$',w['text']): S.append(cur);cur=[]
    if cur: S.append(cur)
GH={9,14,15,17,18,27,28,30,41,42,46}
ACC={0:'23:48.',1:'allein',2:'Popcorn',3:'Film',4:'Handy.',5:'Unbekannte',6:'ran.',7:'„Hallo?',8:'Wer',10:'lachst.',11:'Falsche',12:'auf.',13:'Sofort',16:'Herz',19:'Fenster.',20:'Nebel.',21:'ihn.',22:'Maske.',23:'Garten.',24:'Fenster.',25:'winkt',26:'Handy',29:'nicht.“',31:'weg.',32:'knarrt',33:'selbst',34:'Wohnzimmer.',35:'Sofa.',36:'Hinterkopf.',37:'Maske.',38:'nicht',39:'vibriert.',40:'Nachricht:',43:'Licht',44:'atmet.',45:'Ohr.',47:'Schrei.',48:'Stille.',49:'leeres',50:'Popcorn.',51:'Handy',52:'winkt',53:'DEIN',54:'Kommentare'}
out=[]
for k,Sn in enumerate(S):
    g=k in GH; a=ACC.get(k)
    if not g: assert a in [w['text'] for w in Sn],(k,a)
    ph=[];c=[]
    for j,w in enumerate(Sn):
        c.append(w)
        if re.search(r'[:,]$',w['text']) and j<len(Sn)-1: ph.append(c);c=[]
    if c: ph.append(c)
    for P in ph:
        m=len(P); kk=-(-m//3); sizes=[m//kk+(1 if q>=kk-m%kk else 0) for q in range(kk)] if m%kk else [m//kk]*kk
        p=0
        for sz in sizes:
            G=P[p:p+sz]; p+=sz; tx=[w['text'] for w in G]
            out.append({'s':G[0]['start'],'e':G[-1]['end'],'w':tx,'a':a if (a in tx) else None,'g':g})
json.dump(out,open('chunks.json','w'),ensure_ascii=False)
print(len(out)); print(' | '.join(('*' if c['g'] else '')+' '.join(c['w']) for c in out))
