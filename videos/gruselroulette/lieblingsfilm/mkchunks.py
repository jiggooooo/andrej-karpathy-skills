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
GH={10,15,16,18,19,28,29,31,42,43}
ACC={0:'23:48.',1:'allein',2:'Popcorn',3:'Film',4:'Handy.',5:'Unbekannte',6:'ran.',7:'„Hallo?',8:'Wer',9:'Unbekannte',11:'lachst.',12:'Falsche',13:'auf.',14:'Sofort',17:'Herz',20:'Fenster.',21:'Nebel.',22:'ihn.',23:'Maske.',24:'Garten.',25:'Fenster.',26:'winkt',27:'Handy',30:'nicht.“',32:'weg.',33:'knarrt',34:'selbst',35:'Wohnzimmer.',36:'Sofa.',37:'Hinterkopf.',38:'Maske.',39:'nicht',40:'vibriert.',41:'Nachricht:',44:'du.',45:'DEIN',46:'Kommentare'}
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
