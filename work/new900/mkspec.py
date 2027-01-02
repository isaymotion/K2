import json
ids='ch31-01 ch31-02 ch31-03a ch31-03b ch14-01 ch14-02 ch14-03 ch14-04 ch14-05a ch14-05b ch14-06 ch14-07'.split()
T={'ch31-01':"Section 31.1: who is at risk of suicide, how to ask, how to plan for safety, and what prevention and postvention do, with the WHO 2021 and US 2024 figures.",
'ch31-02':"Section 31.2: treatment of the suicidal person, from assessment and safety planning to therapies, medicines, hospital care and liability.",
'ch31-03a':"Section 31.3a: the emergency psychiatric interview, medical causes, and the calm and safe handling of agitation.",
'ch31-03b':"Section 31.3b: intoxication, withdrawal, abuse, sexual assault and legal duties in the emergency service, with Philippine reporting laws beside the US rules.",
'ch14-01':"Section 14.1: fear, anxiety and disorder, and how the anxiety disorders changed in DSM-5.",
'ch14-02':"Section 14.2: how each anxiety disorder presents, and how to tell them apart.",
'ch14-03':"Section 14.3: how common the anxiety disorders are and who gets them, with the Global Burden of Disease 2023 update.",
'ch14-04':"Section 14.4: transmitters, hormones, neuropeptides, genes and inflammation in anxiety.",
'ch14-05a':"Section 14.5a: the fear circuits, from the amygdala to the prefrontal cortex.",
'ch14-05b':"Section 14.5b: what brain scans show in each anxiety disorder, and why they do not diagnose one.",
'ch14-06':"Section 14.6: cognitive behavioral therapy and exposure, explained step by step.",
'ch14-07':"Section 14.7: medicines and other physical treatments for anxiety. Correction: glaucoma is not a contraindication to beta-blockers."}
ent=[];
for i in ids: ent+=json.load(open(f'/home/claude/k2work/{i}/entry.json'))['entries']
items=[dict(type='chapter',text=T[i],ch=i) for i in ids]
F=lambda ch,t: items.append(dict(type='correction',text=t,ch=ch))
F('ch07-07a',"Section 7.7a: what the EEG-based concussion measure is cleared for. It is an aid and not a stand-alone test.")
F('ch08-01a',"Section 8.1a: PANS and PANDAS, with the 2025 report of the American Academy of Pediatrics.")
F('ch58-02',"Section 58.2: when it is acceptable to search for a patient online.")
F('ch58-01',"Section 58.1: the Dusky standard asks about present ability and rational understanding.")
F('ch07-09a',"Section 7.9a: the first use of television in psychiatry was in 1959.")
F('ch12-17b',"Section 12.17b: how ICD-11 classifies catatonia.")
json.dump(dict(entries=ent,items=items),open('/home/claude/k2work/new900/spec.json','w'),indent=1)
