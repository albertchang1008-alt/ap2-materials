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

const sixLegends = [
  { num: '1', name: '下視丘', func: '上游調控中樞' },
  { num: '2', name: '初級微血管叢', func: '接收調節因子' },
  { num: '3', name: '垂體門靜脈', func: '把因子送向前葉' },
  { num: '4', name: '前葉次級微血管叢', func: '作用於腺性細胞' },
  { num: '5', name: '神經分泌纖維束', func: '送激素到後葉儲存' },
  { num: '6', name: '腦下垂體後葉', func: '儲存與釋放催產素' },
];

function makeContent({ legendDisplay, states }) {
  return {
    title: '圖例精簡模式測試',
    slug: 'legend-compact-demo',
    activityId: 'legend-compact-demo',
    ...(legendDisplay !== undefined ? { legendDisplay } : {}),
    ui,
    opening: { prompt: '合成測試資料' },
    encouragement: {},
    levels: [
      {
        id: 'L1',
        title: '第一關',
        summary: '完成',
        states,
        questions: [],
      },
    ],
  };
}

async function mountSynthetic(page, base, put, content) {
  await put('demo/index.html', thinIndex());
  await put('demo/lesson-data.js', `window.MaterialShellContent = ${JSON.stringify(content)};`);
  await page.goto(`${base}/demo/index.html`);
  await page.locator('#btn-start').click();
  await page.clock.runFor(400);
}

test('D1-D8 default behavior remains unchanged when legendDisplay is unset', async () => {
  const slugs = [
    'oral-cavity',
    'swallowing-esophagus',
    'stomach',
    'intestines',
    'gi-wall-overview',
    'liver-biliary',
    'pancreas-gi-hormones',
    'nutrient-absorption',
  ];

  const materialStates = [];
  for (const slug of slugs) {
    const code = await readFile(path.join(siteRoot, slug, 'lesson-data.js'), 'utf8');
    const ctx = { window: {} };
    vm.runInNewContext(code, ctx);
    const data = JSON.parse(JSON.stringify(ctx.window.MaterialShellContent));
    assert.equal(data.legendDisplay, undefined, `${slug} must not opt in to legendDisplay`);
    const statesWithLegends = [];
    for (let li = 0; li < data.levels.length; li++) {
      const lv = data.levels[li];
      for (let si = 0; si < (lv.states || []).length; si++) {
        const st = lv.states[si];
        assert.equal(st.legendDisplay, undefined, `${slug} ${lv.id}.${st.id} must not set legendDisplay`);
        if (Array.isArray(st.legends) && st.legends.length > 0) {
          statesWithLegends.push({ li, si, levelId: lv.id, stateId: st.id, legends: st.legends });
        }
      }
    }
    if (statesWithLegends.length > 0) {
      materialStates.push({ slug, data, statesWithLegends });
    }
  }

  assert.equal(materialStates.length, 5, 'expected D4-D8 to contain legend states');

  const blankPng = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
    'base64',
  );

  await harness(async ({ base, browser, put }) => {
    for (const { slug, data, statesWithLegends } of materialStates) {
      await put(`${slug}/index.html`, thinIndex());
      await put(`${slug}/lesson-data.js`, `window.MaterialShellContent = ${JSON.stringify(data)};`);
      const { context, page, errors } = await setupPage(browser);
      try {
        await page.route(`**/${slug}/figures/**`, route =>
          route.fulfill({ status: 200, contentType: 'image/png', body: blankPng }),
        );
        await page.goto(`${base}/${slug}/index.html`);
        await page.locator('#btn-start').waitFor();

        for (const item of statesWithLegends) {
          await page.evaluate(({ li, si }) => {
            App.state.phase = 'TEACH';
            App.state.levelIdx = li;
            App.state.stateIdx = si;
            App.state.isLegendExpanded = false;
            App.render();
          }, { li: item.li, si: item.si });

          const info = await page.evaluate(() => {
            const container = document.querySelector('.legends-container');
            const list = document.querySelector('.legend-list');
            const toggle = document.getElementById('btn-toggle-legend-expand');
            const rows = [...document.querySelectorAll('.legend-list .legend-row')].map(r => ({
              num: r.querySelector('.legend-num')?.textContent?.trim() || null,
              name: r.querySelector('.legend-name')?.textContent?.trim() || '',
              func: r.querySelector('.text-muted')?.textContent?.trim() || '',
            }));
            return {
              hasCompactContainer: container?.classList.contains('legends-container--compact') || false,
              hasCompactList: list?.classList.contains('legend-list--compact') || false,
              listDisplay: list ? getComputedStyle(list).display : null,
              toggleText: toggle?.textContent?.trim() || null,
              rows,
            };
          });

          assert.equal(info.hasCompactContainer, false, `${slug} ${item.levelId}.${item.stateId} compact container`);
          assert.equal(info.hasCompactList, false, `${slug} ${item.levelId}.${item.stateId} compact list`);
          if (item.legends.length > 5) {
            assert.equal(info.toggleText, '看圖例 ▼');
            assert.equal(info.listDisplay, 'none');
            await page.locator('#btn-toggle-legend-expand').click();
            assert.equal(await page.locator('#btn-toggle-legend-expand').textContent().then(s => s.trim()), '收起圖例 ▲');
            assert.equal(await page.locator('.legend-list').evaluate(el => getComputedStyle(el).display), 'flex');
          } else {
            assert.equal(info.toggleText, null);
            assert.equal(info.listDisplay, 'flex');
          }
          assert.deepEqual(
            info.rows.map(r => r.name),
            item.legends.map(lg => lg.name),
            `${slug} ${item.levelId}.${item.stateId} must preserve legend order`,
          );
          for (let idx = 0; idx < item.legends.length; idx++) {
            const expectedFunc = item.legends[idx].func ? `(${item.legends[idx].func})` : '';
            assert.equal(info.rows[idx].func, expectedFunc);
          }
        }
        assert.deepEqual(errors, []);
      } finally {
        await context.close();
      }
    }
  });
});

test('compact legend expands without toggle, orders highlights first, renders 2-column non-highlights, and shrinks height', () =>
  harness(async ({ base, browser, put }) => {
    const highlightNums = ['2', '5'];
    const defaultContent = makeContent({
      states: [{ id: 'p1', btnText: '預設展開', caption: '說明', legendMode: 'none', highlightNums, legends: sixLegends }],
    });
    const compactContent = makeContent({
      legendDisplay: 'compact',
      states: [
        { id: 'p1', btnText: '精簡模式', caption: '說明', legendMode: 'none', highlightNums, legends: sixLegends },
        { id: 'p2', btnText: '狀態覆寫', caption: '說明', legendMode: 'none', legendDisplay: 'default', highlightNums, legends: sixLegends },
      ],
    });

    // Measure default expanded height at 390x844
    const defaultContext = await setupPage(browser, { scale: 1 });
    let defaultExpandedHeight = 0;
    try {
      await mountSynthetic(defaultContext.page, base, put, defaultContent);
      assert.equal(await defaultContext.page.locator('#btn-toggle-legend-expand').count(), 1);
      await defaultContext.page.locator('#btn-toggle-legend-expand').click();
      defaultExpandedHeight = await defaultContext.page.locator('.legends-container').evaluate(el => Math.round(el.getBoundingClientRect().height));
      assert.deepEqual(defaultContext.errors, []);
    } finally {
      await defaultContext.context.close();
    }

    // Verify compact behavior across 390x844 default, 390x844 xlarge, and 1280x800 default
    const viewports = [
      { label: '390-default', width: 390, height: 844, scale: 1 },
      { label: '390-xlarge', width: 390, height: 844, scale: 1.3 },
      { label: '1280-default', width: 1280, height: 800, scale: 1 },
    ];

    for (const vp of viewports) {
      const { context, page, errors } = await setupPage(browser, { scale: vp.scale });
      try {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await mountSynthetic(page, base, put, compactContent);

        assert.equal(await page.locator('#btn-toggle-legend-expand').count(), 0, `${vp.label}: toggle button must be absent`);
        assert.equal(await page.locator('.legend-list--compact').count(), 1, `${vp.label}: compact class missing`);
        assert.equal(await page.locator('.legend-list').evaluate(el => getComputedStyle(el).display), 'grid');

        const layout = await page.evaluate(() => {
          const list = document.querySelector('.legend-list');
          const listRect = list.getBoundingClientRect();
          const containerRect = document.querySelector('.legends-container').getBoundingClientRect();
          const rows = [...list.querySelectorAll('.legend-row')].map(row => {
            const r = row.getBoundingClientRect();
            const nameEl = row.querySelector('.legend-name');
            const nr = nameEl.getBoundingClientRect();
            const ns = getComputedStyle(nameEl);
            const funcEl = row.querySelector('.text-muted');
            return {
              highlight: row.classList.contains('highlight'),
              bg: getComputedStyle(row).backgroundColor,
              num: row.querySelector('.legend-num')?.textContent?.trim(),
              name: nameEl.textContent.trim(),
              func: funcEl?.textContent?.trim() || null,
              left: Math.round(r.left),
              top: Math.round(r.top),
              width: Math.round(r.width),
              rowOverflow: row.scrollWidth > row.clientWidth + 1,
              nameOverflow: nameEl.scrollWidth > nameEl.clientWidth + 1,
              nameWidth: Math.round(nr.width),
              textOverflow: ns.textOverflow,
              overflow: ns.overflow,
            };
          });
          return {
            containerHeight: Math.round(containerRect.height),
            listWidth: Math.round(listRect.width),
            rows,
          };
        });

        // Highlights first (preserving original order: 2, 5), then non-highlights (1, 3, 4, 6)
        assert.deepEqual(layout.rows.map(r => r.num), ['2', '5', '1', '3', '4', '6'], `${vp.label}: highlight-first ordering`);
        const highlights = layout.rows.filter(r => r.highlight);
        const normals = layout.rows.filter(r => !r.highlight);
        assert.equal(highlights.length, 2);
        assert.equal(normals.length, 4);

        for (const h of highlights) {
          assert.equal(h.bg, 'rgb(254, 249, 195)', `${vp.label}: highlight yellow bg`);
          assert.ok(h.func && h.func.startsWith('(') && h.func.endsWith(')'), `${vp.label}: highlight must keep func`);
          assert.ok(h.width >= layout.listWidth - 2, `${vp.label}: highlight spans full width (${h.width} vs ${layout.listWidth})`);
          assert.equal(h.rowOverflow, false);
          assert.equal(h.nameOverflow, false);
        }

        for (const n of normals) {
          assert.equal(n.func, null, `${vp.label}: non-highlight must omit func`);
          assert.ok(n.width <= layout.listWidth * 0.52, `${vp.label}: non-highlight should be half width (${n.width} vs ${layout.listWidth})`);
          assert.equal(n.rowOverflow, false);
          assert.equal(n.nameOverflow, false);
          assert.notEqual(n.textOverflow, 'ellipsis');
          assert.notEqual(n.overflow, 'hidden');
        }

        // Verify two distinct columns on the first non-highlight pair (items 1 and 3)
        assert.ok(Math.abs(normals[0].top - normals[1].top) <= 2, `${vp.label}: pair row 1 aligned vertically`);
        assert.ok(normals[1].left > normals[0].left + 40, `${vp.label}: pair row 1 placed in 2 columns`);
        assert.ok(Math.abs(normals[2].top - normals[3].top) <= 2, `${vp.label}: pair row 2 aligned vertically`);
        assert.ok(normals[3].left > normals[2].left + 40, `${vp.label}: pair row 2 placed in 2 columns`);

        if (vp.label === '390-default') {
          assert.ok(
            layout.containerHeight < defaultExpandedHeight,
            `compact height (${layout.containerHeight}px) must be less than expanded default height (${defaultExpandedHeight}px)`,
          );
        }

        assert.deepEqual(await accessibility(page), [], `${vp.label}: readability check failed`);

        // Switch to state p2 that overrides legendDisplay back to default
        await page.locator('[data-state-idx="1"]').click();
        await page.clock.runFor(400);
        assert.equal(await page.locator('#btn-toggle-legend-expand').count(), 1, `${vp.label}: state override restores toggle button`);
        assert.equal(await page.locator('.legend-list--compact').count(), 0, `${vp.label}: state override removes compact class`);

        assert.deepEqual(errors, []);
      } finally {
        await context.close();
      }
    }
  }));

test('state-level legendDisplay: "compact" enables compact mode only for that state and preserves legendMode required gate', () =>
  harness(async ({ base, browser, put }) => {
    const content = makeContent({
      states: [
        {
          id: 'p1',
          btnText: '必讀圖例精簡',
          caption: '說明一',
          legendMode: 'required',
          legendDisplay: 'compact',
          highlightNums: ['1'],
          legends: sixLegends,
        },
        {
          id: 'p2',
          btnText: '未設定狀態',
          caption: '說明二',
          legendMode: 'none',
          highlightNums: ['2'],
          legends: sixLegends,
        },
      ],
    });

    const { context, page, errors } = await setupPage(browser, { scale: 1 });
    try {
      await mountSynthetic(page, base, put, content);

      // Initially locked by legendMode: 'required'
      assert.equal(await page.locator('#btn-open-legend.gate-target-ring').count(), 1);
      assert.equal(await page.locator('.legend-list').evaluate(el => getComputedStyle(el).display), 'none');
      assert.equal(await page.locator('#btn-toggle-legend-expand').count(), 0);
      assert.equal(await page.locator('[data-state-idx="1"]').getAttribute('aria-disabled'), 'true');
      assert.equal(await page.locator('#btn-start-quiz').getAttribute('aria-disabled'), 'true');

      // Unlock via legend dialog (wait dwell timer)
      await page.locator('#btn-open-legend').click();
      assert.equal(await page.locator('#legend-dialog[open]').count(), 1);
      await page.clock.runFor(7000);
      await page.locator('#btn-legend-confirm').click();
      await page.clock.runFor(400);

      // Now unlocked: compact legend is immediately visible without toggle button
      assert.equal(await page.locator('.legend-list--compact').count(), 1);
      assert.equal(await page.locator('.legend-list').evaluate(el => getComputedStyle(el).display), 'grid');
      assert.equal(await page.locator('#btn-toggle-legend-expand').count(), 0);
      assert.equal(await page.locator('[data-state-idx="1"]').getAttribute('aria-disabled'), null);
      assert.deepEqual(await accessibility(page), []);

      // Switch to p2 without legendDisplay -> falls back to default collapsible behavior
      await page.locator('[data-state-idx="1"]').click();
      await page.clock.runFor(400);
      assert.equal(await page.locator('.legend-list--compact').count(), 0);
      assert.equal(await page.locator('#btn-toggle-legend-expand').count(), 1);
      assert.equal(await page.locator('.legend-list').evaluate(el => getComputedStyle(el).display), 'none');

      // Inject launch-shell-like override (#app-view .legend-list { grid-template-columns: minmax(0, 1fr); })
      // and verify compact mode still keeps 2 columns on p1
      await page.addStyleTag({
        content: '@media (max-width: 600px) { #app-view .legends-container { display: flex; flex-wrap: wrap; } #app-view .legend-list { grid-template-columns: minmax(0, 1fr); gap: 3px; } }',
      });
      await page.locator('[data-state-idx="0"]').click();
      await page.clock.runFor(400);
      const overrideCols = await page.evaluate(() => {
        const list = document.querySelector('.legend-list.legend-list--compact');
        const listWidth = list.getBoundingClientRect().width;
        const normals = [...list.querySelectorAll('.legend-row:not(.highlight)')].map(r => r.getBoundingClientRect());
        return {
          listWidth: Math.round(listWidth),
          pairAligned: Math.abs(normals[0].top - normals[1].top) <= 2,
          pairTwoCols: normals[1].left > normals[0].left + 40,
        };
      });
      assert.equal(overrideCols.pairAligned, true);
      assert.equal(overrideCols.pairTwoCols, true);

      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }));
