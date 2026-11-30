/* Stage adapter for immutable figure engines. MessageChannel works inside the player sandbox. */
(() => {
  'use strict';
  let active;
  function unmount() {
    if (!active) return;
    clearTimeout(active.timeout);
    active.channel.port1.close();
    active.frame.remove();
    active = null;
  }
  function layout(session) {
    const { frame, scale } = session;
    session.channel.port1.postMessage({ scale, height: innerHeight,
      top: frame.getBoundingClientRect().top + scrollY });
  }
  addEventListener('resize', () => { if (active) layout(active); });

  function mountStage(container, config, entries, index, scale) {
    const entry = entries[index];
    const frame = document.createElement('iframe');
    frame.title = '教學圖與看圖練習';
    frame.className = 'launch-frame';
    frame.src = entry.url;
    const channel = new MessageChannel();
    const session = { frame, scale, channel };
    active = session;
    const fail = () => { if (active === session) config.onError(); };
    session.timeout = setTimeout(fail, 8000);
    channel.port1.onmessage = ({ data }) => {
      if (active !== session || !data) return;
      const { type, values = [] } = data;
      if (type === 'question-entry') {
        window.scrollTo({top:0, behavior:'instant'});
      } else if (type === 'ready') {
        clearTimeout(session.timeout);
        layout(session);
      } else if (type === 'height' && Number.isFinite(values[0]) && values[0] > 0) {
        // Phone: cap the frame at the visible area so the stage scrolls inside it and its figure stays pinned on top.
        const content = Math.ceil(values[0]);
        const avail = Math.floor(innerHeight - frame.getBoundingClientRect().top - scrollY);
        frame.style.height = (frame.clientWidth <= 600 && avail > 320 ? Math.min(content, avail) : content) + 'px';
      } else if (type === 'error') {
        fail();
      } else if (type === 'pass') {
        if (index + 1 < entries.length) {
          config.events.endExplore?.();
          unmount();
          mountStage(container, config, entries, index + 1, session.scale);
        } else config.onPass();
      } else if (['explore', 'resumeExplore', 'answer', 'hint', 'findError', 'endExplore'].includes(type)) {
        if (type === 'explore' || type === 'resumeExplore') values[0] = entry.nodeNamespace + values[0];
        config.events[type]?.(...values);
      }
    };
    frame.addEventListener('load', () => {
      if (active === session) {
        frame.contentWindow.postMessage({
          type: 'launch-stage', scale: session.scale, height: innerHeight,
          top: frame.getBoundingClientRect().top + scrollY,
        }, '*', [channel.port2]);
      }
    }, { once: true });
    container.append(frame);
  }

  window.FigureLevel = Object.freeze({
    mount(container, config) {
      unmount();
      const entries = window.LaunchStages[config.stage];
      if (!entries?.length) return config.onError();
      mountStage(container, config, entries, 0, config.fontScale);
    },
    setFontScale(scale) {
      if (active) {
        active.scale = scale;
        layout(active);
      }
    },
    unmount,
  });

  // The shared shell submits the answer and stops its timer before calling this hook.
  // Let students read the explanation before the existing progression resumes.
  addEventListener('load', () => {
    const app = window.App;
    const advance = app.advanceAssessment;
    const dialog = document.getElementById('msg-dialog');
    app.advanceAssessment = function() {
      const { assStage, assIdx } = this.state;
      const question = this.data.assessment[assStage][assIdx];
      const text = question?.feedbackCorrect;
      if (!text || text === this.ui.correct) return advance.call(this);
      const keepOpen = event => event.preventDefault();
      dialog.addEventListener('cancel', keepOpen);
      this.showMsgDialog(text, () => {
        dialog.removeEventListener('cancel', keepOpen);
        advance.call(this);
      });
    };
  }, { once: true });
})();

/* Put the existing numbers over their matching base in the assessment. */
addEventListener('load', () => {
  const app = window.App;
  const renderAssessment = app.renderAssessment;
  app.renderAssessment = function(view, question) {
    renderAssessment.call(this, view, question);
    if (question.id !== 'pancreas-gi-hormones-case-q01') return;
    const base = view.querySelector('[data-assessment-figure]');
    if (!base) return;
    const layers = document.createElement('span');
    layers.className = 'assessment-image-layers assessment-native-overlay';
    base.replaceWith(layers);
    const svgNamespace = 'http://www.w3.org/2000/svg';
    const svg = (name, attributes) => {
      const element = document.createElementNS(svgNamespace, name);
      for (const [key,value] of Object.entries(attributes)) element.setAttribute(key, value);
      return element;
    };
    const overlay = svg('svg', {viewBox:'-114 -110 1662 1284', role:'img', 'aria-label':'胰臟定位圖編號 1 至 8'});
    const annotations = [
      [[470, 1095], [330, 710]],
      [[720, 211], [700, 390]],
      [[1170, 720], [1215, 320]],
      [[-38, 295], [155, 325]],
      [[1310, -38], [1290, 175]],
      [[700, 880], [560, 518]],
      [[416, 55], [425, 218]],
      [[-40, 725], [178, 705]],
    ];
    for (const [index, [[x,y],[tx,ty]]] of annotations.entries()) {
      const numeral = index + 1;
      overlay.append(
        svg('line', {x1:x,y1:y,x2:tx,y2:ty,'data-exception-leader':numeral}),
        svg('circle', {cx:tx,cy:ty,r:12,'data-exception-tip':numeral}),
      );
      const badge = svg('g', {'data-number-id':numeral, 'data-exception-label':numeral});
      const label = svg('text', {x,y, 'text-anchor':'middle','dominant-baseline':'central'});
      label.textContent = numeral;
      // Give the upper badge room at its reviewed coordinate.
      badge.append(svg('circle',{cx:x,cy:y,r:numeral === 5 ? 44 : 48}),label);
      overlay.append(badge);
    }
    layers.append(base, overlay);
  };
}, { once: true });

/* Keep the question and its options in view while allowing inspection of small diagram labels. */
addEventListener('load', () => {
  const app = window.App;
  const dialog = document.createElement('dialog');
  dialog.className = 'modal-sheet assessment-zoom';
  dialog.setAttribute('aria-label', app.ui.zoom);
  const body = document.createElement('div');
  body.className = 'modal-body';
  const diagram = document.createElement('div');
  diagram.className = 'assessment-zoom-diagram';
  diagram.tabIndex = 0;
  diagram.setAttribute('aria-label', '作答用圖，可捲動查看');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'btn btn-primary btn-block';
  close.textContent = app.ui.close;
  close.onclick = () => dialog.close();
  body.append(diagram, close);
  dialog.append(body);
  document.body.append(dialog);

  const renderAssessment = app.renderAssessment;
  app.renderAssessment = function(view, question) {
    renderAssessment.call(this, view, question);
    const original = view.querySelector('[data-assessment-figure]');
    if (!original) return;
    const region = original.closest('.node-figure');
    const layers = original.closest('.assessment-image-layers') || original;
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'btn btn-block assessment-zoom-button';
    open.textContent = app.ui.zoom;
    open.onclick = () => {
      if (!original.naturalWidth) return;
      const enlarged = layers.cloneNode(true);
      const images = enlarged.matches('img') ? [enlarged] : [...enlarged.querySelectorAll('img')];
      images[0].removeAttribute('data-assessment-figure');
      const wholeFigure = layers.classList.contains('assessment-native-overlay');
      enlarged.style.width = wholeFigure ? '100%' : `min(${original.naturalWidth}px, 180vw)`;
      diagram.setAttribute('aria-label', wholeFigure ? '放大作答用圖' : '作答用圖，可捲動查看');
      diagram.replaceChildren(enlarged);
      dialog.showModal();
      diagram.scrollTo(0, 0);
    };
    region.append(open);
  };
}, { once: true });

/* Keep the last explanation above the sticky action at the end of scrolling. */
addEventListener('load', () => {
  const app = window.App;
  const view = document.getElementById('app-view');
  const observer = new ResizeObserver(([entry]) => {
    view.style.setProperty('--guide-action-clearance', (entry.target.getBoundingClientRect().height + 8) + 'px');
  });
  const render = app.render;
  let entryId;
  app.render = function() {
    const { phase, levelIdx, questionIdx, assStage, assIdx } = this.state;
    const next = phase === 'QUIZ' ? `quiz-${levelIdx}-${questionIdx}` :
      phase === 'ASSESSMENT' ? `assessment-${assStage}-${assIdx}` : undefined;
    observer.disconnect();
    const result = render.call(this);
    const bar = view.querySelector('.actions-bar:has(#btn-start-quiz)');
    if (bar) {
      view.style.setProperty('--guide-action-clearance', (bar.getBoundingClientRect().height + 8) + 'px');
      observer.observe(bar);
    } else view.style.removeProperty('--guide-action-clearance');
    if (next && next !== entryId) window.scrollTo({top:0, behavior:'instant'});
    entryId = next;
    return result;
  };
}, {once:true});
