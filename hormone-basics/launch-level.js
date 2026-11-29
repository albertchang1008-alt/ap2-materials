(() => {
  'use strict';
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

  function addZoom(original) {
    if (!original) return;
    const region = original.closest('.node-figure');
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'btn btn-block assessment-zoom-button';
    open.textContent = app.ui.zoom;
    open.onclick = () => {
      if (!original.naturalWidth) return;
      const enlarged = original.cloneNode(true);
      enlarged.removeAttribute('data-assessment-figure');
      enlarged.style.width = `max(720px, ${original.naturalWidth || 800}px)`;
      diagram.replaceChildren(enlarged);
      dialog.showModal();
      diagram.scrollTo(0, 0);
    };
    region.append(open);
  }

  const renderQuiz = app.renderQuiz;
  app.renderQuiz = function(view, level) {
    renderQuiz.call(this, view, level);
    addZoom(view.querySelector('.node-figure img'));
  };

  const renderAssessment = app.renderAssessment;
  app.renderAssessment = function(view, question) {
    renderAssessment.call(this, view, question);
    addZoom(view.querySelector('[data-assessment-figure]'));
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
