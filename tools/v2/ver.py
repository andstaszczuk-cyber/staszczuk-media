import json,glob,os
n=0;bad=[]
P={o['uuid']:o for o in json.load(open('/tmp/grid/plan.json'))}
for f in sorted(glob.glob('/tmp/claude-tool-results/15f347c5-91bf-5fb6-9554-9d4e5a189d34/toolu_*.txt'),key=os.path.getmtime):
    try: d=json.load(open(f))['data']
    except Exception: continue
    if not isinstance(d,dict) or d.get('uuid') not in P: continue
    o=P[d['uuid']]; n+=1
    ok=d['text']==o['text'] and d['publicationDate']['dateTime']==o['dt'] and len(d['media'])==5 and {x['network'] for x in d['providers']}==set(o['nets'])
    if not ok: bad.append((o['k'],d['text']==o['text'],len(d['media'])))
print('podmienione',n,'do sprawdzenia',bad)
