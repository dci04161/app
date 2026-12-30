// 앱의 질문 목록을 qdump.json 으로 뽑기: node qdump.mjs   (질문을 추가·수정했을 때 먼저 실행)
import { allQuestions, TYPE_LABELS, topicLabel } from '../1_app/js/questions.js';
import fs from 'fs';
const o = {}; for (const q of allQuestions()) o[q.id] = { text: q.text, type: q.type, tl: TYPE_LABELS[q.type], topic: topicLabel(q.topic) };
fs.writeFileSync(new URL('./qdump.json', import.meta.url), JSON.stringify(o)); console.log(Object.keys(o).length);
