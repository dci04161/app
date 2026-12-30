# 공용 스크립트 8개 — '오픽의 신' 공용 스크립트(뼈대·핵심 문장) + 'OPIc AL 정리 자료' PDF 팁(시작 필러·중간 필러·감정 표현·
# 구체적 디테일·마무리 문장)을 섞은 IM3~IH 버전. {슬롯}만 바꿔 여러 주제에 재사용. {open}=시작 문장(답변별 연결 문장으로 교체)

M = {}

M['COVID'] = """{open}
A few years ago, during the COVID-19 pandemic, {plans}.
Honestly, I was so disappointed, but there was nothing I could do.
It made me realize how much the virus could affect our daily lives in Korea.
First, people tried to minimize contact with others as much as possible.
They avoided crowded places, like restaurants and the subway during rush hour.
Since I live alone, I stayed home most of the time, and to be honest, I felt pretty lonely.
Most importantly, people paid more attention to personal hygiene.
You know, everyone washed their hands all the time and used hand sanitizers everywhere.
Also, we had to wear masks in public, even in the hot summer.
Luckily, the pandemic is over now, and people have gradually returned to their normal routines.
Overall, I think it reminded people of the importance of staying healthy.
Personally, I felt so relieved when everything went back to normal.
So yeah, that's what I remember about those days."""

M['SICK'] = """{open}
I remember when I had a bad stomachache after eating something{where}.
I think I ate too fast because I was so hungry. I should not have done that.
Eventually, I got indigestion, and it was pretty bad.
I had an upset stomach, and I felt like throwing up.
I also had a fever, and I felt light-headed.
I broke out in a cold sweat, and my face was very pale.
Honestly, I felt really miserable.{alone}
So I looked for some medicine {home}, but I couldn't find any.
I had to drag myself to a drugstore nearby.
I told the pharmacist about my symptoms and how I felt, and he gave me something that would make me feel better.
After that, I came back {home2}, took the medicine and stayed in bed all day.
{end}
Overall, it was a very unpleasant experience.
So, since then, I always try to eat slowly, especially when I'm starving.
That's all I wanted to say, haha."""

M['FOOD'] = """{open}
{when}, I had a get-together with {people}.
We went to a nice {place} that I found on Instagram.
When we got there, there was a long line, but luckily, we only waited about ten minutes.
We picked a table, looked over the menu, and chose a few dishes, including a combo menu.
Once the food came out, we started eating right away, because I was starving.
And you know what? Everything tasted amazing. Honestly, it was out of this world.
I particularly liked the texture of the {food}. It was very tender and juicy.
The sauce and seasoning were well-balanced, which made the food even better.
We also had some {drink} with the meal, and it went really well with the food.
We talked and laughed for almost three hours.
Looking back, it was a very enjoyable dinner, and I was really satisfied with the whole experience.
I'd definitely like to go back there again."""

M['BATTERY'] = """{open}
I remember when my phone died {when}.
I was about to {what}.
But since my phone was dead, I couldn't. I was totally stuck.
Honestly, I was so frustrated, and I wish I had charged it properly the night before.
{extra}
I got home eventually and juiced up the phone right away.
Since then, I always carry around my charger or a battery pack.
It's a bit of a hassle, but, you know, gotta do what I gotta do.
I wish phone batteries lasted longer, though.
I do tons of stuff with my phone all day long, like checking maps, listening to music and watching videos.
So it runs out of battery quite often.
So yeah, that's my battery story, haha."""

M['MOVIE'] = """{open}
I watched a Hollywood movie called Transformers with my friend in the theater.
It was a huge box-office hit all over the world.
It's about giant robots from another planet that can change into cars.
It was directed by Michael Bay, and Shia LaBeouf played the main character.
I also remember seeing it all over the news, because the movie got a lot of media attention and hype.
Personally, I really enjoyed the storyline.
The good robots, the Autobots, fight against the bad robots to protect the Earth.
My favorite character was Bumblebee, a yellow car that turns into a robot. He was cool and cute at the same time.
What impressed me the most was the special effects.
When the cars changed into robots, I was totally blown away. It was mind-blowing.
There were also a lot of intense action scenes, and the soundtrack matched the mood really well.
Honestly, when I came out of the theater, I felt so excited, like a little kid.
Overall, it was very entertaining, and I would definitely say it was one of the most memorable movies I've ever seen."""

M['CHANGE'] = """{open}
Well, I think the way people {activity} has changed a lot compared to the past.
In the past, people used to {old}.
It took a lot of time, and honestly, it was kind of a hassle.
But these days, people {new} more often.
Most of the time, they use mobile {app} to {purpose}.
Personally, I really like that I can check the latest information online or through apps.
You can see {benefit} in advance, which makes the whole process much easier.
Because of that, everything feels well-organized when I {act}.
It helps people decide {decide} more easily, so they don't waste too much time.
Overall, the whole experience is very smooth and hassle-free.
{downside}
So yeah, that's basically how {ending}."""

M['ISSUE'] = """{open}
These days, many people are worried about rising prices, especially when it comes to {topic}.
To be honest, I don't follow the news that closely.
But one issue that really caught my attention is the rise in prices and interest rates due to global conflicts.
You know, tensions involving Iran and the United States seem to have affected the global economy.
As a result, inflation has been rising steadily.
Prices of daily necessities, such as food and fuel, have gone up a lot.
This has made it harder for people to manage their everyday expenses.
{example}
In Korea, this has become a major social concern, and people are becoming more careful about spending money.
Personally, since I live alone, I can really feel that my living costs have gone up.
So I would say this has become one of the most talked-about issues when it comes to {topic}."""

M['ROUTINE'] = """{open}
I usually {freq}.
Most of the time, I use mobile {service} to {purpose}.
I really like that I can check the latest information online or through apps.
It's super convenient, and I find it really useful in my daily routine.
I can {feature} in advance, which makes the whole process much easier.
{detail}
Because of that, everything feels well-organized when I {act}.
It helps me decide {decide} more easily, so I don't waste too much time.
Overall, the whole experience is very smooth and hassle-free.
You know, using these {apps} is one of the most convenient ways to {enjoy}.
So yeah, that's basically {ending}."""

DEFAULTS = {
 'COVID': dict(open="Hmm, the COVID-19 pandemic... yeah, I remember those days really well.", plans="I had to cancel a lot of my plans"),
 'SICK': dict(open="Oh, I have one bad memory, haha.", where="", home="at home", home2="home",
              alone=" Since I live alone, there was no one to take care of me.", end=""),
 'FOOD': dict(open="Oh, I remember one really delicious meal.", when="A few weeks ago", people="my friends",
              place="Italian restaurant", food="fish", drink="beer"),
 'BATTERY': dict(open="Oh, this happens to me all the time, haha.", when="a couple of days ago", what="make a hair appointment on my phone",
                 extra="So I had to walk all the way to the hair salon to book it in person, and it was really annoying."),
 'MOVIE': dict(open="Hmm, a memorable movie... interesting. Let me see."),
 'CHANGE': dict(open="Hmm, how things have changed... that's a good question.", activity="do shopping",
                old="go to physical stores to buy something", new="shop online", app="shopping apps",
                purpose="buy things they need", benefit="various types of promotions going on", act="shop online",
                decide="what to buy", ending="the way people buy things has changed",
                downside="The only downside is that some older people, like my parents, still find these apps a little difficult."),
 'ISSUE': dict(open="Hmm, a big issue these days... let me see.", topic="eating out",
               example="For example, a simple lunch that used to cost about eight thousand won now costs more than ten thousand won."),
 'ROUTINE': dict(open="Well, let me tell you about my routine.", freq="listen to music almost every day", service="streaming services",
                 purpose="listen to music", feature="make my own playlist", act="listen to music", decide="what to listen to",
                 apps="streaming apps", enjoy="enjoy music", ending="how I listen to music these days",
                 detail="For example, I listen to upbeat songs on the bus, and calm music when I study, because it helps me get in the zone."),
}

def fill(name, **kw):
    d = dict(DEFAULTS[name]); d.update(kw)
    text = M[name].format(**d)
    return '\n'.join(l for l in text.split('\n') if l.strip())  # 빈 슬롯 줄 제거

COMMON_DOC_TITLE = "OPIc 스크립트 정리 - 공용 스크립트 (원문: 오픽의 신 공용 스크립트 + PDF 팁 결합)"
COMMON_ITEMS = [
 (1, "[공용 1] 경험 에피소드 - 코로나로 인한 일상의 여파 (계획 취소·예상 못한 일·뉴스·변화)", 'COVID',
  "시작 필러(Hmm, ... yeah, I remember) → 코로나 때 계획 취소 + 실망(disappointed) → 일상에 큰 영향 → ① 접촉 최소화, 붐비는 곳(식당·출퇴근 지하철) 피함 + 혼자 살아서 집에만, 외로움(lonely) ② 가장 중요: 개인위생(personal hygiene), You know 손 씻기·손 소독제, 여름에도 마스크 → 다행히 끝, 일상 회복 → Overall 건강의 중요성 → 안도(relieved) → So yeah 마무리"),
 (2, "[공용 2] 경험 에피소드 - 음식 먹고 아팠던 경험 (식사·음식점·여행·호텔·건강)", 'SICK',
  "시작(Oh, I have one bad memory, haha) → 복통 → 배고파 빨리 먹음, 그러지 말 걸(should not have) → 체함(indigestion), 속 뒤집힘·토할 것 같음 → 열·어지러움(light-headed), 식은땀(broke out in a cold sweat)·창백 → 비참(miserable) + 혼자 살아서 돌봐줄 사람 없음 → 약 없어서 약국까지 겨우 감(drag myself) → 약사에게 증상 설명 → 약 먹고 하루 종일 침대 → 불쾌한 경험 → 이후 천천히 먹음 → That's all I wanted to say"),
 (3, "[공용 3] 경험 에피소드 - 맛있는 음식을 먹었던 경험 (모임·식사·음식점·호텔·여행)", 'FOOD',
  "시작 → 몇 주 전 친구들과 모임(get-together), 인스타에서 찾은 이탈리안 → 줄 길었지만 10분 대기 → 자리·메뉴, 세트 포함 주문 → 배고파서 바로 먹음 → You know what? 다 최고, out of this world → 생선 식감 부드럽고 육즙(tender and juicy) → 소스·양념 균형(well-balanced) → 맥주와 찰떡(went really well) → 3시간 수다 → 즐겁고 만족, 또 가고 싶음"),
 (4, "[공용 4] 경험 에피소드 - 배터리 소진으로 불편했던 경험 (전화기·기술·쇼핑·예약·여행)", 'BATTERY',
  "시작(자주 그래 haha) → 며칠 전 폰 꺼짐 → 미용실 예약하려던 참 → 못 함, 완전 막힘(stuck) → 좌절(frustrated), 전날 충전할 걸(I wish I had charged) → [상황 디테일: 직접 걸어가서 예약, 짜증] → 집에서 바로 충전(juiced up) → 이후 충전기·보조배터리 → 귀찮지만 you know, gotta do what I gotta do → 배터리 오래갔으면 → 지도·음악·영상 하루 종일 → 자주 닳음 → So yeah 마무리"),
 (5, "[공용 5] 경험 에피소드 - 인상 깊게 본 영화: 트랜스포머 (영화·TV·좋아하는 배우·최근 본 것)", 'MOVIE',
  "시작 필러(Hmm, a memorable movie... interesting. Let me see) → 친구와 극장에서 트랜스포머, 세계적 흥행 → 차로 변신하는 외계 로봇 → 마이클 베이 감독, 샤이아 라보프 주연 → 뉴스에 많이 나옴(hype) → 줄거리: 오토봇이 지구 지킴 → 최애 범블비(노란 차, 멋있고 귀여움) → 가장 인상적: 특수효과, 압도됨(blown away)·mind-blowing → 액션·OST → 극장 나올 때 아이처럼 신남 → Overall 가장 기억에 남는 영화"),
 (6, "[공용 6] 14번 과거/현재 사회적 변화 유형 - 앱으로 바뀐 방식 (쇼핑·식품·여행·TV 등)", 'CHANGE',
  "시작 필러(Hmm, ... that's a good question) → 방식이 많이 변함 → 과거엔 직접 ~, 시간 걸리고 번거로움(hassle) → 요즘은 온라인, 모바일 앱 → 최신 정보 온라인·앱 → 미리 프로모션 확인, 과정 쉬워짐 → 정리된 느낌(well-organized) → 결정 쉬워 시간 낭비 X → 매끄럽고 번거롭지 않음(smooth and hassle-free) → 단점: 부모님 같은 어르신은 앱 어려워함 → So yeah 마무리 (파란 단어만 교체)"),
 (7, "[공용 7] 15번 시사 이슈/걱정 유형 - 물가·금리 상승 (외식·여행·모임 등)", 'ISSUE',
  "시작 필러(Hmm, a big issue... let me see) → 물가 상승 걱정, 특히 {주제} → 솔직히 뉴스 자세히 안 봄 → 눈에 띈 이슈: 국제 분쟁으로 물가·금리 상승 → You know, 이란·미국 긴장이 세계 경제에 영향 → 인플레이션 → 음식·연료 등 생필품↑ → 생활비 관리 어려움 → [예: 8천원 점심이 만원 넘음] → 한국 큰 사회적 걱정, 소비 신중 → 혼자 살아서 생활비 상승 체감 → {주제} 관련 가장 많이 얘기되는 이슈"),
 (8, "[공용 8] INT 유형2 - 평소 루틴/방법 (음악·쇼핑·배달·예약 등)", 'ROUTINE',
  "시작 → 보통 ~함(빈도) → 대부분 모바일 ~ 서비스 → 최신 정보 온라인·앱 → 엄청 편리, 일상에 유용 → 미리 ~(플레이리스트) 가능, 과정 쉬움 → [디테일 예: 버스에선 신나는 곡, 공부할 땐 잔잔한 곡, get in the zone] → 정리된 느낌 → 결정 쉬워 시간 낭비 X → 매끄럽고 번거롭지 않음 → 가장 편리한 방법 → So yeah 마무리 (파란 단어만 교체)"),
]
