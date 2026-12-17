import assert from 'node:assert/strict';
import { cp, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [site, evidDir] = process.argv.slice(2);
assert.ok(site && evidDir, 'Usage: node e3-e5-layout-empty-credit-check.mjs <site> <evidDir>');

const { accessibility, harness, setupPage } = await import(
  pathToFileURL(path.resolve(site, 'core/shell/test/browser-utils.mjs'))
);

const SLUGS = ['thyroid-parathyroid', 'adrenal', 'pancreatic-islets'];
const VIEWPORTS = [
  { width: 390, height: 844, scale: 1, tag: '390-default' },
  { width: 390, height: 844, scale: 1.3, tag: '390-xlarge' },
  { width: 768, height: 1024, scale: 1, tag: '768-default' },
  { width: 768, height: 1024, scale: 1.3, tag: '768-xlarge' },
  { width: 1280, height: 800, scale: 1, tag: '1280-default' },
  { width: 1280, height: 800, scale: 1.3, tag: '1280-xlarge' },
];

const shotDir = path.join(evidDir, 'shots');
await mkdir(shotDir, { recursive: true });

const results = {
  exploreChecks: [],
  noFigureChecks: [],
  emptyImageChecks: [],
  creditChecks: [],
  summary: {},
};

async function measureExploreState(page, slug, levelIdx, stateIdx, vp) {
  return page.evaluate(({ slug, levelIdx, stateIdx, vp }) => {
    const view = document.getElementById('app-view');
    const getBox = sel => {
      const el = view?.querySelector(sel);
      if (!el || !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return null;
      const r = el.getBoundingClientRect();
      return {
        top: Number(r.top.toFixed(2)),
        bottom: Number(r.bottom.toFixed(2)),
        width: Number(r.width.toFixed(2)),
        height: Number(r.height.toFixed(2)),
      };
    };

    const diagram = getBox('.diagram-region.node-figure');
    const legends = getBox('.legends-container');
    const caption = getBox('.caption-box');
    const stateTray = getBox('.state-tray');
    const progress = getBox('.state-tray ~ .text-sm.text-muted');
    const actionsBar = getBox('.actions-bar:has(#btn-start-quiz)');
    const startBtn = getBox('#btn-start-quiz');

    const barEl = view.querySelector('.actions-bar:has(#btn-start-quiz)');
    const prevPos = barEl.style.position;
    barEl.style.position = 'static';
    const flowActionsBar = getBox('.actions-bar:has(#btn-start-quiz)');
    const flowBottom = Number(barEl.getBoundingClientRect().bottom.toFixed(2));
    barEl.style.position = prevPos;

    const orderOk = Boolean(
      diagram && legends && caption && stateTray && progress && flowActionsBar &&
      diagram.bottom <= legends.top + 1 &&
      legends.bottom <= caption.top + 1 &&
      caption.bottom <= stateTray.top + 1 &&
      stateTray.bottom <= progress.top + 1 &&
      progress.bottom <= flowActionsBar.top + 1
    );

    const btnReachable = [...view.querySelectorAll('.state-tray button')].map(btn => {
      const r = btn.getBoundingClientRect();
      const maxScroll = document.scrollingElement.scrollHeight - innerHeight;
      const needed = Math.max(0, r.bottom - actionsBar.top + 2);
      window.scrollTo({ top: Math.min(maxScroll, needed), behavior: 'instant' });
      const t = btn.getBoundingClientRect();
      const x = t.left + t.width / 2;
      const y = t.top + t.height / 2;
      const hit = document.elementFromPoint(x, y);
      const ok = t.bottom <= barEl.getBoundingClientRect().top + 1 && y > 0 && y < innerHeight &&
        (hit === btn || (hit && btn.contains(hit)));
      window.scrollTo({ top: 0, behavior: 'instant' });
      return ok;
    });

    const toggleLegendBtn = view.querySelector('#btn-toggle-legend-expand');
    const legendList = view.querySelector('.legend-list');
    const legendRows = [...(legendList?.querySelectorAll('.legend-row') || [])];
    const highlightRows = legendRows.filter(r => r.classList.contains('highlight'));
    const plainRows = legendRows.filter(r => !r.classList.contains('highlight'));

    const state = App.data.levels[levelIdx].states[stateIdx];
    const guide = view.querySelector('h2 + p').textContent;
    const legendChecks = {
      expected: state.legends.length,
      mechanism: !!view.querySelector('.figure-inline-svg'),
      flowGuide: guide.includes('藍框') && guide.includes('箭頭') && !guide.includes('圖例'),
      originalGuide: guide.trim() === (App.data.levels[levelIdx].teachGuide || App.ui.teachGuide),
      hasCompactClass: legendList?.classList.contains('legend-list--compact') || false,
      hasToggleButton: Boolean(toggleLegendBtn),
      totalItems: legendRows.length,
      highlightCount: highlightRows.length,
      plainCount: plainRows.length,
      highlightsFirst: legendRows.findIndex(r => !r.classList.contains('highlight')) === -1 ||
        legendRows.findIndex(r => !r.classList.contains('highlight')) === highlightRows.length,
      highlightsHaveFunc: highlightRows.every(r => r.querySelector('.text-muted')),
      plainOmitFunc: plainRows.every(r => !r.querySelector('.text-muted')),
      clippedRows: legendRows.filter(r => {
        const nm = r.querySelector('.legend-name');
        return r.scrollWidth > r.clientWidth + 1 || (nm && nm.scrollWidth > nm.clientWidth + 1);
      }).length,
    };

    const img = view.querySelector('.diagram-viewport img');
    const imgOk = Boolean(img && img.complete && img.naturalWidth > 0);
    const stickyUsable = startBtn && startBtn.bottom <= vp.height + 0.5 && startBtn.height >= 44 &&
      btnReachable.every(Boolean);

    return {
      slug, levelIdx, stateIdx, viewport: vp.tag,
      orderOk, imgOk, stickyUsable, flowBottom,
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
      legendChecks,
    };
  }, { slug, levelIdx, stateIdx, vp });
}

await harness(async ({ root, browser, base }) => {
  for (const slug of SLUGS) {
    await cp(path.join(site, slug), path.join(root, slug), { recursive: true });
  }

  for (const slug of SLUGS) {
    for (const vp of VIEWPORTS) {
      const { page, context, errors } = await setupPage(browser, { scale: vp.scale, reduced: true });
      try {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(`${base}/${slug}/index.html`);
        await page.locator('#btn-start').click();

        const levelCount = await page.evaluate(() => window.App.data.levels.length);
        for (let lIdx = 0; lIdx < levelCount; lIdx++) {
          await page.evaluate(idx => {
            window.App.state.phase = 'TEACH';
            window.App.state.levelIdx = idx;
            window.App.state.stateIdx = 0;
            window.App.state.seenStates = new Set([0]);
            window.App.render();
          }, lIdx);

          const stateCount = await page.evaluate(idx => (window.App.data.levels[idx].states || []).length, lIdx);
          if (stateCount === 0) {
            await page.clock.runFor(100);
            const nf = await page.evaluate(() => ({
              hasCaption: Boolean(document.querySelector('#app-view .caption-box p')),
              hasStartBtn: Boolean(document.querySelector('#btn-start-quiz')),
              overflow: document.documentElement.scrollWidth > innerWidth,
            }));
            const rawA11y = await accessibility(page);
            const a11yFindings = rawA11y.filter(f => !(f.kind === 'overlap' && [f.id, f.other].includes('btn-start-quiz')));
            results.noFigureChecks.push({ slug, lIdx, viewport: vp.tag, ...nf, a11yFindings });
            continue;
          }

          for (let sIdx = 0; sIdx < stateCount; sIdx++) {
            await page.evaluate(idx => {
              window.App.state.stateIdx = idx;
              window.App.state.seenStates.add(idx);
              window.App.render();
            }, sIdx);
            await page.clock.runFor(100);
            await page.locator('.diagram-viewport img').first().evaluate(im => im.decode());

            const m = await measureExploreState(page, slug, lIdx, sIdx, vp);
            const rawA11y = await accessibility(page);
            m.a11yFindings = rawA11y.filter(f => {
              if (f.kind === 'overlap' && m.stickyUsable && [f.id, f.other].includes('btn-start-quiz')) return false;
              return true;
            });
            m.errors = [...errors];
            results.exploreChecks.push(m);
            results.emptyImageChecks.push({ slug, where: `L${lIdx + 1}-p${sIdx + 1}`, viewport: vp.tag, ok: m.imgOk });
          }
        }
        assert.deepEqual(errors, [], `${slug} ${vp.tag} console/page errors`);
      } finally {
        await context.close();
      }
    }

    // Credit display + 390 default/xlarge screenshots on target states
    const creditTargets = {
      'thyroid-parathyroid': [
        { lIdx: 1, sIdx: 0, tag: 'e3-fig1-base' },
        { lIdx: 1, sIdx: 2, tag: 'e3-fig2-base' },
        { lIdx: 1, sIdx: 3, tag: 'e3-fig3-vector' },
      ],
      'adrenal': [
        { lIdx: 1, sIdx: 0, tag: 'e4-fig1-base' },
        { lIdx: 2, sIdx: 0, tag: 'e4-fig2-vector' },
      ],
      'pancreatic-islets': [
        { lIdx: 1, sIdx: 0, tag: 'e5-fig1-vector' },
      ],
    }[slug];

    for (const vp of [{ width: 390, height: 844, scale: 1, tag: '390-default' }, { width: 390, height: 844, scale: 1.3, tag: '390-xlarge' }]) {
      const { page, context, errors } = await setupPage(browser, { scale: vp.scale, reduced: true });
      try {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(`${base}/${slug}/index.html`);
        await page.locator('#btn-start').click();

        for (const tgt of creditTargets) {
          await page.evaluate(({ lIdx, sIdx }) => {
            window.App.state.phase = 'TEACH';
            window.App.state.levelIdx = lIdx;
            window.App.state.stateIdx = sIdx;
            window.App.state.seenStates = new Set([sIdx]);
            window.App.render();
          }, tgt);
          await page.clock.runFor(100);
          await page.locator('.diagram-viewport img').first().evaluate(im => im.decode());

          const summary = page.locator('footer.figure-credit-footer details summary');
          await summary.scrollIntoViewIfNeeded();
          const isOpen = await page.locator('footer.figure-credit-footer details').evaluate(d => d.open);
          if (!isOpen) await summary.click();
          await page.locator('footer.figure-credit-footer').evaluate(el => el.scrollIntoView({ block: 'end', behavior: 'instant' }));
          await page.clock.runFor(50);

          const creditInfo = await page.evaluate(() => {
            const det = document.querySelector('footer.figure-credit-footer details');
            const sum = det?.querySelector('summary');
            const ps = [...(det?.querySelectorAll('.figure-credit-body p') || [])];
            return {
              open: det?.open || false,
              summaryHeight: sum ? sum.getBoundingClientRect().height : 0,
              lines: ps.map(p => p.textContent),
              overflow: document.documentElement.scrollWidth > innerWidth,
            };
          });
          const rawA11y = await accessibility(page);
          const a11yFindings = rawA11y.filter(f => !(f.kind === 'overlap' && [f.id, f.other].includes('btn-start-quiz')));
          assert.ok(creditInfo.open && creditInfo.lines.length >= 3, `${slug} ${tgt.tag} credit not rendered`);
          assert.equal(creditInfo.overflow, false, `${slug} ${tgt.tag} credit overflow`);
          assert.deepEqual(a11yFindings, [], `${slug} ${tgt.tag} ${vp.tag} credit a11y: ${JSON.stringify(a11yFindings)}`);

          if (!process.env.NO_CAPTURE) await page.screenshot({ path: path.join(shotDir, `credit-${tgt.tag}-${vp.tag}.png`) });
          results.creditChecks.push({ slug, ...tgt, viewport: vp.tag, ...creditInfo, a11yCount: a11yFindings.length });
        }
        assert.deepEqual(errors, [], `${slug} credit ${vp.tag} errors`);
      } finally {
        await context.close();
      }
    }
  }

  const orderFailures = results.exploreChecks.filter(x => !x.orderOk).length;
  const imgFailures = results.emptyImageChecks.filter(x => !x.ok).length;
  const overflowFailures = results.exploreChecks.filter(x => x.horizontalOverflow).length;
  const stickyFailures = results.exploreChecks.filter(x => !x.stickyUsable).length;
  const compactFailures = results.exploreChecks.filter(x =>
    x.legendChecks.expected === 0
      ? !x.legendChecks.mechanism || !x.legendChecks.flowGuide || x.legendChecks.totalItems !== 0
      : x.legendChecks.mechanism || !x.legendChecks.originalGuide ||
    x.legendChecks.totalItems !== x.legendChecks.expected || !x.legendChecks.hasCompactClass || x.legendChecks.hasToggleButton ||
    !x.legendChecks.highlightsFirst || !x.legendChecks.highlightsHaveFunc ||
    !x.legendChecks.plainOmitFunc || x.legendChecks.clippedRows > 0
  ).length;
  const a11yFailures = results.exploreChecks.filter(x => x.a11yFindings.length > 0).length +
    results.noFigureChecks.filter(x => x.a11yFindings.length > 0).length;

  results.summary = {
    totalExploreStates: results.exploreChecks.length,
    totalNoFigureChecks: results.noFigureChecks.length,
    totalEmptyImageChecks: results.emptyImageChecks.length,
    totalCreditChecks: results.creditChecks.length,
    orderFailures,
    imgFailures,
    overflowFailures,
    stickyFailures,
    mechanisms: results.exploreChecks.filter(x => x.legendChecks.mechanism).length,
    anatomy: results.exploreChecks.filter(x => !x.legendChecks.mechanism).length,
    compactFailures,
    a11yFailures,
  };
  await writeFile(path.join(evidDir, 'layout-empty-credit-check.json'), JSON.stringify(results, null, 2) + '\n');
  console.log('SUMMARY:', JSON.stringify(results.summary));
  assert.equal(orderFailures + imgFailures + overflowFailures + stickyFailures + compactFailures + a11yFailures, 0);
});
