// 引線端點一致性：每個節點引用的 retainedLeaderPaths 終點必須落在該節點的教師端點（tips）上。
// 防止教師校正只改 tips、引線仍指舊點（2026-11-26 R10 l23 [10]/[11] 事件）。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const lessonFiles = fs.readdirSync(root, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules')
  .flatMap(entry => {
    const dir = path.join(root, entry.name, 'stages', 'data');
    return fs.existsSync(dir)
      ? fs.readdirSync(dir).filter(name => /lesson\.js$/.test(name)).map(name => path.join(entry.name, 'stages', 'data', name))
      : [];
  });

test('lesson data files exist', () => assert.ok(lessonFiles.length > 0));

for (const file of lessonFiles) {
  test(`${file}: leader path ends match teacher tips`, () => {
    const box = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), box, { filename: file });
    const data = box.window.LESSON_DATA;
    const paths = data?.figure?.retainedLeaderPaths;
    if (!paths) return;
    const problems = [];
    for (const node of data.hotspots || []) {
      if (node.bracketPath) continue;
      for (const index of node.originalLeaderPaths || []) {
        const source = paths[index];
        if (!source) { problems.push(`${node.id}: missing path ${index}`); continue; }
        const numbers = source.path.match(/-?[\d.]+/g).map(Number);
        const end = numbers.slice(-2);
        const hit = (node.tips || []).some(tip => Math.hypot(tip[0] - end[0], tip[1] - end[1]) <= 1.5);
        if (!hit) problems.push(`${node.id}: path ${index} ends at ${end.join(',')}, tips ${JSON.stringify(node.tips)}`);
      }
    }
    assert.deepEqual(problems, []);
  });
}
