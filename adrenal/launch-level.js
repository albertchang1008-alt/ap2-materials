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
  "figures/adrenal-01.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        254,
        199
      ],
      "center": [
        118,
        121
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        462,
        178
      ],
      "center": [
        393,
        102
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        166,
        362
      ],
      "center": [
        76,
        435
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        625,
        303
      ],
      "center": [
        724,
        390
      ]
    }
  ],
  "figures/adrenal-02.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        86,
        340
      ],
      "center": [
        56,
        250
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        128,
        358
      ],
      "center": [
        254,
        380
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        540,
        222
      ],
      "center": [
        615,
        170
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        540,
        284
      ],
      "center": [
        615,
        262
      ]
    },
    {
      "id": "pin-5",
      "num": 5,
      "tip": [
        540,
        367
      ],
      "center": [
        615,
        354
      ]
    },
    {
      "id": "pin-6",
      "num": 6,
      "tip": [
        540,
        428
      ],
      "center": [
        615,
        446
      ]
    }
  ],
  "figures/adrenal-02-quiz.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        86,
        340
      ],
      "center": [
        56,
        250
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        128,
        358
      ],
      "center": [
        254,
        380
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        540,
        222
      ],
      "center": [
        615,
        170
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        540,
        284
      ],
      "center": [
        615,
        262
      ]
    },
    {
      "id": "pin-5",
      "num": 5,
      "tip": [
        540,
        367
      ],
      "center": [
        615,
        354
      ]
    },
    {
      "id": "pin-6",
      "num": 6,
      "tip": [
        540,
        428
      ],
      "center": [
        615,
        446
      ]
    }
  ],
  "figures/adrenal-03.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        240,
        335
      ],
      "center": [
        240,
        465
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        425,
        295
      ],
      "center": [
        395,
        180
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        555,
        355
      ],
      "center": [
        515,
        495
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        635,
        272
      ],
      "center": [
        725,
        185
      ]
    },
    {
      "id": "pin-5",
      "num": 5,
      "tip": [
        648,
        398
      ],
      "center": [
        725,
        485
      ]
    },
    {
      "id": "pin-6",
      "num": 6,
      "tip": [
        320,
        128
      ],
      "center": [
        220,
        75
      ]
    }
  ],
  "figures/adrenal-03b-quiz.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        248,
        378
      ],
      "center": [
        248,
        230
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        456,
        378
      ],
      "center": [
        400,
        535
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        675,
        535
      ],
      "center": [
        535,
        535
      ]
    },
    {
      "id": "pin-6",
      "num": 6,
      "tip": [
        468,
        101
      ],
      "center": [
        468,
        230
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
    const zoom = svg.closest('.assessment-zoom') ? 1.35 : 1;
    const ratio = Math.hypot(m.a, m.b) / zoom;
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
      const active = !highlighted || highlighted.has(String(pt.num));
      const opacity = active ? 1 : 0.32;
      leaders.append(
        el('polyline', {
          'data-leader-halo': pt.id, opacity,
          points: pathPts,
          fill: 'none',
          stroke: '#ffffff',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
        el('polyline', {
          'data-leader-id': pt.id, opacity,
          points: pathPts,
          fill: 'none',
          stroke: '#283b35',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
      );
      const fill = active ? '#0369a1' : '#475569';
      tips.append(
        el('circle', {
          class: 'focus-tip',
          'data-focus-tip': pt.id, opacity,
          cx: pt.tip[0],
          cy: pt.tip[1],
          r: 12,
          fill,
          stroke: '#ffffff',
        }),
      );
      const g = el('g', { 'data-number-id': pt.id, opacity });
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

    function showZoom(art, explore = false) {
      diagram.classList.toggle('explore-zoom', explore);
      diagram.replaceChildren(art);
      dialog.showModal();
      diagram.scrollTo(0, 0);
      const overlay = art.querySelector('.figure-overlay-svg');
      if (overlay) sizeOverlay(overlay);
    }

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
        showZoom(enlarged);
      };
      region.append(open);
    }

    const MECHANISM_SVGS = {"figures/adrenal-03b.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\">\n    <rect class=\"card\" x=\"14\" y=\"210\" width=\"92\" height=\"170\" rx=\"16\" fill=\"#ffffff\" stroke=\"#64748b\"/>\n    <text x=\"60.0\" y=\"275.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">脊</text>\n    <text x=\"60.0\" y=\"316.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">髓</text>\n  </g>\n  <path d=\"M 108 248 L 130 248 L 130 101 L 154 101\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\"/>\n  <g class=\"mech-box\">\n    <rect class=\"card\" x=\"158\" y=\"34\" width=\"166\" height=\"134\" rx=\"16\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-dasharray=\"8 5\"/>\n    <text x=\"241.0\" y=\"81.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">節前纖維</text>\n    <text x=\"241.0\" y=\"122.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（對照）</text>\n  </g>\n  <path d=\"M 326 101 L 348 101\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\"/>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"352\" y=\"34\" width=\"236\" height=\"134\" rx=\"16\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-dasharray=\"8 5\"/>\n    <text x=\"470.0\" y=\"81.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">交感節後神經元</text>\n    <text x=\"470.0\" y=\"122.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（對照）</text>\n  </g>\n  <path d=\"M 590 101 L 610 101\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\"/>\n  <g class=\"mech-box\">\n    <rect class=\"card\" x=\"614\" y=\"34\" width=\"172\" height=\"134\" rx=\"16\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-dasharray=\"8 5\"/>\n    <text x=\"700.0\" y=\"81.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">目標器官</text>\n    <text x=\"700.0\" y=\"122.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（對照）</text>\n  </g>\n  <path d=\"M 108 326 L 130 326 L 130 378 L 154 378\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"158\" y=\"304\" width=\"180\" height=\"148\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"248.0\" y=\"358.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">同一條</text>\n    <text x=\"248.0\" y=\"399.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">節前纖維</text>\n  </g>\n  <path d=\"M 340 378 L 362 378\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"366\" y=\"304\" width=\"180\" height=\"148\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"456.0\" y=\"358.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">嗜鉻細胞</text>\n    <text x=\"456.0\" y=\"399.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">與節後同源</text>\n  </g>\n  <path d=\"M 548 348 L 576 276\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\"/>\n  <path d=\"M 548 408 L 576 420\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\"/>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"580\" y=\"194\" width=\"190\" height=\"152\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"675.0\" y=\"250.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#78350f\">腎上腺素</text>\n    <text x=\"675.0\" y=\"291.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">主：約80%</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"580\" y=\"362\" width=\"190\" height=\"96\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/>\n    <text x=\"675.0\" y=\"390.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">正腎上腺素</text>\n    <text x=\"675.0\" y=\"431.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（約20%）</text>\n  </g>\n  <path d=\"M 772 270 L 788 270 L 788 532 L 774 532\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\"/>\n  <path d=\"M 675 460 L 675 476\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\"/>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"580\" y=\"480\" width=\"190\" height=\"102\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"675.0\" y=\"511.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">進入血液</text>\n    <text x=\"675.0\" y=\"552.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（血竇）</text>\n  </g>\n</svg>", "figures/adrenal-04.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\">\n    <rect class=\"card\" x=\"18\" y=\"16\" width=\"764\" height=\"72\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"400.0\" y=\"52.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#78350f\">兒茶酚胺（作用比單次神經刺激持久）</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"16\" y=\"110\" width=\"246\" height=\"218\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"139.0\" y=\"157.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">心臟</text>\n    <text x=\"139.0\" y=\"199.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">心跳↑</text>\n    <text x=\"139.0\" y=\"240.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">心肌收縮力↑</text>\n    <text x=\"139.0\" y=\"282.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">心輸出量↑</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"277\" y=\"110\" width=\"246\" height=\"218\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"400.0\" y=\"178.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">糖類動員</text>\n    <text x=\"400.0\" y=\"219.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">肝糖分解↑</text>\n    <text x=\"400.0\" y=\"261.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">糖質新生↑</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"538\" y=\"110\" width=\"246\" height=\"218\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"661.0\" y=\"178.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">能量來源</text>\n    <text x=\"661.0\" y=\"219.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">脂解作用↑</text>\n    <text x=\"661.0\" y=\"261.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">供緊急能量</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"16\" y=\"356\" width=\"246\" height=\"222\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"139.0\" y=\"447.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">呼吸道</text>\n    <text x=\"139.0\" y=\"488.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">呼吸道擴張</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"277\" y=\"356\" width=\"246\" height=\"222\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/>\n    <text x=\"400.0\" y=\"426.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#4c1d95\">胃與消化腺</text>\n    <text x=\"400.0\" y=\"467.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">胃排空↓</text>\n    <text x=\"400.0\" y=\"509.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">消化液分泌↓</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"538\" y=\"356\" width=\"246\" height=\"222\" rx=\"16\" fill=\"#ffffff\" stroke=\"#64748b\"/>\n    <text x=\"661.0\" y=\"426.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0f172a\">血管</text>\n    <text x=\"661.0\" y=\"467.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">各器官反應不同</text>\n    <text x=\"661.0\" y=\"509.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">非全部收縮</text>\n  </g>\n</svg>", "figures/adrenal-05.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"14\" y=\"24\" width=\"210\" height=\"232\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"119.0\" y=\"99.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">啟動因素</text>\n    <text x=\"119.0\" y=\"140.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">壓力、低血糖</text>\n    <text x=\"119.0\" y=\"182.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">日變節律</text>\n  </g>\n  <path d=\"M 226 100 L 244 100\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"248\" y=\"22\" width=\"256\" height=\"152\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"376.0\" y=\"57.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">下視丘</text>\n    <text x=\"376.0\" y=\"98.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">促腎上腺皮質素</text>\n    <text x=\"376.0\" y=\"140.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">釋放因子CRF</text>\n  </g>\n  <path d=\"M 376 176 L 376 210\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"248\" y=\"214\" width=\"256\" height=\"152\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"376.0\" y=\"249.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">腦下垂體前葉</text>\n    <text x=\"376.0\" y=\"290.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">促腎上腺皮質素</text>\n    <text x=\"376.0\" y=\"332.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">（ACTH）</text>\n  </g>\n  <path d=\"M 376 368 L 376 404\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"248\" y=\"410\" width=\"256\" height=\"166\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"376.0\" y=\"452.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#14532d\">腎上腺皮質</text>\n    <text x=\"376.0\" y=\"493.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">束狀帶糖皮素</text>\n    <text x=\"376.0\" y=\"535.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">（主：皮質醇）</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"14\" y=\"326\" width=\"210\" height=\"174\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"119.0\" y=\"372.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">負回饋調節</text>\n    <text x=\"119.0\" y=\"413.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">糖皮素</text>\n    <text x=\"119.0\" y=\"455.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">回饋調節上游</text>\n  </g>\n  <path d=\"M 246 530 L 119 530 L 119 504\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"10 6\" marker-end=\"url(#arr-neg)\"/>\n  <path d=\"M 226 412 L 244 290\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"10 6\" marker-end=\"url(#arr-neg)\"/>\n  <path d=\"M 506 495 L 522 495\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"526\" y=\"24\" width=\"258\" height=\"552\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/>\n    <text x=\"655.0\" y=\"196.9\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#4c1d95\">目標組織作用</text>\n    <text x=\"655.0\" y=\"238.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">蛋白異化↑</text>\n    <text x=\"655.0\" y=\"280.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">肝糖質新生↑</text>\n    <text x=\"655.0\" y=\"321.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">脂解↑→血糖↑</text>\n    <text x=\"655.0\" y=\"363.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">抑制發炎與免疫</text>\n    <text x=\"655.0\" y=\"404.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">（非增強免疫）</text>\n  </g>\n</svg>", "figures/adrenal-06.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"16\" y=\"22\" width=\"246\" height=\"170\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"139.0\" y=\"87.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">庫辛氏症候群</text>\n    <text x=\"139.0\" y=\"128.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">糖皮素過量</text>\n  </g>\n  <path d=\"M 139 194 L 139 224\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"16\" y=\"228\" width=\"246\" height=\"350\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"139.0\" y=\"341.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">月亮臉水牛肩</text>\n    <text x=\"139.0\" y=\"383.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">高血糖高血壓</text>\n    <text x=\"139.0\" y=\"424.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">低血鉀骨流失</text>\n    <text x=\"139.0\" y=\"466.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">肌無力傷口差</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"277\" y=\"22\" width=\"246\" height=\"232\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"400.0\" y=\"76.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">愛迪生氏病</text>\n    <text x=\"400.0\" y=\"118.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">皮質萎縮不足</text>\n    <text x=\"400.0\" y=\"159.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">糖皮素↓低血糖</text>\n    <text x=\"400.0\" y=\"201.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">疲倦、低血壓</text>\n  </g>\n  <path d=\"M 400 256 L 400 286\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"10 6\" marker-end=\"url(#arr-neg)\"/>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"277\" y=\"290\" width=\"246\" height=\"288\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"400.0\" y=\"393.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">負回饋ACTH↑</text>\n    <text x=\"400.0\" y=\"434.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">促腎上腺皮質素</text>\n    <text x=\"400.0\" y=\"476.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">皮膚色素沈積</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"538\" y=\"22\" width=\"246\" height=\"170\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"661.0\" y=\"87.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">醛固酮過多</text>\n    <text x=\"661.0\" y=\"128.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">鈉水滯留血壓↑</text>\n  </g>\n  <path d=\"M 661 194 L 661 224\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"538\" y=\"228\" width=\"246\" height=\"350\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"661.0\" y=\"343.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#78350f\">保鈉、排鉀</text>\n    <text x=\"661.0\" y=\"383.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">與排氫↑：</text>\n    <text x=\"661.0\" y=\"424.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">鈉水滯留高血壓</text>\n    <text x=\"661.0\" y=\"464.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">低血鉀、鹼中毒</text>\n  </g>\n</svg>"};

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

    dialog.addEventListener('close', () => {
      if (!dialog.open) diagram.replaceChildren();
    });

    function openExploreZoom(vp, img) {
      const inlineSvg = vp?.querySelector('.figure-inline-svg');
      if (inlineSvg) {
        showZoom(inlineSvg.cloneNode(true), true);
        return;
      }
      if (!img || !img.naturalWidth) return;
      const layers = document.createElement('div');
      layers.className = 'assessment-image-layers';
      layers.append(img.cloneNode(true));
      const ov = vp.querySelector('.figure-overlay-svg');
      if (ov) layers.append(ov.cloneNode(true));
      showZoom(layers, true);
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

/* Keep the last explanation above the sticky action and sticky figure flush below #app-header. */
addEventListener('load', () => {
  const app = window.App;
  const view = document.getElementById('app-view');
  const header = document.getElementById('app-header');
  const syncHeaderHeight = () => {
    if (header) view.style.setProperty('--header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
  };
  if (header) {
    syncHeaderHeight();
    new ResizeObserver(syncHeaderHeight).observe(header);
  }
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
    syncHeaderHeight();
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
  "figures/adrenal-01.svg": {
    "source": "Codex 依教師 12/14 指定繪製",
    "license": "教案包教學用",
    "modified": "以 ImageGen 繪製雙腎與腎上腺前面觀，依教師指示修正左腎上腺位置並壓縮為 960×720 JPEG 加速載入。編號與引線由教材疊加。",
    "sha256": "a9680446190acff8d32f19141b0c38b73c8818a9b2defdc022371366722b8b1b",
    "jpgSha256": "a402b12a5787681bd3540fe7355279d345e260ca85dac733371b24ab4e262420"
  },
  "figures/adrenal-02.svg": {
    "source": "OpenStax College, 1818 The Adrenal Glands, https://commons.wikimedia.org/wiki/File:1818_The_Adrenal_Glands.jpg；顯微照片：Micrograph provided by the Regents of University of Michigan Medical School © 2012（見 OpenStax Anatomy and Physiology 17.6 節圖 17.17 圖說 https://openstax.org/books/anatomy-and-physiology/pages/17-6-the-adrenal-glands）",
    "license": "CC BY 3.0 https://creativecommons.org/licenses/by/3.0/",
    "modified": "已修改：依教師 2026-12-16 指示保留原圖左側切面繪圖、灰色箭頭、H&E 切片與分帶括號，裁去右側激素說明欄；英文標字改以中英對照重排（中文為主），編號與引線由外殼動態疊加。"
  },
  "figures/adrenal-02-quiz.svg": {
    "source": "OpenStax College, 1818 The Adrenal Glands, https://commons.wikimedia.org/wiki/File:1818_The_Adrenal_Glands.jpg；顯微照片：Micrograph provided by the Regents of University of Michigan Medical School © 2012（見 OpenStax Anatomy and Physiology 17.6 節圖 17.17 圖說 https://openstax.org/books/anatomy-and-physiology/pages/17-6-the-adrenal-glands）",
    "license": "CC BY 3.0 https://creativecommons.org/licenses/by/3.0/",
    "modified": "已修改：由 adrenal-02.svg 同一構圖移除所有中英文標字與被膜括號，僅留編號 1–6 由外殼動態疊加供作答。"
  },
  "figures/adrenal-03.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包圖稿說明製作純向量 SVG，編號與引線由外殼動態疊加。"
  },
  "figures/adrenal-03b-quiz.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "由 adrenal-03b.svg 移除文字，編號 1、2、3、6 由外殼動態疊加供作答。"
  },
  "figures/adrenal-03b.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教師 2026-12-15 審閱指示製作純向量髓質交感路徑與分泌比例流程圖。"
  },
  "figures/adrenal-04.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/adrenal-05.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/adrenal-06.svg": {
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
      p.textContent = '本畫面未顯示圖片。';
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
        const re = /https:\/\/[^\s；;]+/g;
        let lastIdx = 0;
        let m;
        while ((m = re.exec(line)) !== null) {
          if (m.index > lastIdx) p.append(line.slice(lastIdx, m.index));
          const link = document.createElement('a');
          link.href = m[0];
          link.style.cssText = "display:inline-flex;align-items:center;min-height:44px;";
          link.textContent = line.startsWith('授權') ? '授權條款' : '原圖頁';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          p.append(link);
          lastIdx = m.index + m[0].length;
        }
        if (lastIdx === 0) {
          p.textContent = line;
        } else if (lastIdx < line.length) {
          p.append(line.slice(lastIdx));
        }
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
