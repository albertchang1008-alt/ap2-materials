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
  summaryLabel: '重點：',
  nextLevel: '下一關',
  teachGuide: '看圖後開始作答',
  questionHeader: '第 {n} / {total} 題',
  stateProgress: '已看 {seen}／{total}',
  statesDone: '看完了',
  startQuiz: '開始作答',
  stateSeen: '已看',
  stateUnseen: '未看',
  unseen: '還有 {n} 個',
  submit: '確認送出',
  next: '下一題',
  retry: '再試一次',
  hint: '提示',
  hintLabel: '提示：',
  correct: '答對了',
  yes: '對',
  no: '錯',
  endingDone: '完成整理',
  truefalse: '是非題',
  transition: '準備評量',
  beginAssessment: '開始評量',
  tick: '✓',
};

const SVG_DATA = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#f8fafc"/></svg>';

function makeLesson(extra = {}) {
  return {
    title: '重考機制測試',
    slug: 'retry-demo',
    activityId: 'retry-demo',
    ...extra,
    ui,
    opening: { prompt: '合成測試資料' },
    encouragement: { correct: ['對了'], levelPass: ['過關'] },
    levels: [
      {
        id: 'L1',
        title: '第一關',
        summary: '完成',
        states: [
          { id: 's1', btnText: '狀態一', img: 'fig.svg', ratio: '4 / 3', caption: '說明一' },
        ],
        questions: [
          {
            id: 'q1',
            template: 'choice',
            mode: 'single',
            prompt: '第一題選甲',
            options: [{ id: 'a', text: '甲' }, { id: 'b', text: '乙' }],
            answer: 'a',
            hint: '選第一個方向',
            feedbackWrong: '正確答案就是甲（劇透）',
            feedbackCorrect: '正解甲',
            quizNoFigure: true,
          },
          {
            id: 'q2',
            template: 'choice',
            mode: 'single',
            prompt: '第二題選甲',
            options: [{ id: 'a', text: '甲' }, { id: 'b', text: '乙' }, { id: 'c', text: '丙' }],
            answer: 'a',
            hint: '想一下原理',
            feedbackWrong: '正確答案是甲（不應在重考模式顯示）',
            feedbackCorrect: '正解甲',
            quizNoFigure: true,
          },
        ],
      },
    ],
    ending: {
      steps: [
        {
          id: 'e1',
          prompt: '收尾第一題選甲',
          options: [{ id: 'a', text: '甲' }, { id: 'b', text: '乙' }],
          answer: 'a',
          feedbackWrong: '收尾一正解是甲（劇透）',
          feedbackCorrect: '對',
        },
        {
          id: 'e2',
          prompt: '收尾第二題選甲',
          options: [{ id: 'a', text: '甲' }, { id: 'b', text: '乙' }],
          answer: 'a',
          feedbackWrong: '收尾二正解是甲（劇透）',
          feedbackCorrect: '對',
        },
      ],
      completeMessage: '完成',
    },
    truefalse: [
      {
        id: 'tf1',
        prompt: '是非一為對',
        answer: true,
        feedbackWrong: '正解為對（劇透）',
        feedbackCorrect: '對',
      },
      {
        id: 'tf2',
        prompt: '是非二為錯',
        answer: false,
        feedbackWrong: '正解為錯（劇透）',
        feedbackCorrect: '對',
      },
    ],
    assessment: { intro: '評量', passMessage: '通過', failMessage: '重考', foundation: [], case: [] },
  };
}

test('Existing D1-D8 and E1-E2 materials do not opt in to quizRetryMode', async () => {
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
    assert.equal(ctx.window.MaterialShellContent.quizRetryMode, undefined, `${slug} must not opt in to quizRetryMode`);
  }
});

test('Default behavior reveals answer and stays on same question when quizRetryMode is unset', () =>
  harness(async ({ base, browser, put }) => {
    await put('demo/fig.svg', SVG_DATA);
    await put('demo/index.html', thinIndex());
    await put('demo/lesson-data.js', `window.MaterialShellContent = ${JSON.stringify(makeLesson())};`);

    const { context, page, errors } = await setupPage(browser, { scale: 1 });
    try {
      await page.goto(`${base}/demo/index.html`);
      await page.locator('#btn-start').click();
      await page.clock.runFor(6500);
      await page.locator('#btn-start-quiz').click();
      await page.locator('[data-opt-id="a"]').click();
      await page.locator('#btn-submit-choice').click();
      await page.locator('#btn-next-q').click();

      // Wrong on Q2 in default mode -> green highlight on 'a' and countdown retry staying at Q2
      await page.locator('[data-opt-id="b"]').click();
      await page.locator('#btn-submit-choice').click();
      assert.equal(await page.locator('[data-opt-id="a"].correct').count(), 1);
      assert.match(await page.locator('.feedback-box').textContent(), /不應在重考模式顯示/);
      await page.clock.runFor(6500);
      await page.locator('#btn-retry').click();
      assert.equal(await page.evaluate(() => window.App.state.questionIdx), 1);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }));

test('quizRetryMode: "revisit" hides answer, forces teach revisit and restarts level/ending/tf from Q1', () =>
  harness(async ({ base, browser, put }) => {
    await put('demo/fig.svg', SVG_DATA);
    await put('demo/index.html', thinIndex());
    await put('demo/lesson-data.js', `window.MaterialShellContent = ${JSON.stringify(makeLesson({ quizRetryMode: 'revisit' }))};`);

    for (const scale of [1, 1.3]) {
      const { context, page, errors } = await setupPage(browser, { scale });
      try {
        await page.goto(`${base}/demo/index.html`);
        await page.locator('#btn-start').click();
        await page.clock.runFor(6500);
        await page.locator('#btn-start-quiz').click();

        // Pass Q1, answer wrong on Q2
        await page.locator('[data-opt-id="a"]').click();
        await page.locator('#btn-submit-choice').click();
        await page.locator('#btn-next-q').click();
        await page.locator('[data-opt-id="b"]').click();
        await page.locator('#btn-submit-choice').click();

        assert.equal(await page.locator('[data-opt-id="a"].correct').count(), 0, 'must not highlight correct option on wrong');
        assert.equal(await page.locator('[data-opt-id="b"].wrong').count(), 1);
        const fbText = await page.locator('.feedback-box').textContent();
        assert.match(fbText, /提示： 想一下原理/);
        assert.doesNotMatch(fbText, /不應在重考模式顯示/);
        assert.deepEqual(await accessibility(page), []);

        // Click revisit button -> returns to TEACH with seenStates cleared
        await page.locator('#btn-retry').click();
        assert.equal(await page.evaluate(() => window.App.state.phase), 'TEACH');
        assert.equal(await page.evaluate(() => window.App.state.seenStates.size), 0);
        assert.equal(await page.locator('#btn-start-quiz').getAttribute('aria-disabled'), 'true');

        // Re-watch state -> returns to Q1 (questionIdx === 0)
        await page.clock.runFor(6500);
        assert.equal(await page.locator('#btn-start-quiz').getAttribute('aria-disabled'), null);
        await page.locator('#btn-start-quiz').click();
        assert.equal(await page.evaluate(() => window.App.state.questionIdx), 0);

        // Pass L1 completely to reach ENDING
        await page.locator('[data-opt-id="a"]').click();
        await page.locator('#btn-submit-choice').click();
        await page.locator('#btn-next-q').click();
        await page.locator('[data-opt-id="a"]').click();
        await page.locator('#btn-submit-choice').click();
        await page.locator('#btn-next-q').click();
        await page.locator('#btn-next-level').click();

        // ENDING: pass E1, answer wrong on E2 -> no green, resets to step 0
        await page.locator('[data-end-opt="a"]').click();
        await page.locator('#btn-submit-ending').click();
        await page.locator('#btn-next-ending').click();
        await page.locator('[data-end-opt="b"]').click();
        await page.locator('#btn-submit-ending').click();
        assert.equal(await page.locator('[data-end-opt="a"].correct').count(), 0);
        assert.doesNotMatch(await page.locator('.feedback-box').textContent(), /劇透/);
        await page.locator('#btn-retry-ending').click();
        assert.equal(await page.evaluate(() => window.App.state.endingStepIdx), 0);

        // Pass ENDING to reach TRUEFALSE
        await page.locator('[data-end-opt="a"]').click();
        await page.locator('#btn-submit-ending').click();
        await page.locator('#btn-next-ending').click();
        await page.locator('[data-end-opt="a"]').click();
        await page.locator('#btn-submit-ending').click();
        await page.locator('#btn-next-ending').click();
        await page.locator('#btn-to-tf').click();

        // TRUEFALSE: pass TF1, wrong TF2 -> no green, resets to tfIdx === 0
        await page.locator('[data-tf-val="true"]').click();
        await page.locator('#btn-submit-tf').click();
        await page.locator('#btn-next-tf').click();
        await page.locator('[data-tf-val="true"]').click();
        await page.locator('#btn-submit-tf').click();
        assert.equal(await page.locator('[data-tf-val="false"].correct').count(), 0);
        assert.doesNotMatch(await page.locator('.feedback-box').textContent(), /劇透/);
        assert.deepEqual(await accessibility(page), []);
        await page.locator('#btn-retry-tf').click();
        assert.equal(await page.evaluate(() => window.App.state.tfIdx), 0);

        assert.deepEqual(errors, []);
      } finally {
        await context.close();
      }
    }
  }));
