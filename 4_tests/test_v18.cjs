// v1.8 테스트: 복습 목록 삭제·되돌리기 / 새 시험 뒤에도 문항 유지 / 추천 답변 규칙 (가짜 마이크·가짜 Gemini)
const { chromium } = require('playwright');
const U = process.env.APP_URL || 'http://localhost:8812/';
const fs = require('fs'); const FILE = require('path').join(__dirname, '../2_scripts/opic_scripts_IM3-IH.json');
const errors = []; const ok = (c, m) => { console.log(c ? 'ok' : 'FAIL', m); if (!c) errors.push(m); };
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const ctx = await b.newContext({ viewport: { width: 412, height: 900 }, permissions: ['microphone'] });
  let prompt = ''; let delay = 0;
  await ctx.route(/generativelanguage\.googleapis\.com/, async (r) => {
    prompt = JSON.parse(r.request().postData()).contents[0].parts[0].text;
    if (delay) await new Promise((x) => setTimeout(x, delay));
    const obj = { transcript: 'I like music.', summary_ko: '요약', estimated_level: 'IH', scores: { task: 4 }, improved_answer: 'I like music a lot.', improved_answer_ko: '음악 좋아', learner_voice_ko: '담담함', kept_ko: ['음악을 좋아한다는 점'], used_ko: ['chill out - 푹 쉬다'], added_ko: ['<b>집에서</b> 듣는다는 내용'], answer: 'Note answer.', changes_ko: ['추가: 없음'] };
    await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(obj) }] } }] }) }).catch(() => {});
  });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => { errors.push('pageerror ' + e.message); console.log('PAGEERROR', e.message); });
  await p.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = (u) => setTimeout(() => { u.onstart?.(); u.onend?.(); }, 50); });
  const go = async (h) => { await p.goto(U + h); await p.waitForTimeout(500); };
  await go('#/');
  await p.evaluate(async () => {
    await (await import('./js/settings.js')).saveSettings({ apiKey: 'K', voiceMode: 'device', autoRecord: true });
    const db = await import('./js/db.js');
    const qids = ['home.d1', 'home.r1', 'movie.d1', 'tv.d1'];
    const s = (id, title, createdAt) => db.put('sessions', { id, title, mode: 'practice', qids, answers: qids.map(() => null), index: 2, createdAt, finishedAt: null });
    const a = (id, sessionId, qid, lv, createdAt, status = 'done') => db.put('attempts', { id, sessionId, qid, qtype: 'desc', topic: 'home', qtext: 'q', createdAt, duration: 70, status, feedback: status === 'done' ? { estimated_level: lv, scores: { task: 3 }, grammar_errors: [] } : null });
    await s('s1', '지난 연습', 1e12); await s('s2', '새 시험', 1.1e12);
    await a('a1', 's1', 'home.d1', 'IM2', 1e12); await a('a2', 's1', 'home.r1', 'IM2', 1e12 + 1); await a('a3', 's1', 'movie.d1', 'IM1', 1e12 + 2);
    await a('b1', 's2', 'home.d1', 'IH', 1.1e12); await a('b2', 's2', 'home.r1', 'IM3', 1.1e12 + 1); await a('b3', 's2', 'tv.d1', '', 1.1e12 + 2, 'analyzing'); await a('b4', 's2', 'tv.r1', 'AL', 1.1e12 + 3);
  });
  const vis = () => p.$$eval('.retry-item', (e) => e.filter((x) => x.checkVisibility()).map((x) => x.querySelector('[data-one]').dataset.one).join(','));
  // 2. 내역 유지
  await p.reload(); await p.waitForTimeout(600); let t = await p.innerText('#view');
  ok(t.includes('분석 대기 1개'), '채점 중 꺼진 답변이 분석 대기에 보임');
  ok(t.includes('전에 하던 연습·시험 1개') && (await p.innerHTML('#moreResume')).includes('지난 연습'), '이전 진행 세션 유지');
  await go('#/retry');
  ok(await vis() === 'movie.d1,home.r1,home.d1', '점수가 오른 문항도 계속 보임: ' + await vis());
  await p.click('.retry-item:has([data-one="home.d1"]) summary');
  ok((await p.$$('.retry-item:has([data-one="home.d1"]) .list-item')).length === 2, '지난 기록 2개 모두 표시');
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/retry.png', fullPage: true });
  // 1. 삭제·되돌리기
  await p.click('[data-hide="movie.d1"]'); await p.waitForTimeout(300);
  ok(await vis() === 'home.r1,home.d1', '삭제 → 목록에서 빠짐');
  ok(await p.evaluate(async () => !!(await (await import('./js/db.js')).get('attempts', 'a3'))), '삭제해도 기록은 남음');
  await p.reload(); await p.waitForTimeout(500);
  ok(await vis() === 'home.r1,home.d1', '앱을 다시 열어도 삭제 유지');
  await go('#/'); ok((await p.innerText('#view')).includes('(1문항)'), '홈 복습 개수 반영');
  await go('#/review/s1'); ok((await p.innerText('[data-act=low]')).includes('(2)'), '시험 결과의 낮은 점수 연습에서도 제외');
  await go('#/retry'); await p.click('[data-sec=hidden] > summary'); await p.click('[data-unhide="movie.d1"]'); await p.waitForTimeout(300);
  ok(await vis() === 'movie.d1,home.r1,home.d1', '되돌리기');
  // 연습 도중 삭제: 2문항 중 첫 문항 삭제 → 다음 문항 → 마지막 삭제 → 복습 화면
  await p.click('[data-act=few]'); await p.waitForTimeout(600);
  ok((await p.innerText('#dropBtn')).includes('복습에서 삭제'), '연습 화면 삭제 버튼');
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/runner.png' });
  await p.click('#playBtn'); await p.waitForSelector('#stopBtn:not(.hidden)');
  await p.click('#dropBtn'); await p.click('#sheet [data-x=yes]'); await p.waitForTimeout(700);
  ok((await p.innerText('.runner')).includes('문항 2 / 2'), '삭제 후 다음 문항');
  await p.click('#dropBtn'); await p.click('#sheet [data-x=yes]'); await p.waitForTimeout(700);
  ok(await p.evaluate(() => location.hash) === '#/retry' && await vis() === 'home.d1', '모두 삭제 → 복습 화면: ' + await vis());
  // 예시 파일이 없어도 채점되는지는 아래 z1 분석 전후로 확인
  const ex = await p.evaluate(async (txt) => {
    const S = await import('./js/scripts.js'); const A = await import('./js/analysis.js'); const Q = await import('./js/questions.js');
    const none = await A.referenceExamples(Q.getQuestion('home.d1'));
    await S.importScripts(txt);
    await (await import('./js/db.js')).put('notes', { qid: 'home.d1', text: 'MY SAVED NOTE', memo: '', history: [], updatedAt: 1 });
    const all = await Promise.all(Q.allQuestions().map(async (q) => (await A.referenceExamples(q)).length));
    const r = await S.scriptsFor(Q.getQuestion('home.d1'));
    return { none, fit: r.items[0].scripts[0].text.slice(0, 120), min: Math.min(...all), max: Math.max(...all), n: all.length };
  }, fs.readFileSync(FILE, 'utf8'));
  ok(ex.none === '', '스크립트를 안 불러왔으면 예시 없이 진행');
  ok(ex.min > 200, `모든 질문(${ex.n})에 예시 전달 · 길이 ${ex.min}~${ex.max}자`);
  // 답변 후 피드백 화면에서 삭제 + 3. 프롬프트·표시
  await p.click('[data-one="home.d1"]'); await p.waitForTimeout(500);
  await p.click('#playBtn'); await p.waitForSelector('#stopBtn:not(.hidden)'); await p.waitForTimeout(1500);
  await p.click('#stopBtn'); await p.waitForSelector('[data-act=toNote]', { timeout: 15000 });
  t = await p.innerText('#view');
  ok(t.includes('추천 답변 (IM3~IH)') && t.includes('내 답변에서 살린 것') && t.includes('준비한 예시에서 가져온 표현') && t.includes('<b>집에서</b>'), '살린 것·예시 표현·보탠 것 표시');
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/fb.png', fullPage: true });
  ok(prompt.includes('PRIORITY 1 - A genuinely useful IM3-IH') && prompt.includes('Easy to pronounce') && prompt.indexOf('REFERENCE EXAMPLES (if given)') < prompt.indexOf('PRIORITY 3') && prompt.includes('nuance') && !prompt.includes('IM2 to IH') && prompt.includes('Speaking-style tips') && !prompt.includes('undefined'), '피드백 프롬프트 규칙');
  ok(prompt.includes(ex.fit) && prompt.includes('MY SAVED NOTE') && prompt.includes('[Shared script:'), '채점 요청에 맞춤 예시·공용·내 예시 포함');
  await p.click('[data-act=dropReview]'); await p.waitForTimeout(200);
  ok(!(await p.$('[data-act=dropReview]')) && await p.evaluate(async () => (await import('./js/settings.js')).settings().retryHidden.includes('home.d1')), '피드백 화면에서 삭제');
  await p.evaluate(async () => (await import('./js/notes.js')).improveNote('home.d1', 'my draft', 'polish'));
  ok(prompt.includes('PRIORITY 1') && prompt.includes('my draft') && prompt.includes(ex.fit) && !prompt.includes('MY SAVED NOTE') && !prompt.includes('IM2'), '내 예시 다듬기 프롬프트');
  // AI 예시 답변: 예전 답변은 안내 표시, 새로 만들면 준비한 예시 반영
  await p.evaluate(async () => (await import('./js/db.js')).put('samples', { qid: 'home.d1', answer: 'OLD SAMPLE', answer_ko: '', structure_ko: [], key_expressions: [], tip_ko: '' }, 'home.d1'));
  await p.click('[data-act=sample]'); await p.click('#sheet [data-ex=ai]'); await p.waitForTimeout(400);
  t = await p.innerText('#sheet .ai-out'); ok(t.includes('OLD SAMPLE') && t.includes('예시를 참고하기 전'), 'AI 예시: 예전 답변 안내');
  await p.click('#sheet [data-ex=again]'); await p.waitForTimeout(700);
  t = await p.innerText('#sheet .ai-out'); ok(t.includes('Note answer.') && t.includes('준비한 예시에서 가져온 표현') && !t.includes('예시를 참고하기 전'), 'AI 예시: 새로 만들기·표현 표시');
  ok(prompt.includes('Write a model answer') && prompt.includes(ex.fit) && prompt.includes('MY SAVED NOTE') && prompt.includes('[Shared script:') && prompt.includes('PRIORITY 1 - A genuinely') && !prompt.includes('IM2') && !/undefined|\$\{/.test(prompt), 'AI 예시 프롬프트에 준비한 예시 포함');
  // 예전 피드백(새 항목 없음)도 열림
  await go('#/attempt/a1'); ok((await p.innerText('#view')).includes('추천 답변'), '예전 기록 열림');
  // 일반 연습·모의고사에는 삭제 버튼 없음
  for (const mode of ['practice', 'mock']) {
    await p.evaluate(async (m) => (await import('./js/views/runner.js')).startSession({ mode: m, title: 'x', qids: ['home.d1', 'tv.d1'] }), mode); await p.waitForTimeout(500);
    ok(await p.$('#playBtn') && !(await p.$('#dropBtn')), mode + ': 삭제 버튼 없음');
  }
  // 분석 중 삭제한 기록은 되살아나지 않음
  delay = 1500;
  const back = await p.evaluate(async () => {
    const db = await import('./js/db.js'); const A = await import('./js/analysis.js');
    const src = (await db.getAll('attempts')).find((x) => x.sessionId !== 's1' && x.sessionId !== 's2');
    const blob = await db.get('audio', src.id);
    await db.put('audio', blob, 'z1'); await db.put('attempts', { ...src, id: 'z1', status: 'recorded', feedback: null });
    const job = A.analyzeAttempt('z1'); await new Promise((r) => setTimeout(r, 700)); await db.del('attempts', 'z1'); await job;
    return !!(await db.get('attempts', 'z1'));
  });
  ok(!back, '분석 중 삭제한 기록이 되살아나지 않음');
  await b.close(); console.log('\nERRORS:', errors.length, errors);
})();
