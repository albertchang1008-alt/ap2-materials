import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { test } from 'node:test';
import { accessibility, harness, setupPage, siteRoot, thinIndex } from './browser-utils.mjs';

const ui = {
  opening: '測試開場',
  start: '開始',
  levelTab: '第 {n} 關',
  passTitle: '第 {n} 關完成',
  summaryLabel: '這關重點：',
  nextLevel: '下一關',
  teachGuide: '測試說明',
  stateProgress: '已看 {seen}／{total}',
  statesDone: '看完了',
  startQuiz: '開始作答',
  legendRead: '看圖例',
  legendReadDone: '已看圖例',
  legendHeading: '圖例',
  legendFrameTitle: '測試',
  legendUnavailable: '無圖',
  stateSeen: '已看',
  stateUnseen: '未看',
  unseen: '還有 {n} 個',
  tick: '✓',
};

function makeContent(extra = {}) {
  return {
    title: '重點句模式測試',
    slug: 'key-point-demo',
    activityId: 'key-point-demo',
    ...extra,
    ui,
    opening: { prompt: '合成測試資料' },
    encouragement: {},
    levels: [
      {
        id: 'L1',
        title: '第一關',
        summary: '完成',
        states: [
          {
            id: 'p1',
            btnText: '狀態一',
            keyPoint: '這是第一段重點句',
            img: 'fig.svg',
            ratio: '4 / 3',
            caption: '詳細說明一',
          },
          {
            id: 'p2',
            btnText: '狀態二',
            img: 'fig.svg',
            ratio: '4 / 3',
            caption: '沒有重點句的狀態二',
          },
        ],
        questions: [],
      },
    ],
  };
}

const SVG_DATA = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#f8fafc"/></svg>';

test('Existing D1-D8 and E1-E2 materials do not opt in to keyPointDisplay', async () => {
  const slugs = [
    'gi-wall-overview',
    'oral-cavity',
    'swallowing-esophagus',
    'stomach',
    'intestines',
    'liver-biliary',
    'pancreas-gi-hormones',
    'nutrient-absorption',
    'hormone-basics',
    'hypothalamus-pituitary',
  ];
  for (const slug of slugs) {
    const code = await readFile(path.join(siteRoot, slug, 'lesson-data.js'), 'utf8');
    const ctx = { window: {} };
    vm.runInNewContext(code, ctx);
    assert.equal(ctx.window.MaterialShellContent.keyPointDisplay, undefined, `${slug} must not enable keyPointDisplay`);
  }
});

test('keyPoint does not render when keyPointDisplay is unset', () =>
  harness(async ({ base, browser, put }) => {
    await put('demo/fig.svg', SVG_DATA);
    await put('demo/index.html', thinIndex());
    await put('demo/lesson-data.js', `window.MaterialShellContent = ${JSON.stringify(makeContent())};`);

    const { context, page, errors } = await setupPage(browser, { scale: 1 });
    try {
      await page.goto(`${base}/demo/index.html`);
      await page.locator('#btn-start').click();
      await page.clock.runFor(400);

      assert.equal(await page.locator('.key-point-box').count(), 0);
      assert.deepEqual(await accessibility(page), []);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }));

test('keyPointDisplay: "top" renders above figure at both 1.0 and 1.3 scales and passes accessibility', () =>
  harness(async ({ base, browser, put }) => {
    await put('demo/fig.svg', SVG_DATA);
    await put('demo/index.html', thinIndex());
    await put('demo/lesson-data.js', `window.MaterialShellContent = ${JSON.stringify(makeContent({ keyPointDisplay: 'top' }))};`);

    for (const scale of [1, 1.3]) {
      const { context, page, errors } = await setupPage(browser, { scale });
      try {
        await page.goto(`${base}/demo/index.html`);
        await page.locator('#btn-start').click();
        await page.clock.runFor(400);

        const pos = await page.evaluate(() => {
          const kp = document.querySelector('.key-point-box').getBoundingClientRect();
          const fig = document.querySelector('.diagram-region.node-figure').getBoundingClientRect();
          const cap = document.querySelector('.caption-box').getBoundingClientRect();
          return {
            kpText: document.querySelector('.key-point-text').textContent,
            aboveFigure: kp.bottom <= fig.top + 1,
            aboveCaption: kp.bottom <= cap.top + 1,
          };
        });
        assert.equal(pos.kpText, '這是第一段重點句');
        assert.equal(pos.aboveFigure, true);
        assert.equal(pos.aboveCaption, true);
        assert.deepEqual(await accessibility(page), []);

        await page.locator('[data-state-idx="1"]').click();
        await page.clock.runFor(400);
        assert.equal(await page.locator('.key-point-box').count(), 0);
        assert.deepEqual(await accessibility(page), []);
        assert.deepEqual(errors, []);
      } finally {
        await context.close();
      }
    }
  }));
