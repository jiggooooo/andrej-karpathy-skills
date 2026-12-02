import json,re
d=json.load(open('audio/align2.json')); ws=[w for w in d['words'] if w['text'].strip()]
acc="roulette heute ghostface scream 23:41 ersten mia nie zettel telefon klingelt unbekannt lieblings-horrorfilm auf wieder nie wer dreißig babysitter mitternacht regeln jemanden fragen licht dunkeln elf türen zählst vier falsch fünf aus offen keine mia kinderzimmer leer kichert reißt mund verstecken richtig an drei leer weißt auf lampe taschenlampe schwarz stille haustür eltern endlich lächelt aufpassen mia hinter blass oma aus dran".split()
norm=lambda s:re.sub(r'[„“".,?!]|:$','',s).lower()
sents=[];cur=[]
for w in ws:
    cur.append(w)
    if re.search(r'[.?!]“?$',w['text']): sents.append(cur);cur=[]
if cur: sents.append(cur)
assert len(sents)==len(acc),(len(sents),len(acc))
out=[]
for S,a in zip(sents,acc):
    n=len(S); k=-(-n//3); sizes=[n//k+(1 if i>=k-n%k else 0) for i in range(k)] if n%k else [n//k]*k
    ai=[i for i,w in enumerate(S) if norm(w['text'])==a]; assert ai,(a,[w['text'] for w in S]); ai=ai[0]
    ph=[];c=[]
    for j,w in enumerate(S):
        c.append(j)
        if re.search(r'[:,]$',w['text']) and j<n-1: ph.append(c);c=[]
    if c: ph.append(c)
    for P in ph:
        m=len(P); k=-(-m//3); sizes=[m//k+(1 if q>=k-m%k else 0) for q in range(k)] if m%k else [m//k]*k
        i=0
        for sz in sizes:
            idx=P[i:i+sz]; g=[S[q] for q in idx]
            out.append({'s':g[0]['start'],'e':g[-1]['end'],'w':[w['text'] for w in g],'a':S[ai]['text'] if ai in idx else None}); i+=sz
json.dump(out,open('chunks.json','w'),ensure_ascii=False)
print(len(out)); print(' | '.join(' '.join(c['w']) for c in out))
