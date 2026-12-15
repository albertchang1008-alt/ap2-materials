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

/* Overlay fixed-screen-pixel number badges and white-haloed leader lines anchored to teacher-calibrated endpoints. */
(() => {
  'use strict';
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const FONT_PX = 15;
  const CIRCLE_R_PX = 11.5;
  const CIRCLE_STROKE_PX = 2;
  const LEADER_WIDTH_PX = 2.2;
  const TIP_R_PX = 4.5;
  const TIP_STROKE_PX = 1.5;

  const FIGURE_OVERLAYS = {
    "figures/pancreatic-islets-01.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          245,
          205
        ],
        "center": [
          125,
          95
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          400,
          285
        ],
        "center": [
          400,
          105
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          345,
          390
        ],
        "center": [
          250,
          515
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          515,
          370
        ],
        "center": [
          575,
          505
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          105,
          345
        ],
        "center": [
          75,
          505
        ]
      },
      {
        "id": "pin-6",
        "num": 6,
        "tip": [
          565,
          240
        ],
        "center": [
          715,
          130
        ]
      }
    ],
    "figures/pancreatic-islets-02.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          345,
          300
        ],
        "center": [
          345,
          115
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          145,
          152
        ],
        "center": [
          75,
          75
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          155,
          300
        ],
        "center": [
          72,
          232
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          145,
          448
        ],
        "center": [
          75,
          525
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          628,
          182
        ],
        "center": [
          725,
          75
        ]
      },
      {
        "id": "pin-6",
        "num": 6,
        "tip": [
          628,
          415
        ],
        "center": [
          725,
          525
        ]
      }
    ],
    "figures/pancreatic-islets-03-quiz.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          305,
          300
        ],
        "center": [
          280,
          125
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          590,
          145
        ],
        "center": [
          725,
          75
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          595,
          458
        ],
        "center": [
          725,
          525
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          595,
          300
        ],
        "center": [
          728,
          300
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          118,
          300
        ],
        "center": [
          75,
          145
        ]
      }
    ],
    "figures/pancreatic-islets-03.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          305,
          300
        ],
        "center": [
          280,
          125
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          590,
          145
        ],
        "center": [
          725,
          75
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          595,
          458
        ],
        "center": [
          725,
          525
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          595,
          300
        ],
        "center": [
          728,
          300
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          118,
          300
        ],
        "center": [
          75,
          145
        ]
      }
    ],
    "figures/pancreatic-islets-04.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          180,
          162
        ],
        "center": [
          85,
          75
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          168,
          428
        ],
        "center": [
          85,
          525
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          338,
          438
        ],
        "center": [
          295,
          528
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          508,
          438
        ],
        "center": [
          520,
          528
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          675,
          418
        ],
        "center": [
          728,
          520
        ]
      },
      {
        "id": "pin-6",
        "num": 6,
        "tip": [
          420,
          265
        ],
        "center": [
          605,
          130
        ]
      }
    ],
    "figures/pancreatic-islets-05-quiz.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          548,
          238
        ],
        "center": [
          695,
          95
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          445,
          235
        ],
        "center": [
          450,
          82
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          275,
          325
        ],
        "center": [
          225,
          465
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          115,
          310
        ],
        "center": [
          72,
          175
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          590,
          490
        ],
        "center": [
          705,
          545
        ]
      },
      {
        "id": "pin-6",
        "num": 6,
        "tip": [
          330,
          245
        ],
        "center": [
          255,
          110
        ]
      }
    ],
    "figures/pancreatic-islets-05.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          548,
          238
        ],
        "center": [
          695,
          95
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          445,
          235
        ],
        "center": [
          450,
          82
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          275,
          325
        ],
        "center": [
          225,
          465
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          115,
          310
        ],
        "center": [
          72,
          175
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          590,
          490
        ],
        "center": [
          705,
          545
        ]
      },
      {
        "id": "pin-6",
        "num": 6,
        "tip": [
          330,
          245
        ],
        "center": [
          255,
          110
        ]
      }
    ],
    "figures/pancreatic-islets-06.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          155,
          215
        ],
        "center": [
          95,
          85
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          405,
          195
        ],
        "center": [
          355,
          78
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          615,
          182
        ],
        "center": [
          725,
          85
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          615,
          320
        ],
        "center": [
          728,
          320
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          412,
          435
        ],
        "center": [
          330,
          526
        ]
      },
      {
        "id": "pin-6",
        "num": 6,
        "tip": [
          630,
          445
        ],
        "center": [
          725,
          526
        ]
      }
    ]
  };
  function el(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    return node;
  }

  function sizeOverlay(svg) {
    if (!svg?.isConnected) return;
    const m = svg.getScreenCTM();
    if (!m) return;
    const ratio = Math.hypot(m.a, m.b);
    if (!ratio) return;
    const fontSize = FONT_PX / ratio;
    const circleR = CIRCLE_R_PX / ratio;
    const circleStroke = CIRCLE_STROKE_PX / ratio;
    const leaderWidth = LEADER_WIDTH_PX / ratio;
    const haloWidth = (LEADER_WIDTH_PX + 3) / ratio;
    const tipR = TIP_R_PX / ratio;
    const tipStroke = TIP_STROKE_PX / ratio;
    for (const node of svg.querySelectorAll('[data-leader-halo]')) {
      node.setAttribute('stroke-width', String(haloWidth));
    }
    for (const node of svg.querySelectorAll('[data-leader-id]')) {
      node.setAttribute('stroke-width', String(leaderWidth));
    }
    for (const node of svg.querySelectorAll('.focus-tip')) {
      node.setAttribute('r', String(tipR));
      node.setAttribute('stroke-width', String(tipStroke));
    }
    for (const g of svg.querySelectorAll('[data-number-id]')) {
      g.querySelector('circle').setAttribute('r', String(circleR));
      g.querySelector('circle').setAttribute('stroke-width', String(circleStroke));
      g.querySelector('text').setAttribute('font-size', String(fontSize));
    }
  }

  function buildOverlaySvg(points, highlightNums) {
    const highlighted = Array.isArray(highlightNums) && highlightNums.length ? new Set(highlightNums.map(String)) : null;
    const svg = el('svg', {
      class: 'figure-overlay-svg',
      viewBox: '0 0 800 600',
      preserveAspectRatio: 'xMidYMid meet',
      'aria-hidden': 'true',
    });
    const leaders = el('g', { 'data-figure-overlay-leaders': '', 'pointer-events': 'none' });
    const tips = el('g', { 'data-outlines': '', 'pointer-events': 'none' });
    const numbers = el('g', { 'data-numbers': '', 'pointer-events': 'none' });

    for (const pt of points) {
      const pathPts = `${pt.center[0]},${pt.center[1]} ${pt.tip[0]},${pt.tip[1]}`;
      leaders.append(
        el('polyline', {
          'data-leader-halo': pt.id,
          points: pathPts,
          fill: 'none',
          stroke: '#ffffff',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
        el('polyline', {
          'data-leader-id': pt.id,
          points: pathPts,
          fill: 'none',
          stroke: '#283b35',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
      );
      const active = !highlighted || highlighted.has(String(pt.num));
      const fill = active ? '#0369a1' : '#475569';
      tips.append(
        el('circle', {
          class: 'focus-tip',
          'data-focus-tip': pt.id,
          cx: pt.tip[0],
          cy: pt.tip[1],
          r: 12,
          fill,
          stroke: '#ffffff',
        }),
      );
      const g = el('g', { 'data-number-id': pt.id });
      const text = el('text', {
        x: pt.center[0],
        y: pt.center[1],
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        'font-family': 'system-ui, -apple-system, sans-serif',
        'font-weight': '700',
        fill: '#ffffff',
        'data-diagram-text': '',
      });
      text.textContent = String(pt.num);
      g.append(
        el('circle', {
          cx: pt.center[0],
          cy: pt.center[1],
          r: 30,
          fill,
          stroke: '#ffffff',
        }),
        text,
      );
      numbers.append(g);
    }
    svg.append(leaders, tips, numbers);
    return svg;
  }

  let activeObserver = null;
  function attachOverlay(container, img, highlightNums) {
    if (!container || !img) return null;
    const points = FIGURE_OVERLAYS[img.getAttribute('src')];
    if (!points?.length) return null;
    container.querySelector('.figure-overlay-svg')?.remove();
    const svg = buildOverlaySvg(points, highlightNums);
    container.append(svg);
    const resize = () => sizeOverlay(svg);
    activeObserver?.disconnect();
    activeObserver = new ResizeObserver(resize);
    activeObserver.observe(container);
    if (!img.complete) img.addEventListener('load', resize, { once: true });
    resize();
    return svg;
  }

  addEventListener('load', () => {
    const app = window.App;
    const dialog = document.createElement('dialog');
    dialog.className = 'modal-sheet assessment-zoom';
    dialog.setAttribute('aria-label', app.ui.zoom);
    const body = document.createElement('div');
    body.className = 'modal-body';
    const diagram = document.createElement('div');
    diagram.className = 'assessment-zoom-diagram';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'btn btn-primary btn-block';
    close.textContent = app.ui.close;
    close.onclick = () => dialog.close();
    body.append(diagram, close);
    dialog.append(body);
    document.body.append(dialog);

    function decorateQuestionFigure(original) {
      if (!original) return;
      const region = original.closest('.node-figure');
      let layers = original.closest('.assessment-image-layers');
      if (!layers) {
        layers = document.createElement('div');
        layers.className = 'assessment-image-layers';
        original.replaceWith(layers);
        layers.append(original);
      }
      attachOverlay(layers, original, null);
      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'btn btn-block assessment-zoom-button';
      open.textContent = app.ui.zoom;
      open.onclick = () => {
        if (!original.naturalWidth) return;
        const enlarged = layers.cloneNode(true);
        enlarged.querySelector('[data-assessment-figure]')?.removeAttribute('data-assessment-figure');
        diagram.replaceChildren(enlarged);
        dialog.showModal();
        const enlargedSvg = enlarged.querySelector('.figure-overlay-svg');
        if (enlargedSvg) sizeOverlay(enlargedSvg);
      };
      region.append(open);
    }

    const renderTeach = app.renderTeach;
    app.renderTeach = function(view, level) {
      renderTeach.call(this, view, level);
      const vp = view.querySelector('.diagram-viewport');
      const img = vp?.querySelector('img');
      const currentState = level?.states?.[this.state.stateIdx];
      attachOverlay(vp, img, currentState?.highlightNums);
    };

    const renderQuiz = app.renderQuiz;
    app.renderQuiz = function(view, level) {
      renderQuiz.call(this, view, level);
      decorateQuestionFigure(view.querySelector('.node-figure img'));
    };

    const renderAssessment = app.renderAssessment;
    app.renderAssessment = function(view, question) {
      renderAssessment.call(this, view, question);
      decorateQuestionFigure(view.querySelector('[data-assessment-figure]'));
    };
  }, { once: true });
})();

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

/* Display figure attribution and license in student view, synced with figures-attribution.json. */
(() => {
  'use strict';
  const FIGURE_ATTRIBUTIONS = {
  "figures/pancreatic-islets-01.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包圖稿說明製作純向量 SVG，編號與引線由外殼動態疊加。"
  },
  "figures/pancreatic-islets-02.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包圖稿說明製作純向量 SVG，編號與引線由外殼動態疊加。"
  },
  "figures/pancreatic-islets-03-quiz.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "由 pancreatic-islets-03.svg 複製，作答用移除連線與箭頭；構造與編號位置不變。"
  },
  "figures/pancreatic-islets-03.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包圖稿說明製作純向量 SVG，編號與引線由外殼動態疊加。"
  },
  "figures/pancreatic-islets-04.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包圖稿說明製作純向量 SVG，編號與引線由外殼動態疊加。"
  },
  "figures/pancreatic-islets-05-quiz.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "由 pancreatic-islets-05.svg 複製，作答用移除連線與箭頭；構造與編號位置不變。"
  },
  "figures/pancreatic-islets-05.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包圖稿說明製作純向量 SVG，編號與引線由外殼動態疊加。"
  },
  "figures/pancreatic-islets-06.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包圖稿說明製作純向量 SVG，編號與引線由外殼動態疊加。"
  }
};

  function ensureCreditFooter() {
    const app = document.getElementById('app');
    if (!app) return null;
    let footer = app.querySelector('footer.figure-credit-footer');
    if (!footer) {
      footer = document.createElement('footer');
      footer.className = 'figure-credit-footer';
      const details = document.createElement('details');
      details.className = 'figure-credit';
      const summary = document.createElement('summary');
      summary.textContent = '圖的出處與授權';
      const body = document.createElement('div');
      body.className = 'figure-credit-body';
      details.append(summary, body);
      footer.append(details);
      app.append(footer);
    }
    return footer;
  }

  function renderCredit() {
    const footer = ensureCreditFooter();
    if (!footer) return;
    const body = footer.querySelector('.figure-credit-body');
    const view = document.getElementById('app-view');
    const imgs = [...(view?.querySelectorAll('img') || [])]
      .map(img => img.getAttribute('src'))
      .filter(Boolean);
    const uniqueSrcs = [...new Set(imgs)];
    body.replaceChildren();
    if (!uniqueSrcs.length) {
      const p = document.createElement('p');
      p.textContent = '本畫面未顯示圖片；本單元圖片皆為純向量教案圖。';
      body.append(p);
      return;
    }
    for (const src of uniqueSrcs) {
      const row = FIGURE_ATTRIBUTIONS[src];
      if (!row) continue;
      for (const line of [
        `來源：${row.source}`,
        `授權：${row.license}`,
        `說明：${row.modified === false ? '未修改原圖' : row.modified}`,
      ]) {
        const p = document.createElement('p');
        p.textContent = line;
        body.append(p);
      }
    }
  }

  addEventListener('load', () => {
    const app = window.App;
    if (!app) return;
    const origRender = app.render;
    app.render = function() {
      const res = origRender.call(this);
      renderCredit();
      return res;
    };
    renderCredit();
  }, { once: true });
})();
