// Structural guard only. A reviewer must still solve the student version without the key.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const isCode = text => /^(?:第\s*)?[#(（]?\s*(?:\d+|[A-Z]|[甲乙丙丁戊己庚辛壬癸])\s*[)）號.]?$/i
  .test(String(text).normalize('NFKC').trim());

function blankFlow(svg) {
  const body = svg.replace(/<!--[\s\S]*?-->|<defs\b[^>]*>[\s\S]*?<\/defs>/gi, '');
  if (/<image\b/i.test(body) || (body.match(/<rect\b/gi) || []).length < 2 ||
      !/marker-(?:end|start)\s*[:=]/i.test(body)) return false;
  for (const [, inner] of body.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/gi)) {
    const label = inner.replace(/<[^>]*>/g, '').trim();
    if (label && !isCode(label)) return false;
  }
  // Extra drawing paths or symbols may encode anatomy or compartments. Flag for review.
  if (/<(?:ellipse|polygon|use|polyline)\b/i.test(body) ||
      [...body.matchAll(/<(?:path|line)\b[^>]*>/gi)].some(([tag]) => !/marker-(?:end|start)\s*[:=]/i.test(tag))) return 'review';
  return 'reject';
}

function* figures(node, states = []) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node.states)) states = node.states;
  if (node.options?.length && !node.quizNoFigure &&
      node.options.every(option => isCode(option.text ?? option))) {
    const img = node.quizFigure?.img || (node.quizImgState && states.find(s => s.id === node.quizImgState)?.img);
    if (img) yield [node.id, img];
  }
  for (const value of Object.values(node)) yield* figures(value, states);
}

test('reject empty flow boxes with code-only choices, including case questions', t => {
  const problems = [];
  let lessons = 0, count = 0;
  for (const dir of readdirSync(root, { withFileTypes: true })) {
    if (!dir.isDirectory() || dir.name.startsWith('.') || dir.name === 'node_modules') continue;
    const base = path.join(root, dir.name);
    const file = path.join(base, 'lesson-data.js');
    if (!existsSync(file)) continue;
    lessons++;
    // Read the JSON assignments without executing lesson code.
    const parts = readFileSync(file, 'utf8').split(/^window\.(?:MaterialShellContent|LaunchStages)\s*=\s*/m);
    assert.ok(parts.length > 1 && !parts.shift().trim(), file);
    for (const part of parts) {
      for (const [id, img] of figures(JSON.parse(part.trim().replace(/;$/, '')))) {
        const name = img.split(/[?#]/)[0];
        if (!/\.svg$/i.test(name)) continue;
        count++;
        const target = path.resolve(base, name);
        assert.ok(target.startsWith(base + path.sep), img);
        const result = blankFlow(readFileSync(target, 'utf8'));
        if (result === 'review') t.diagnostic('需另核對可辨識線索 ' + id + ' ' + img);
        if (result === 'reject') problems.push(dir.name + '/' + id + ' ' + img);
      }
    }
  }
  t.diagnostic(lessons + ' lessons, ' + count + ' coded SVG questions');
  assert.ok(lessons > 0, 'No lessons found');
  assert.deepEqual(problems, [], '空白流程圖配代號選項。請保留可推理的線索或改用具名選項。' + problems.join(', '));
});

test('flow check distinguishes codes from labels and preserves anatomical images', () => {
  const boxes = '<rect/><rect/><path marker-end="url(#arr)"/>';
  assert.equal(blankFlow(boxes + '<text>①</text><text>B</text><!-- <text>label</text> -->'), 'reject');
  assert.equal(blankFlow(boxes + '<path d="M0 0 Q1 2 3 4"/>'), 'review');
  assert.ok(!blankFlow(boxes + '<text><tspan>刺激</tspan></text>'));
  assert.ok(!blankFlow(boxes + '<image href="section.jpg"/>'));
  assert.ok(!blankFlow('<circle/><path/><ellipse/>'));
  const q = { id: 'q', options: [{ text: '1' }, { text: '2' }], quizImgState: 's' };
  const level = { states: [{ id: 's', img: 'a.svg' }], questions: [
    q, { ...q, quizNoFigure: true }, { ...q, options: ['甲狀腺', '腎上腺'] }
  ] };
  assert.deepEqual([...figures(level)], [['q', 'a.svg']]);
});
