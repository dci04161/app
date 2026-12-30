import json, importlib.util, datetime, re, sys
def load(p):
    spec=importlib.util.spec_from_file_location(p[:-3],p); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
C=load('common.py'); FR=load('frames.py'); RF=load('refs.py'); OVM=load('overrides.py')
Q=json.load(open('qdump.json'))
d=json.load(open('base_v2.json'))   # v2 = 교재 재구성 + 조깅·걷기 + 공용 1~8
MASTER_NO={'COVID':1,'SICK':2,'FOOD':3,'BATTERY':4,'MOVIE':5,'CHANGE':6,'ISSUE':7,'ROUTINE':8}
CO={name:ol for _,_,name,ol in C.COMMON_ITEMS}
# 공용 문서에 틀 9~17 추가
cd=[x for x in d['docs'] if '공용 스크립트' in x['title']][0]
cd['items']=[it for it in cd['items'] if it['no']<=8]
for it in cd['items']:
    it['scripts'][0]['common']=it['no']
for no,header,name,ol in FR.FRAME_ITEMS:
    cd['items'].append({'no':no,'header':header,'questions':[],'scripts':[{'label':'','text':FR.ffill(name),'outline':ol,'original':'','common':no}]})
cd['title']="OPIc 스크립트 정리 - 공용 스크립트 (원문: 오픽의 신 공용 스크립트 + PDF 팁 결합 · 틀 9~17은 PDF 팁 기반 앱 작성)"
# 참고 스크립트 문서
rd={'kind':'general','title':"OPIc 스크립트 정리 - 참고 스크립트 (원문 없음 - 공용 스크립트 뼈대 + 주제 요소)",'items':[]}
for qid,(frame,el,kw) in RF.R.items():
    assert qid in Q, qid
    if frame in MASTER_NO:
        text=C.fill(frame,**kw); no=MASTER_NO[frame]
        slots=', '.join(f'{k}={v}' for k,v in kw.items() if k!='open')
        ol=f"🧩 {OVM.NAMES[frame]} 사용" + (f" (바꾼 부분: {slots})" if slots else '') + " · 시작 문장은 이 질문에 맞게 교체 → " + CO[frame]
    else:
        text=FR.ffill(frame,**kw); no=FR.FRAME_NO[frame]
        name=FR.FRAME_NAMES[frame]
        ol=f"🧩 {name} 사용" + (f" (주제 요소: {' · '.join(el)})" if el else '') + " → " + FR.FRAME_OUTLINE[frame]
    assert '{' not in text and '}' not in text, (qid,text)
    q=Q[qid]
    rd['items'].append({'no':qid,'header':f"[참고] {q['topic']} · {q['tl']}",'questions':[q['text']],
        'scripts':[{'label':'','text':text,'outline':ol,'original':'','common':no}]})
d['docs'].insert(len(d['docs'])-1, rd)
d['version']=3
d['createdAt']=datetime.datetime.now(datetime.timezone.utc).isoformat().replace('+00:00','Z')
d['note']=d['note']+' | v3: 교재 답변이 없던 질문 119개에 참고 스크립트(공용 뼈대 + 주제 요소) 추가, 유형별 공용 틀 9~17(묘사·개인 비교·롤플레이 질문/해결·에바 질문·자기소개·사회 이슈·순서형 루틴·일반 경험) 추가. 모든 질문에 참고 스크립트 제공. 각 답변의 common = 사용한 공용 스크립트 번호'
json.dump(d,open(sys.argv[1],'w'),ensure_ascii=False,indent=0)
print('refs',len(rd['items']),'common items',len(cd['items']),'docs',len(d['docs']))
