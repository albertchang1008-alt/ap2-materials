/* Runs in the stage document. Figure assets and lesson data use ordinary document loads. */
(() => {
  'use strict';
  const stageId = document.body.dataset.stage;
  const root = document.querySelector('#app');
  let started = false;
  addEventListener('message', event => {
    if (started || event.source !== parent || event.data?.type !== 'launch-stage' || !event.ports[0]) return;
    started = true;
    const port = event.ports[0];
    const send = (type, ...values) => port.postMessage({ type, values });
    const events = Object.fromEntries(['explore', 'resumeExplore', 'endExplore', 'answer', 'hint', 'findError']
      .map(type => [type, (...values) => send(type, ...values)]));
    events.nodeTime = events.complete = () => {};
    const layout = ({ height, top }) => {
      const style = document.documentElement.style;
      style.setProperty('--review-viewport-height', height + 'px');
      style.setProperty('--review-available-height', Math.max(0, height - top) + 'px');
    };
    layout(event.data);
    let scale;
    try {
      if (window.MECHANISM_LESSON_DATA) {
        const provider = window.FigureLevel;
        provider.mount(root, { lesson: window.MECHANISM_LESSON_DATA, stage: stageId,
          fontScale: event.data.scale, events, onError: () => send('error'), onPass: () => send('pass') });
        scale = n => provider.setFontScale(n);
      } else {
        const data = window.LESSON_DATA;
        document.body.dataset.reviewNav = data.navVersion || '';
        const stageIndex = data.stages.findIndex(s => s.id === stageId);
        if (stageIndex < 0) throw new Error('Missing stage');
        const stage = data.stages[stageIndex];
        const nativeEmbedding = document.body.dataset.embedding === 'true';
        if (!nativeEmbedding) {
          // Legacy engines emit a full exploration ID. The shell adds the unit and level.
          const prefix = stage.nodePrefix + '-';
          events.explore = id => send('explore', id.slice(prefix.length));
        }
        if (nativeEmbedding) root.classList.add('is-embedded');
        const opts = nativeEmbedding ? { events, embedding: { stageIndex,
          fontScale: event.data.scale, onPass: () => send('pass'), onError: () => send('error') } } : { events };
        const app = new window.InteractiveCore.App(root, data, opts);
        window.PilotApp = app;
        if (!nativeEmbedding) {
          app.s.stage = stageIndex;
          app.shuffle();
          app.scale(event.data.scale, false);
          app.render();
          app.figure.probe.addEventListener('error', () => send('error'), { once: true });
          let phase, previousActive;
          new MutationObserver(() => {
            if (app.s.phase === 'find' && phase !== 'find') send('endExplore');
            if (app.s.phase === 'explore' && app.s.active && app.s.active !== previousActive) send('resumeExplore', app.s.active);
            if (['stage-done', 'done'].includes(app.s.phase) && !['stage-done', 'done'].includes(phase)) send('pass');
            phase = app.s.phase;
            previousActive = app.s.active;
          }).observe(app.work, { childList: true });
        }
        const svg = app.figure.svg;
        const overview = document.createElement('dialog');
        overview.className = 'numbered-overview';
        overview.setAttribute('aria-label', '放大看完整標示');
        const overviewDrawing = document.createElement('div');
        overviewDrawing.className = 'numbered-overview-drawing';
        const closeOverview = document.createElement('button');
        closeOverview.type = 'button';
        closeOverview.textContent = '返回作答';
        closeOverview.addEventListener('click', () => overview.close());
        overview.append(overviewDrawing, closeOverview);
        overview.addEventListener('close', () => overviewDrawing.replaceChildren());
        document.body.append(overview);

        app.inspectBtn.addEventListener('click', event => {
          if (app.s.phase !== 'find') return;
          event.stopImmediatePropagation();
          const clone = svg.cloneNode(true);
          // Fit all visible markers, badges, leaders, and original tips as one unit.
          // The uncloned figure is left in its original state on return.
          const selector = [
            '[data-number-id]',
            '[data-number-leaders] path',
            '[data-focus-tip]',
            '[data-original-extension]',
            '[data-original-badge-extension]',
            '[data-badge-extensions] polyline',
            '[data-question-badge]',
            '[data-path-badge]',
            '[data-chinese-overlay]',
            '[data-outlines] *'
          ].join(', ');
          const boxes = [...svg.querySelectorAll(selector)]
            .filter(node => node.checkVisibility() && node.getClientRects().length)
            .map(node => node.getBBox()).filter(box => box.width || box.height);
          for (const marker of svg.querySelectorAll('[data-number-id]')) {
            if (!marker.checkVisibility() || !marker.getClientRects().length) continue;
            const node = app.node(marker.dataset.numberId);
            for (const index of node?.originalLeaderPaths ?? []) {
              const source = app.d?.figure?.retainedLeaderPaths?.[index];
              const nums = source?.path?.match(/-?[\d.]+/g)?.map(Number);
              if (!nums?.length) continue;
              const xs = nums.filter((_, i) => i % 2 === 0);
              const ys = nums.filter((_, i) => i % 2 === 1);
              const minX = Math.min(...xs), minY = Math.min(...ys);
              boxes.push({ x: minX, y: minY, width: Math.max(...xs) - minX, height: Math.max(...ys) - minY });
            }
          }
          let viewBox;
          if (!boxes.length) {
            viewBox = app.figure.view();
          } else {
            const pad = 28;
            let left = Math.min(...boxes.map(b => b.x)) - pad;
            let top = Math.min(...boxes.map(b => b.y)) - pad;
            let right = Math.max(...boxes.map(b => b.x + b.width)) + pad;
            let bottom = Math.max(...boxes.map(b => b.y + b.height)) + pad;
            const minW = 240, minH = 180;
            if (right - left < minW) {
              const extra = (minW - (right - left)) / 2;
              left -= extra;
              right += extra;
            }
            if (bottom - top < minH) {
              const extra = (minH - (bottom - top)) / 2;
              top -= extra;
              bottom += extra;
            }
            viewBox = [left, top, right - left, bottom - top];
          }
          clone.removeAttribute('style');
          clone.setAttribute('viewBox', viewBox.join(' '));
          clone.setAttribute('role', 'img');
          clone.removeAttribute('tabindex');
          for (const el of clone.querySelectorAll('[tabindex]')) el.removeAttribute('tabindex');
          // Renumber local defs to avoid collisions with the original SVG in this document.
          const refs = new Map([...clone.querySelectorAll('[id]')].map(el => [el.id, 'overview-' + el.id]));
          for (const el of clone.querySelectorAll('*')) {
            if (refs.has(el.id)) el.id = refs.get(el.id);
            for (const attr of [...el.attributes]) {
              const updated = attr.value.replace(/url\(#([^)]*)\)/g, (all,id) =>
                refs.has(id) ? 'url(#' + refs.get(id) + ')' : all);
              if (updated !== attr.value) el.setAttribute(attr.name, updated);
            }
          }
          overviewDrawing.replaceChildren(clone);
          overview.showModal();
        }, true);

        const observeGuideBar = new ResizeObserver(([entry]) => {
          root.style.setProperty('--guide-action-clearance', (entry.target.getBoundingClientRect().height + 8) + 'px');
        });
        let questionEntry;
        const updateView = () => {
          observeGuideBar.disconnect();
          const bar = app.work.querySelector('.actions:has(#start-find, #guide-next)');
          if (bar) {
            root.style.setProperty('--guide-action-clearance', (bar.getBoundingClientRect().height + 8) + 'px');
            observeGuideBar.observe(bar);
          } else root.style.removeProperty('--guide-action-clearance');
          const id = app.s.phase === 'find' ? app.question()?.id : undefined;
          if (id && id !== questionEntry) {
            window.scrollTo({top:0, behavior:'instant'});
            send('question-entry');
          }
          questionEntry = id;
        };
        new MutationObserver(updateView).observe(app.work, {childList:true});
        updateView();
        if (stageId === 'd6-l2') {
          const wrap = () => {
            const suffix = '（至肝靜脈）';
            for (const text of svg.querySelectorAll('[data-path-badge="outflow"] text, [data-chinese-overlay] text')) {
              if (text.hasAttribute('data-wrapped') || !text.textContent.endsWith('小葉間靜脈'+suffix)) continue;
              const label = text.textContent.slice(0, -suffix.length);
              text.setAttribute('data-wrapped', '');
              text.replaceChildren(...[[label,'-.65em'],[suffix,'.95em']].map(([value, dy]) => {
                const line = document.createElementNS(svg.namespaceURI, 'tspan');
                line.textContent = value;
                line.setAttribute('x', text.getAttribute('x'));
                line.setAttribute('dy', dy);
                return line;
              }));
              app.figure.sizeText();
            }
          };
          new MutationObserver(wrap).observe(svg, { childList: true });
          wrap();
        }
        const canGuide = event => data.navVersion === '3.4' && app.s.phase === 'explore' &&
          event.target.closest('[data-nav-label]');
        svg.addEventListener('click', event => {
          if (!app.figure.inspectMode && !canGuide(event)) event.stopImmediatePropagation();
        }, true);
        svg.addEventListener('keydown', event => {
          if (['Enter', ' '].includes(event.key) && !canGuide(event)) event.stopImmediatePropagation();
        }, true);
        const badges = () => {
          for (const mark of svg.querySelectorAll('[data-number-id][role="button"]')) {
            mark.setAttribute('role', 'img');
            mark.removeAttribute('tabindex');
            mark.removeAttribute('aria-disabled');
          }
        };
        new MutationObserver(badges).observe(svg, { childList: true });
        badges();
        scale = n => app.scale(n, false);
      }
      port.onmessage = ({ data }) => {
        layout(data);
        scale(data.scale);
      };
      new ResizeObserver(() => send('height', root.getBoundingClientRect().height)).observe(root);
      send('height', root.getBoundingClientRect().height);
      send('ready');
    } catch (error) {
      console.error(error.message);
      send('error');
    }
  });
})();
