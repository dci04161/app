# 공용 틀 9~17 — 앱 자체 작성 (OPIc AL 정리 자료 PDF 팁 기반: 시작 필러·감정 표현·구체적 디테일·마무리 문장)
# 오픽의 신 공용 스크립트(1~8)에 없는 유형(묘사·개인 비교·롤플레이·에바 질문·자기소개·사회 이슈·순서형 루틴·일반 경험)용 뼈대.
# {슬롯}만 이 질문의 주제 요소로 채움. 빈 슬롯 줄은 자동 삭제.

F = {}

F['DESC'] = """{open}
{s1}
{s2}
{s3}
{s4}
{best}
{feel}
Overall, {ending}"""

F['COMPARE'] = """{open}
Well, {topic} has changed a lot over the years.
When I was {young}, {p1}
{p2}
Back then, {p3}
But these days, {n1}
{n2}
I think the biggest reason is that {reason}
{feel}
So yeah, that's how {ending}."""

F['ASK'] = """{open}
{plan}
First, {q1}
Second, {q2}
Third, {q3}
{q4}
{extra}
{close}"""

F['SOLVE'] = """{open}
{sorry}
{problem}
{detail}
So I have a few ideas.
First, {alt1}
Or, {alt2}
{alt3}
{ask}
{close}"""

F['EVA'] = """{hi}
I'd like to ask you a few questions.
First, {q1}
Second, {q2}
Third, {q3}
And lastly, {q4}
I'm really curious, so please let me know. Thanks!"""

F['INTRO'] = """{open}
I live alone in an apartment in {city}, and I really like living on my own.
These days, {status}
In my free time, I enjoy {hobby1}.
{hobby2}
{detail}
I'm the kind of person who {personality}.
{extra}
So yeah, that's a little bit about me."""

F['ISSUE2'] = """{open}
To be honest, I don't follow the news that closely.
But one issue that really caught my attention is {issue}.
{cause}
As a result, {effect}
{effect2}
For example, {example}
I think {solution}
{solution2}
Personally, {personal}
So I hope {ending}"""

F['ROUTINE2'] = """{open}
I usually {freq}.
First, {s1}
Then, {s2}
After that, {s3}
{s4}
{best}
{wrap}
So yeah, that's basically {ending}."""

F['EXP2'] = """{open}
I remember {when}.
{bg}
{bg2}
{then} {event}
{event2}
Honestly, I was so {emotion}.
{solve}
{after}
Looking back, {lesson}
So yeah, {ending}"""

FD = {
 'DESC': dict(open="Oh, my favorite cafe? Sure, let me tell you about it.",
   s1="It's a small cafe called Blue Moon, and it's just a five-minute walk from my place.",
   s2="When you walk in, you can smell fresh coffee right away.",
   s3="It has big windows, so it's really bright, and there are lots of plants everywhere.",
   s4="There are only about ten tables, so it's quiet and cozy.",
   best="What I like the most about it is the atmosphere. It's so calm and relaxing.",
   feel="Honestly, whenever I'm stressed out, I go there and just chill.",
   ending="it's my favorite place in my neighborhood."),
 'COMPARE': dict(open="Hmm, the past versus now... that's a good question.", topic="the way I listen to music",
   young="a teenager", p1="I listened to music on an MP3 player.", p2="I had to download songs one by one, which took so much time.",
   p3="I mostly listened to the same songs over and over again.", n1="I just use a streaming app on my phone.",
   n2="I can listen to almost any song, and the app even recommends new music for me.",
   reason="technology has made everything so easy.", feel="Honestly, I like the way I enjoy music now much better.",
   ending="my music life has changed"),
 'ASK': dict(open="Hi, I'm calling about the concert this weekend.", plan="I'm thinking about going with my friend, so I just want to get a few details.",
   q1="how much are the tickets? Is there a student or group discount?", q2="what time does the concert start, and when do the doors open?",
   q3="where is the venue? Is it close to a subway station?", q4="And lastly, can I bring a water bottle or some snacks?",
   extra="", close="That's all for now. Please call me back when you get this. Thanks!"),
 'SOLVE': dict(open="Hi, it's me.", sorry="I'm really sorry, but I have a problem.", problem="I'm afraid I can't make it to our dinner tonight.",
   detail="Something urgent just came up, and I have to take care of it right away.",
   alt1="how about meeting tomorrow night instead? I'll treat you to dinner.", alt2="we could have lunch this weekend, if that works for you.",
   alt3="If those don't work, just let me know when you're free.", ask="Which one works best for you?",
   close="Again, I'm really sorry. Please call me back when you get this."),
 'EVA': dict(hi="Oh, you like going to concerts too? That's great!", q1="what kind of concerts do you usually go to?", q2="who is your favorite singer?",
   q3="who do you usually go with?", q4="what was the best concert you've ever been to?"),
 'INTRO': dict(open="Hi, my name is Junho. Nice to meet you.", city="Seoul",
   status="I'm getting ready for a new job, so I'm pretty busy studying and preparing.",
   hobby1="watching movies and going to concerts", hobby2="I also listen to music all the time, especially K-pop and pop songs.",
   detail="And to stay healthy, I go jogging or take a walk in the park near my place a few times a week.",
   personality="likes to try new things, so I love traveling, both in Korea and abroad",
   extra="My dream is to travel all around the world someday."),
 'ISSUE2': dict(open="Hmm, an issue these days... let me see.", issue="the use of plastic",
   cause="These days, people order food and coffee to go a lot, so they use tons of plastic cups and containers.",
   effect="a lot of plastic ends up in the ocean, and it's really bad for the environment.",
   effect2="", example="I saw a news story about sea animals that got hurt because of plastic, and it really shocked me.",
   solution="the government should make stricter rules, like charging money for plastic bags and cups.",
   solution2="Also, each person can make small changes, like using a tumbler or an eco bag.",
   personal="I try to bring my own tumbler when I go to a cafe.", ending="more people will care about this problem."),
 'ROUTINE2': dict(open="My routine? Sure, let me walk you through it.", freq="go jogging in the park near my place three times a week",
   s1="I do some light stretching at home to warm up.", s2="I go to the park and jog for about thirty minutes.",
   s3="I walk slowly to cool down and drink a lot of water.", s4="When I get home, I take a shower right away.",
   best="The best part is that I feel so refreshed afterward.", wrap="It's a simple routine, but it really helps me stay healthy and relieve stress.",
   ending="how I usually do it"),
 'EXP2': dict(open="Oh, I have one story that I still remember.", when="when I went on a trip to Busan with my friends a few years ago",
   bg="We planned everything for weeks, and we were so excited.", bg2="On the first day, we went to Haeundae Beach.",
   then="But then,", event="it suddenly started raining really hard.", event2="We didn't bring umbrellas, so we got totally soaked.",
   emotion="disappointed, because we had so many plans for that day",
   solve="So we ran into a cafe nearby and waited for the rain to stop.",
   after="Actually, we ended up talking and laughing there for hours, and it was really fun.",
   lesson="it turned out to be one of the best memories of that trip.", ending="that's the story."),
}

FRAME_ITEMS = [
 (9, "[공용 틀 9] 묘사 유형 - 장소·사람·물건 설명 (모든 주제의 1번째 질문)", 'DESC',
  "시작 필러(Oh, ~? Sure, let me tell you about it) → 큰 그림: 이름·위치 → 디테일 ① 모습 ② 분위기 ③ 특징 → What I like the most is ~ → 감정(Honestly, ~) → Overall 한 줄 마무리"),
 (10, "[공용 틀 10] 과거 vs 현재 비교 - 나의 변화 (취향·방법·장소)", 'COMPARE',
  "시작 필러(Hmm, ... that's a good question) → ~ has changed a lot → When I was ~ (과거 ①②) → Back then ~ → But these days (현재 ①②) → 가장 큰 이유(the biggest reason is) → 감정(Honestly, ~) → So yeah 마무리"),
 (11, "[공용 틀 11] 롤플레이 11번 - 질문하기 (전화·직접 문의)", 'ASK',
  "인사 + 용건(I'm calling about ~) → 상황 한 줄(I'm thinking about ~, so I have a few questions) → First ~? → Second ~? → Third ~? → And lastly ~? → 마무리(That's all for now. Call me back. Thanks!)"),
 (12, "[공용 틀 12] 롤플레이 12번 - 문제 해결·대안 제시", 'SOLVE',
  "인사(Hi, it's me) → 사과 + 문제(I'm really sorry, but I have a problem) → 상황 설명 → So I have a few ideas → First ~ → Or ~ → If that doesn't work ~ → Which one works best for you? → 다시 사과 + 연락 부탁"),
 (13, "[공용 틀 13] 에바에게 질문하기 (Ask me three or four questions)", 'EVA',
  "Oh, you ~ too? That's great! → I'd like to ask you a few questions → First ~? → Second ~? → Third ~? → And lastly ~? → I'm really curious, let me know"),
 (14, "[공용 틀 14] 자기소개 (1번, 채점 안 됨 · 짧고 자연스럽게)", 'INTRO',
  "인사·이름 → 혼자 아파트 거주 → 요즘 하는 일 → 취미 ①②(서베이 항목: 영화·공연·음악) → 건강(조깅·걷기) → 성격(새로운 것 좋아함 → 여행) → 꿈 → So yeah 마무리"),
 (15, "[공용 틀 15] 15번 사회 이슈 - 원인·영향·해결 (환경·기술·사회 문제)", 'ISSUE2',
  "시작 필러(Hmm, ... let me see) → 솔직히 뉴스 자세히 안 봄 → 눈에 띈 이슈 → 원인 → As a result 영향 ①② → For example 뉴스·내 경험 → 해결 ① 정부·회사 ② 개인 → Personally 나는 ~ → So I hope 마무리"),
 (16, "[공용 틀 16] 루틴 - 순서대로 설명 (First → Then → After that)", 'ROUTINE2',
  "시작(Sure, let me walk you through it) → 빈도(I usually ~) → First → Then → After that → (마지막 단계) → The best part is ~ → 도움 되는 점(it really helps me ~) → So yeah 마무리"),
 (17, "[공용 틀 17] 경험 이야기 - 일반 (언제·누구·무슨 일·감정·해결·느낀 점)", 'EXP2',
  "시작(Oh, I have one story) → 언제·어디·누구(I remember when ~) → 배경 ①② → But then 사건 → 감정(Honestly, I was so ~) → 해결 → 그 뒤 → Looking back 느낀 점 → So yeah 마무리"),
]

import re as _re
FRAME_NAMES = {name: f"공용{no} " + _re.split(r' - | \(', h.split('] ', 1)[1])[0].strip() for no, h, name, _ in FRAME_ITEMS}
FRAME_NO = {name: no for no, _, name, _ in FRAME_ITEMS}
FRAME_OUTLINE = {name: ol for _, _, name, ol in FRAME_ITEMS}


def ffill(name, **kw):
    d = dict(FD[name]); d.update(kw)
    if name == 'EXP2' and d.get('then', '').rstrip().endswith(('?', '.', '!')) and d.get('event'):
        d['event'] = d['event'][0].upper() + d['event'][1:]  # 'And you know what? The …'
    missing = [k for k in kw if '{' + k + '}' not in F[name]]
    assert not missing, (name, missing)
    text = F[name].format(**d)
    return '\n'.join(l.strip() for l in text.split('\n') if l.strip())
