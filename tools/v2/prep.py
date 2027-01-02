import json,glob,os,subprocess,sys
R='/tmp/claude-tool-results/15f347c5-91bf-5fb6-9554-9d4e5a189d34/'
T={'m':sys.argv[1],'s':sys.argv[2],'r':sys.argv[3]}
idx={}
for d in glob.glob('madry/[0-9]*'):
    try: idx[open(d+'/opis.txt').read().strip()[:80]]=d
    except FileNotFoundError: pass
cap={b:{} for b in 'sr'}
for b,n in (('s','sedzia'),('r','rodzina')):
    for d in glob.glob(n+'/2027-01-*'):
        try: cap[b][open(d+'/opis.txt').read().strip()[:60]]=os.path.basename(d)[8:10]
        except FileNotFoundError: pass
out=[]
for b,f in T.items():
    for p in json.load(open(glob.glob(R+f+'*')[0]))['data']:
        nn=[x['network'] for x in p['providers']]; t=(p.get('instagramData') if 'instagram' in nn else p.get('facebookData') or {}).get('type')
        if t!='POST' or any(x['status']!='PENDING' for x in p['providers']): continue
        day=p['publicationDate']['dateTime'][8:10]; k=b+day
        if b=='m':
            d=idx.get(p['text'].strip()[:80])
            if not d: print('BRAK',k,p['text'][:50]); continue
            ok=d
        else: ok=cap[b].get(p['text'].strip()[:60])==day
        out.append(dict(k=k,ok=ok,id=p['id'],uuid=p['uuid'],dt=p['publicationDate']['dateTime'],nets=[x['network'] for x in p['providers']],n=len(p.get('media') or []),text=p['text'],ig=p.get('instagramData'),fb=p.get('facebookData'),fc=p.get('firstCommentText',''),auto=p['autoPublish']))
json.dump(out,open('/tmp/grid/plan.json','w'),ensure_ascii=False)
for o in sorted(out,key=lambda o:o['dt']): print(o['dt'][5:16],o['k'],o['ok'],o['nets'],o['n'],repr(o['fc']),o['auto'],len(o['text']))
