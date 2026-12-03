# Untertitel-Chunks (1–3 Wörter), ein Akzentwort pro Satz; Jeff-Sätze (g) rot mit Namensschild
import json,re
ws=[w for w in json.load(open('audio/align2.json'))['words'] if w['text'].strip()]
S=[];cur=[]
for w in ws:
    cur.append(w)
    if re.search(r'[.?!]“?$',w['text']): S.append(cur);cur=[]
ACC=['Killer.“','Klassenfahrt.','Harz.','vier.','Betten.','Lina,','Zettel','Licht','antworte','niemals','lacht.','Grusel-Story.“','zwölf.','offen.','nasse','Barfuß.','Bett.','auf.','still.','„Psst.','Schläfst','nichts.','zwei.','Kratzen.','Messer,','einunddreißig.','vibriert.','sechs.','ihr?“','nicht','atmet','Licht','eins.','Dummes.','zählst.','Eins.','Zwei.','Drei.','Vier.','Fünf.','Fünf','vier','bewegt','Weißes','Augenlider.','Grinsen','gezählt.“','Tür.','Abgeschlossen.','außen.','schlafen.“','Morgen','Vierundzwanzig.','fünfundzwanzig.','neuer','gezählt?','Kommentare.']
assert len(ACC)==len(S),(len(ACC),len(S))
JEFF={0,46}
out=[]
for k,Sn in enumerate(S):
    a=ACC[k]; assert a in [w['text'] for w in Sn],(k,a)
    ph=[];c=[]
    for j,w in enumerate(Sn):
        c.append(w)
        if re.search(r'[:,]$',w['text']) and j<len(Sn)-1: ph.append(c);c=[]
    if c: ph.append(c)
    for P in ph:
        g=k in JEFF or (k==50 and P[0]['text']=='„Geh')
        m=len(P); kk=-(-m//3); base,extra=divmod(m,kk); sizes=[base+(1 if q<extra else 0) for q in range(kk)]
        p=0
        for sz in sizes:
            G=P[p:p+sz]; p+=sz; tx=[w['text'] for w in G]
            out.append({'s':G[0]['start'],'e':G[-1]['end'],'w':tx,'a':a if a in tx else None,'g':g,'k':k})
json.dump(out,open('chunks.json','w'),ensure_ascii=False)
print(len(out)); print(' | '.join(('*' if c['g'] else '')+' '.join(c['w']) for c in out))
