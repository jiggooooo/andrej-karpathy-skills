# Untertitel-Chunks (1–3 Wörter), ein Akzentwort pro Satz; Jeff-Sätze (g) rot mit Namensschild
import json,re
ws=[w for w in json.load(open('audio/align2b.json'))['words'] if w['text'].strip()]
S=[];cur=[]
for w in ws:
    cur.append(w)
    if re.search(r'[.?!]“?$',w['text']) and not re.match(r'^\d{1,2}\.$',w['text']): S.append(cur);cur=[]
ACC=['1888.','Mörder,','Whitechapel.','ärmste','Gassen.','Nebel.','Licht.','31.','Frau.','Nichols.','Chapman.','Spur.','Brief.','Rote','Polizei','nicht.“','Ripper.','Angst.','30.','Nacht.','Zwei','Stride.','Eddowes.','weg.','Päckchen.','Brief.','Hölle.“','kannst.“','9.','Kelly.','letztes','auf.','Täter.','Geständnis.','Verhaftung.','hundert','heute.','Arzt?','Friseur?','Maler?','Prinz?','nie','Hause.','wirklich?','Kommentare.']
assert len(ACC)==len(S),(len(ACC),len(S))
# Wer spricht (Satz-Index): Jeff verzerrt, Ben und Lina mit eigener Kinderstimme (kids.py)
WHO={14:'JACK',15:'JACK',26:'JACK',27:'JACK'}
out=[]
for k,Sn in enumerate(S):
    a=ACC[k]; assert a in [w['text'] for w in Sn],(k,a)
    ph=[];c=[]
    for j,w in enumerate(Sn):
        c.append(w)
        if re.search(r'[:,]$',w['text']) and j<len(Sn)-1: ph.append(c);c=[]
    if c: ph.append(c)
    inq=False
    for P in ph:
        inq=inq or P[0]['text'].startswith('„')
        who=WHO.get(k) if (k not in (14,26) or inq) else None; g=who in ('JEFF','JACK')
        m=len(P); kk=-(-m//3); base,extra=divmod(m,kk); sizes=[base+(1 if q<extra else 0) for q in range(kk)]
        p=0
        for sz in sizes:
            G=P[p:p+sz]; p+=sz; tx=[w['text'] for w in G]
            out.append({'s':G[0]['start'],'e':G[-1]['end'],'w':tx,'a':a if a in tx else None,'g':g,'who':who,'k':k})
json.dump(out,open('chunks.json','w'),ensure_ascii=False)
print(len(out)); print(' | '.join(((c['who'] or '')+':' if c['who'] else '')+' '.join(c['w']) for c in out))
