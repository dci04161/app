// v1.7 기능 테스트: 참고 스크립트 패널 · 모의고사 문항별 바로 채점 · 복습(점수 낮은 문항)
const { chromium } = require('playwright');
const URL0 = 'http://localhost:8812/';
const FILE = require('path').join(__dirname, '../2_scripts/opic_scripts_IM3-IH.json');
const errors = [];
const log = (...a) => console.log(...a);
const ok = (c, m) => { if (!c) { errors.push(m); log('FAIL', m); } else log('ok', m); };
const LEVELS = ['IM2', 'IH', 'IM1', 'IM3', 'AL', 'IM2', 'IH', 'IM3', 'IL', 'IH', 'IM2', 'IH', 'IM3', 'IH', 'IM2'];
let fbCount = 0;
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const ctx = await b.newContext({ viewport: { width: 412, height: 900 }, permissions: ['microphone'] });
  await ctx.route(/generativelanguage\.googleapis\.com/, async (route) => {
    const body = route.request().postData() || '';
    let obj;
    if (body.includes('estimated_level')) {
      const lv = LEVELS[fbCount++ % LEVELS.length];
      const n = { IL: 2, IM1: 3, IM2: 3, IM3: 4, IH: 4, AL: 5 }[lv];
      await new Promise((r) => setTimeout(r, 400)); // 채점에 시간이 걸리는 상황
      obj = { transcript: 'I like music.', summary_ko: '요약', estimated_level: lv, scores: { task: n, fluency: n, grammar: n, vocabulary: n, structure: n, naturalness: n },
        priorities_ko: ['a'], grammar_errors: [], fluency: { fillers: [], hesitation_ko: '', pace_ko: '' }, structure: { followed: true, comment_ko: '' },
        memorized: { level: 'low', comment_ko: '' }, pronunciation: [], improved_answer: 'Better answer.', improved_answer_ko: '더 나은 답', useful_expressions: [] };
    } else obj = { answer: 'AI sample.', answer_ko: '샘플', structure_ko: ['도입'], key_expressions: [], tip_ko: '팁' };
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(obj) }] }, finishReason: 'STOP' }] }) });
  });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => { errors.push('pageerror ' + e.message); log('PAGEERROR', e.message); });
  p.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) log('console.error', m.text()); });
  await p.addInitScript(() => {
    if (window.speechSynthesis) window.speechSynthesis.speak = (u) => setTimeout(() => { u.onstart?.(); u.onend?.(); }, 60);
  });
  await p.goto(URL0 + '#/'); await p.waitForTimeout(800);
  await p.evaluate(async () => { const m = await import('./js/settings.js'); await m.saveSettings({ apiKey: 'TESTKEY', voiceMode: 'device', autoRecord: true }); });

  // ── 1. 스크립트 파일 v3 불러오기
  await p.goto(URL0 + '#/settings'); await p.waitForTimeout(700);
  await p.setInputFiles('#scriptFile', FILE); await p.waitForTimeout(3500);
  const meta = (await p.innerText('#view')).split('\n').find((l) => l.includes('불러옴')) || '';
  log(meta);
  ok(/참고 스크립트 있는 질문 565\/565/.test(meta), 'v3: 모든 질문(565) 참고 스크립트');
  ok(meta.includes('1.8.0') || (await p.innerText('#view')).includes('1.8.0'), 'version 1.8.0');

  // ── 2. 연습 화면 참고 패널 (교재 답변 없던 질문 → 참고 스크립트)
  await p.evaluate(async () => { const R = await import('./js/views/runner.js'); await R.startSession({ mode: 'practice', title: 't', qids: ['movie.d2'] }); });
  await p.waitForTimeout(900);
  ok(await p.$('#refBtn'), 'practice: 참고 버튼');
  await p.click('#refBtn'); await p.waitForTimeout(900);
  let ref = await p.innerText('#refPanel');
  ok(ref.includes('맞춤 예시') && ref.includes('공용 뼈대') && ref.includes('내 예시'), 'ref tabs');
  ok(ref.includes('CGV') && ref.includes('참고 스크립트 · 공용+주제'), 'fit: 참고 스크립트 movie.d2');
  ok(ref.includes('주제 요소') && ref.includes('공용9 묘사 유형'), 'fit: 주제 요소 + 공용 표시');
  ok((await p.$$('#refPanel .ref-steps li')).length >= 5, 'fit: 말할 순서 단계 목록');
  await p.click('#refPanel [data-t=common]'); await p.waitForTimeout(300);
  ref = await p.innerText('#refPanel');
  ok(ref.includes('추천') && ref.includes('묘사 유형'), 'common tab: 추천 = 공용 틀 9');
  await p.click('#refPanel [data-t=fit]'); await p.waitForTimeout(200);
  await p.check('#refPanel [data-rf=mode]'); await p.waitForTimeout(200);
  ok(await p.$eval('#refPanel .ref-body .ref-text', (e) => e.classList.contains('hidden')), '말할 순서만 보기 → 스크립트 숨김');
  await p.uncheck('#refPanel [data-rf=mode]'); await p.waitForTimeout(200);
  ok(!(await p.$eval('#refPanel .ref-body .ref-text', (e) => e.classList.contains('hidden'))), '다시 표시');
  await p.click('#refPanel [data-rf=toNote]'); await p.waitForTimeout(700);
  ref = await p.innerText('#refPanel');
  ok(ref.includes('CGV') && (await p.$('#refPanel [data-t=mine].on')), '✏️ 내 예시로 → 내 예시 탭');
  // 교재 답변이 있던 질문 + 공용 사용 답변
  await p.evaluate(async () => { const R = await import('./js/views/runner.js'); await R.startSession({ mode: 'practice', title: 't', qids: ['rp.L_performance.x0', 'tv.e1'] }); });
  await p.waitForTimeout(900);
  if (await p.$eval('#refPanel', (e) => e.classList.contains('hidden'))) { await p.click('#refBtn'); await p.waitForTimeout(800); }
  ref = await p.innerText('#refPanel');
  ok(ref.includes('공용2 음식 먹고 아픔') && ref.includes('musical'), 'rp_exp ref uses 공용2 + 주제');
  await p.click('#refPanel [data-t=common]'); await p.waitForTimeout(300);
  ok((await p.innerText('#refPanel .ref-common')).includes('음식 먹고 아팠던'), 'common 추천 = 공용2 (prefer)');
  // 녹음 → 참고 여부 기록
  await p.click('#playBtn'); await p.waitForTimeout(1500);
  ok(await p.$('#stopBtn:not(.hidden)'), 'recording started');
  await p.waitForTimeout(1500);
  await p.click('#stopBtn'); await p.waitForTimeout(2500);
  ok((await p.evaluate(() => location.hash)).startsWith('#/attempt/'), 'practice → attempt');
  const at1 = await p.evaluate(async () => { const db = await import('./js/db.js'); const id = location.hash.split('/')[2]; return db.get('attempts', id); });
  ok(at1 && at1.usedRef === true, 'attempt.usedRef = true');
  await p.waitForTimeout(2000);

  // ── 3. 모의고사 (참고 + 문항마다 바로 채점)
  await p.goto(URL0 + '#/exam/3'); await p.waitForTimeout(700);
  // 단계 넘기기: 오리엔테이션 → 서베이 → SA → 점검 → 샘플 → 시작
  await p.click('[data-next]'); await p.waitForTimeout(500);
  await p.click('#surveySubmit'); await p.waitForTimeout(500);
  const txt = await p.innerText('#view');
  if (txt.includes('Self Assessment')) { const nx = await p.$$('[data-next]'); if (nx.length) await nx[nx.length - 1].click(); await p.waitForTimeout(400); }
  for (let i = 0; i < 3; i++) { const nx = await p.$$('[data-next]'); if (!nx.length) break; await nx[nx.length - 1].click(); await p.waitForTimeout(400); }
  const beginTxt = await p.innerText('#view');
  ok(beginTxt.includes('연습용 옵션') && await p.isChecked('#optHints') && await p.isChecked('#optInstant'), 'exam begin: 연습 옵션 기본 켜짐');
  await p.click('[data-start]'); await p.waitForTimeout(1200);
  ok((await p.evaluate(() => location.hash)).startsWith('#/session/'), 'mock started');
  const sid = (await p.evaluate(() => location.hash)).split('/')[2];
  const sess = await p.evaluate(async (id) => { const db = await import('./js/db.js'); return db.get('sessions', id); }, sid);
  ok(sess.hints === true && sess.instantScore === true, 'session flags');
  ok(await p.$('#refBtn'), 'mock: 참고 버튼 표시');
  ok(await p.$eval('#qText', (e) => e.classList.contains('hidden')), 'mock: 질문 텍스트는 여전히 숨김');
  // 1~4번 답하기 (2번은 참고 보고)
  for (let i = 0; i < 4; i++) {
    if (i === 1) { await p.click('#refBtn'); await p.waitForTimeout(800); ok((await p.innerText('#refPanel')).includes('연습용 참고 화면'), 'mock ref note'); }
    await p.click('#playBtn'); await p.waitForTimeout(1300);
    await p.waitForSelector('#stopBtn:not(.hidden)', { timeout: 8000 });
    await p.waitForTimeout(1200);
    await p.click('#stopBtn'); await p.waitForTimeout(1800);
    if (i >= 1) {
      const ps = await p.$('#prevScore'); ok(!!ps, `Q${i + 2}: 직전 문항 점수 칸`);
      if (ps && i === 2) { await p.waitForTimeout(2500); log('prevScore:', await p.innerText('#prevScore')); ok(/직전 문항 채점: (IM|IH|IL|AL)/.test(await p.innerText('#prevScore')), '직전 문항 점수 표시'); }
    }
  }
  // 남은 문항은 넘어가기
  await p.waitForTimeout(1500);
  const quit = await p.evaluate(async (id) => { const db = await import('./js/db.js'); const s = await db.get('sessions', id); s.finishedAt = Date.now(); s.index = s.qids.length; await db.put('sessions', s); return s.answers.filter((a) => a && a !== 'skipped').length; }, sid);
  ok(quit === 4, 'answered 4: ' + quit);
  await p.goto(URL0 + '#/review/' + sid); await p.waitForTimeout(800);
  let rv = await p.innerText('#view');
  if (rv.includes('채점 중')) { log('review shows 채점 중 → wait poll'); await p.waitForTimeout(6000); rv = await p.innerText('#view'); }
  ok(/점/.test(rv) && rv.includes('참고함'), 'review: 문항별 점수 + 참고함');
  ok(!rv.includes('미분석 4개'), 'review: 바로 채점되어 미분석 아님');
  const lowBtn = await p.$('[data-act=low]'); ok(!!lowBtn, 'review: 낮은 점수만 다시 연습 버튼');
  log((await p.innerText('#view')).split('\n').slice(0, 14).join(' | '));

  // ── 4. 복습 화면
  await p.goto(URL0 + '#/retry'); await p.waitForTimeout(900);
  let rt = await p.innerText('#view');
  log(rt.split('\n').slice(0, 16).join(' | '));
  ok(rt.includes('다시 연습할 문항') && rt.includes('통과'), 'retry view');
  const board = await p.evaluate(async () => { const r = await import('./js/retry.js'); return (await r.questionBoard({ cut: 'IM3', strict: true })).map((x) => [x.qid, x.latest.level, x.latest.usedRef, x.reason]); });
  log(JSON.stringify(board));
  ok(board.every(([, lv, ref, reason]) => (['IL', 'IM1', 'IM2', 'IM3'].includes(lv) ? reason === 'low' : ref ? reason === 'ref' : reason === '')), 'board 판정 규칙');
  const sorted = board.map((x) => x[1]); log('order', sorted.join(','));
  await p.selectOption('#cut', 'IM2'); await p.waitForTimeout(900);
  const board2 = await p.evaluate(async () => { const r = await import('./js/retry.js'); return (await r.questionBoard()).filter((x) => x.weak).length; });
  ok((await p.evaluate(async () => (await import('./js/settings.js')).settings().retryLevel)) === 'IM2', 'cut saved');
  log('weak@IM2', board2);
  await p.uncheck('#strict'); await p.waitForTimeout(900);
  rt = await p.innerText('#view');
  const fewBtn = await p.$('[data-act=few]');
  if (fewBtn) {
    await fewBtn.click(); await p.waitForTimeout(900);
    ok((await p.evaluate(() => location.hash)).startsWith('#/session/'), 'retry → practice session');
    ok(await p.$('#refBtn'), 'retry session: 참고 버튼');
  } else log('no weak at IM2 non-strict');
  // 참고 시트
  await p.goto(URL0 + '#/retry'); await p.waitForTimeout(700);
  const rb = await p.$('[data-ref]');
  if (rb) { await rb.click(); await p.waitForTimeout(900); ok((await p.innerText('#sheet')).includes('맞춤 예시'), 'retry: 참고 시트'); await p.click('#sheet [data-close-sheet]'); }
  // 홈 버튼
  await p.goto(URL0 + '#/'); await p.waitForTimeout(800);
  ok((await p.innerText('#view')).includes('점수 낮은 문항 복습'), 'home: 복습 버튼');
  await p.goto(URL0 + '#/weak'); await p.waitForTimeout(800);
  ok((await p.innerText('#view')).includes('문항별 점수'), 'weak: 복습 링크');

  // ── 5. 모의고사 옵션 끄면 실전과 동일
  await p.evaluate(async () => { const R = await import('./js/views/runner.js'); await R.startSession({ mode: 'mock', title: 'x', qids: ['intro', 'movie.d2'], hints: false, instantScore: false }); });
  await p.waitForTimeout(800);
  ok(!(await p.$('#refBtn')), 'mock hints off → 참고 버튼 없음');

  // ── 6. 모든 질문 참고 패널 렌더링 (오류 없는지)
  const res = await p.evaluate(async () => {
    const Q = await import('./js/questions.js'); const S = await import('./js/scripts.js');
    let none = []; let noCommon = [];
    for (const q of Q.allQuestions()) {
      const r = await S.scriptsFor(q); if (!r.items.length) none.push(q.id);
      const c = await S.commonFor(q); if (!c.length) noCommon.push(q.id);
    }
    return { none, noCommon: noCommon.length, total: Q.allQuestions().length };
  });
  ok(res.none.length === 0, `scriptsFor: 모든 질문 맞춤 예시 (${res.total}) 없음=${res.none.slice(0, 5)}`);
  ok(res.noCommon === 0, '모든 질문 공용 뼈대 있음');
  await b.close();
  log('\nERRORS:', errors.length, errors);
})();
