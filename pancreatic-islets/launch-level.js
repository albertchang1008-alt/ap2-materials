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
    "figures/pancreatic-islets-03-quiz.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          356,
          332
        ],
        "center": [
          356,
          246
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          647,
          146
        ],
        "center": [
          647,
          72
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          647,
          526
        ],
        "center": [
          647,
          446
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          647,
          332
        ],
        "center": [
          647,
          258
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          128,
          340
        ],
        "center": [
          128,
          240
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
          516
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
          516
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

    const MECHANISM_SVGS = {"figures/pancreatic-islets-02.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.48; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 5.5; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"14\" y=\"18\" width=\"238\" height=\"108\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"133.0\" y=\"72.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">高血糖（＋）</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"14\" y=\"146\" width=\"238\" height=\"118\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"133.0\" y=\"184.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#14532d\">胺基酸（＋）</text>\n    <text x=\"133.0\" y=\"227.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">副交感神經＋</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"14\" y=\"284\" width=\"238\" height=\"138\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/>\n    <text x=\"133.0\" y=\"311.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#4c1d95\">腸胃激素（＋）</text>\n    <text x=\"133.0\" y=\"353.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">胃泌素、胃抑素</text>\n    <text x=\"133.0\" y=\"396.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">CCK、胰泌素</text>\n  </g>\n  <path d=\"M 254 72 L 274 185\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <path d=\"M 254 205 L 274 235\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <path d=\"M 254 350 L 274 285\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"276\" y=\"108\" width=\"224\" height=\"296\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"388.0\" y=\"172.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">β細胞</text>\n    <text x=\"388.0\" y=\"214.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">分泌胰島素</text>\n    <text x=\"388.0\" y=\"256.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">前胰島素裂解</text>\n    <text x=\"388.0\" y=\"299.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">釋胰島素、C段</text>\n    <text x=\"388.0\" y=\"341.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">（腎上腺素−）</text>\n  </g>\n  <path d=\"M 502 185 L 520 125\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\"/>\n  <path d=\"M 502 295 L 520 335\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\"/>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"522\" y=\"16\" width=\"264\" height=\"190\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"654.0\" y=\"48.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">肌肉與脂肪細胞</text>\n    <text x=\"654.0\" y=\"90.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">秒：轉運體攝糖↑</text>\n    <text x=\"654.0\" y=\"133.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">時：脂質合成↑</text>\n    <text x=\"654.0\" y=\"175.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">並抑制脂解↓</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"522\" y=\"218\" width=\"264\" height=\"218\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"654.0\" y=\"243.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">肝臟</text>\n    <text x=\"654.0\" y=\"285.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">分：肝糖合成↑</text>\n    <text x=\"654.0\" y=\"327.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">蛋白合成↑</text>\n    <text x=\"654.0\" y=\"370.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">糖質新生↓</text>\n    <text x=\"654.0\" y=\"412.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">使血糖下降</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"14\" y=\"448\" width=\"772\" height=\"130\" rx=\"16\" fill=\"#ffffff\" stroke=\"#64748b\"/>\n    <text x=\"400.0\" y=\"492.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0f172a\">腦、紅血球攝糖不直接依賴胰島素促進</text>\n    <text x=\"400.0\" y=\"535.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">（對照：肌肉與脂肪細胞須胰島素促進攝糖）</text>\n  </g>\n</svg>", "figures/pancreatic-islets-03.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.48; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 5.5; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"16\" y=\"48\" width=\"224\" height=\"224\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"128.0\" y=\"118.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#14532d\">刺激＋</text>\n    <text x=\"128.0\" y=\"160.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">禁食、低血糖</text>\n    <text x=\"128.0\" y=\"203.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">胺基酸↑</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"16\" y=\"304\" width=\"224\" height=\"224\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"128.0\" y=\"353.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">抑制−</text>\n    <text x=\"128.0\" y=\"395.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">高血糖</text>\n    <text x=\"128.0\" y=\"438.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">胰島素</text>\n    <text x=\"128.0\" y=\"480.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">體制素</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"264\" y=\"184\" width=\"184\" height=\"212\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"356.0\" y=\"269.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">α細胞</text>\n    <text x=\"356.0\" y=\"312.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">分泌升糖素</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"510\" y=\"22\" width=\"274\" height=\"174\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"647.0\" y=\"67.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#14532d\">肝臟（是標的）</text>\n    <text x=\"647.0\" y=\"109.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">肝糖分解↑</text>\n    <text x=\"647.0\" y=\"152.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">糖質新生↑血糖↑</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"510\" y=\"214\" width=\"274\" height=\"162\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"647.0\" y=\"274.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">脂肪組織</text>\n    <text x=\"647.0\" y=\"317.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">促脂解↑</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"510\" y=\"394\" width=\"274\" height=\"184\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"647.0\" y=\"444.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">骨骼肌（非標的）</text>\n    <text x=\"647.0\" y=\"486.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">不促骨骼肌</text>\n    <text x=\"647.0\" y=\"529.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">肝糖分解</text>\n  </g>\n  <path d=\"M 242 165 L 262 250\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <path d=\"M 242 415 L 262 340\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"10 6\" marker-end=\"url(#arr-neg)\"/>\n  <path d=\"M 450 240 L 508 115\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <path d=\"M 450 295 L 508 295\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <path d=\"M 450 345 L 508 465\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"10 6\" marker-end=\"url(#arr-neg)\"/>\n  <g>\n    <rect x=\"453.0\" y=\"390.0\" width=\"52\" height=\"44\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n    <text x=\"479\" y=\"412\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">×</text>\n  </g>\n</svg>", "figures/pancreatic-islets-04.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.48; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 5.5; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"16\" y=\"20\" width=\"250\" height=\"204\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"141.0\" y=\"80.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">血糖↑</text>\n    <text x=\"141.0\" y=\"122.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">→胰島素↑</text>\n    <text x=\"141.0\" y=\"165.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">降血糖回恆定</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"282\" y=\"32\" width=\"236\" height=\"146\" rx=\"16\" fill=\"#ffffff\" stroke=\"#64748b\"/>\n    <text x=\"400.0\" y=\"84.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0f172a\">血糖恆定</text>\n    <text x=\"400.0\" y=\"127.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">負回饋調節</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"534\" y=\"20\" width=\"250\" height=\"204\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"659.0\" y=\"59.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">低血糖↓</text>\n    <text x=\"659.0\" y=\"101.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">→升糖素↑</text>\n    <text x=\"659.0\" y=\"144.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">肝糖分解↑</text>\n    <text x=\"659.0\" y=\"186.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">糖質新生↑</text>\n  </g>\n  <path d=\"M 268 105 L 280 105\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\"/>\n  <path d=\"M 532 105 L 520 105\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"16\" y=\"276\" width=\"246\" height=\"298\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"139.0\" y=\"362.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">兒茶酚胺</text>\n    <text x=\"139.0\" y=\"404.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">腎上腺素</text>\n    <text x=\"139.0\" y=\"447.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">正腎上腺素</text>\n    <text x=\"139.0\" y=\"489.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">動員糖與脂肪</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"277\" y=\"276\" width=\"246\" height=\"298\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/>\n    <text x=\"400.0\" y=\"362.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#4c1d95\">生長激素GH</text>\n    <text x=\"400.0\" y=\"404.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">抗胰島素：</text>\n    <text x=\"400.0\" y=\"447.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">減攝糖、促脂解</text>\n    <text x=\"400.0\" y=\"489.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">肝糖質新生↑</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"538\" y=\"276\" width=\"246\" height=\"298\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"661.0\" y=\"362.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#14532d\">皮質醇糖皮素</text>\n    <text x=\"661.0\" y=\"404.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">蛋白異化↑</text>\n    <text x=\"661.0\" y=\"447.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">供糖質新生</text>\n    <text x=\"661.0\" y=\"489.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">支持血糖回升</text>\n  </g>\n</svg>", "figures/pancreatic-islets-06.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.48; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 5.5; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"16\" y=\"24\" width=\"218\" height=\"232\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"125.0\" y=\"119.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">胰島素過多</text>\n    <text x=\"125.0\" y=\"162.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">→低血糖</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"264\" y=\"24\" width=\"246\" height=\"232\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"387.0\" y=\"98.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">胰島素缺乏</text>\n    <text x=\"387.0\" y=\"140.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">高血糖糖尿病</text>\n    <text x=\"387.0\" y=\"183.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">細胞用糖不足</text>\n  </g>\n  <path d=\"M 512 140 L 534 140\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"538\" y=\"24\" width=\"246\" height=\"232\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"661.0\" y=\"98.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">脂解、蛋白異化</text>\n    <text x=\"661.0\" y=\"140.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">游離脂肪酸↑</text>\n    <text x=\"661.0\" y=\"183.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">血中胺基酸↑</text>\n  </g>\n  <path d=\"M 661 258 L 661 304\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"538\" y=\"308\" width=\"246\" height=\"268\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"661.0\" y=\"400.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">酮體↑</text>\n    <text x=\"661.0\" y=\"442.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">游離脂肪酸</text>\n    <text x=\"661.0\" y=\"485.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">轉成酮體累積</text>\n  </g>\n  <path d=\"M 536 442 L 512 442\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-neg)\"/>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"264\" y=\"308\" width=\"246\" height=\"268\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"387.0\" y=\"400.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">血液變酸</text>\n    <text x=\"387.0\" y=\"442.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">代謝性酸中毒</text>\n    <text x=\"387.0\" y=\"485.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">（非呼吸性）</text>\n  </g>\n  <path d=\"M 262 442 L 236 442\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"16\" y=\"308\" width=\"218\" height=\"268\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"125.0\" y=\"400.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#14532d\">呼吸代償↑</text>\n    <text x=\"125.0\" y=\"442.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">呼吸加快</text>\n    <text x=\"125.0\" y=\"485.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">排出CO₂</text>\n  </g>\n</svg>"};

    function applyBoxHighlights(svg, highlightNums) {
      if (!svg) return;
      const boxes = svg.querySelectorAll('[data-box]');
      const activeSet = Array.isArray(highlightNums) && highlightNums.length
        ? new Set(highlightNums.map(String))
        : null;
      if (activeSet) {
        svg.dataset.hasHl = '1';
      } else {
        delete svg.dataset.hasHl;
      }
      for (const box of boxes) {
        box.classList.toggle('is-hl', Boolean(activeSet && activeSet.has(box.getAttribute('data-box'))));
      }
    }

    function mountInlineMechanismSvg(vp, img, markup, highlightNums) {
      if (!vp || !img || !vp.isConnected || !markup) return;
      const doc = new DOMParser().parseFromString(markup, 'image/svg+xml');
      const parsed = doc.documentElement;
      if (!parsed || parsed.tagName.toLowerCase() !== 'svg') return;
      const inlineSvg = document.importNode(parsed, true);
      inlineSvg.classList.add('figure-inline-svg');
      inlineSvg.setAttribute('aria-hidden', 'true');
      vp.querySelector('.figure-inline-svg')?.remove();
      applyBoxHighlights(inlineSvg, highlightNums);
      vp.append(inlineSvg);
      img.classList.add('figure-hidden-backing');
    }

    function openExploreZoom(vp, img) {
      const inlineSvg = vp?.querySelector('.figure-inline-svg');
      if (inlineSvg) {
        const enlarged = inlineSvg.cloneNode(true);
        diagram.replaceChildren(enlarged);
        dialog.showModal();
        return;
      }
      if (!img || !img.naturalWidth) return;
      const layers = document.createElement('div');
      layers.className = 'assessment-image-layers';
      layers.append(img.cloneNode(true));
      const ov = vp.querySelector('.figure-overlay-svg');
      if (ov) layers.append(ov.cloneNode(true));
      diagram.replaceChildren(layers);
      dialog.showModal();
      const enlargedSvg = layers.querySelector('.figure-overlay-svg');
      if (enlargedSvg) sizeOverlay(enlargedSvg);
    }

    const renderTeach = app.renderTeach;
    app.renderTeach = function(view, level) {
      renderTeach.call(this, view, level);
      const vp = view.querySelector('.diagram-viewport');
      const img = vp?.querySelector('img');
      if (!vp || !img) return;
      const src = img.getAttribute('src');
      const currentState = level?.states?.[this.state.stateIdx];
      vp.tabIndex = 0;
      vp.setAttribute('role', 'button');
      vp.setAttribute('aria-label', app.ui.zoom || '放大檢視圖片');
      vp.onclick = event => {
        if (event.target.closest('button')) return;
        openExploreZoom(vp, img);
      };
      vp.onkeydown = event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openExploreZoom(vp, img);
        }
      };
      if (Object.hasOwn(MECHANISM_SVGS, src)) {
        mountInlineMechanismSvg(vp, img, MECHANISM_SVGS[src], currentState?.highlightNums);
      } else {
        attachOverlay(vp, img, currentState?.highlightNums);
      }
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
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/pancreatic-islets-03-quiz.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "作答版純向量方框流程 SVG：移除文字名稱，保留方框與外殼動態疊加編號。"
  },
  "figures/pancreatic-islets-03.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/pancreatic-islets-04.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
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
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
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
