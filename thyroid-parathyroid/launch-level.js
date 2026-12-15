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
    "figures/thyroid-parathyroid-01.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          335,
          333
        ],
        "center": [
          80,
          333
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          458,
          377
        ],
        "center": [
          726,
          302
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          470,
          217
        ],
        "center": [
          727,
          176
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          458,
          532
        ],
        "center": [
          727,
          532
        ]
      }
    ],
    "figures/thyroid-parathyroid-02.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          590,
          283
        ],
        "center": [
          725,
          222
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          650,
          135
        ],
        "center": [
          725,
          75
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          507,
          504
        ],
        "center": [
          725,
          510
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          650,
          316
        ],
        "center": [
          725,
          366
        ]
      }
    ],
    "figures/thyroid-parathyroid-03.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          235,
          300
        ],
        "center": [
          135,
          95
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          132,
          235
        ],
        "center": [
          72,
          325
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          345,
          435
        ],
        "center": [
          265,
          526
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          560,
          215
        ],
        "center": [
          555,
          105
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          645,
          360
        ],
        "center": [
          710,
          495
        ]
      }
    ],
    "figures/thyroid-parathyroid-04-quiz.svg": [
      {
        "id": "pin-1",
        "num": 1,
        "tip": [
          134,
          132
        ],
        "center": [
          134,
          62
        ]
      },
      {
        "id": "pin-2",
        "num": 2,
        "tip": [
          381,
          132
        ],
        "center": [
          381,
          62
        ]
      },
      {
        "id": "pin-3",
        "num": 3,
        "tip": [
          647,
          132
        ],
        "center": [
          647,
          62
        ]
      },
      {
        "id": "pin-4",
        "num": 4,
        "tip": [
          589,
          326
        ],
        "center": [
          589,
          256
        ]
      },
      {
        "id": "pin-5",
        "num": 5,
        "tip": [
          601,
          526
        ],
        "center": [
          601,
          456
        ]
      },
      {
        "id": "pin-6",
        "num": 6,
        "tip": [
          200,
          526
        ],
        "center": [
          200,
          456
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

    const MECHANISM_SVGS = {"figures/thyroid-parathyroid-04.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.48; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 5.5; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"18\" y=\"22\" width=\"232\" height=\"154\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"134.0\" y=\"57.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">捕捉碘</text>\n    <text x=\"134.0\" y=\"99.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">碘離子主動</text>\n    <text x=\"134.0\" y=\"142.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">運輸進細胞</text>\n  </g>\n  <path d=\"M 252 99 L 278 99\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"282\" y=\"22\" width=\"198\" height=\"154\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"381.0\" y=\"78.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">氧化</text>\n    <text x=\"381.0\" y=\"121.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">形成碘原子</text>\n  </g>\n  <path d=\"M 482 99 L 508 99\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"512\" y=\"22\" width=\"270\" height=\"154\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"647.0\" y=\"57.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">碘化</text>\n    <text x=\"647.0\" y=\"99.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">單碘MIT</text>\n    <text x=\"647.0\" y=\"142.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">雙碘DIT</text>\n  </g>\n  <path d=\"M 647 178 L 647 208\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"396\" y=\"214\" width=\"386\" height=\"154\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"589.0\" y=\"249.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">偶聯形成激素</text>\n    <text x=\"589.0\" y=\"291.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">DIT＋DIT→T4</text>\n    <text x=\"589.0\" y=\"334.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">MIT＋DIT→T3</text>\n  </g>\n  <path d=\"M 589 370 L 589 402\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"420\" y=\"408\" width=\"362\" height=\"168\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/>\n    <text x=\"601.0\" y=\"471.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#4c1d95\">存在膠體</text>\n    <text x=\"601.0\" y=\"514.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">合成物先儲存</text>\n  </g>\n  <path d=\"M 416 492 L 386 492\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"18\" y=\"408\" width=\"364\" height=\"168\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"200.0\" y=\"471.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#14532d\">胞飲與水解</text>\n    <text x=\"200.0\" y=\"514.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">釋放T3、T4</text>\n  </g>\n  <g class=\"mech-box\">\n    <rect class=\"card\" x=\"18\" y=\"226\" width=\"344\" height=\"130\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"190.0\" y=\"249.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#14532d\">甲狀腺刺激素TSH</text>\n    <text x=\"190.0\" y=\"291.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">促捕碘、碘化</text>\n    <text x=\"190.0\" y=\"334.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">促膠體水解</text>\n  </g>\n  <path d=\"M 134 224 L 134 182\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <path d=\"M 190 358 L 190 404\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n</svg>", "figures/thyroid-parathyroid-05.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.48; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 5.5; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"134\" y=\"22\" width=\"316\" height=\"146\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"292.0\" y=\"53.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">下視丘</text>\n    <text x=\"292.0\" y=\"95.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">甲狀腺素釋放素</text>\n    <text x=\"292.0\" y=\"138.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">（TRH）</text>\n  </g>\n  <path d=\"M 292 170 L 292 206\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"134\" y=\"212\" width=\"316\" height=\"156\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"292.0\" y=\"248.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">腦下垂體前葉</text>\n    <text x=\"292.0\" y=\"290.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">甲狀腺刺激素</text>\n    <text x=\"292.0\" y=\"333.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">（TSH）</text>\n  </g>\n  <path d=\"M 292 370 L 292 408\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"134\" y=\"414\" width=\"316\" height=\"162\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"292.0\" y=\"474.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#14532d\">甲狀腺</text>\n    <text x=\"292.0\" y=\"517.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">分泌T4與T3</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"14\" y=\"154\" width=\"100\" height=\"270\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"64.0\" y=\"205.4\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">負</text>\n    <text x=\"64.0\" y=\"247.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">回</text>\n    <text x=\"64.0\" y=\"289.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">饋</text>\n    <text x=\"64.0\" y=\"332.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">抑</text>\n    <text x=\"64.0\" y=\"374.3\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">制</text>\n  </g>\n  <path d=\"M 132 495 L 64 495 L 64 430\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"10 6\" marker-end=\"url(#arr-neg)\"/>\n  <path d=\"M 64 150 L 64 95 L 128 95\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"10 6\" marker-end=\"url(#arr-neg)\"/>\n  <path d=\"M 64 290 L 128 290\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"10 6\" marker-end=\"url(#arr-neg)\"/>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"476\" y=\"38\" width=\"306\" height=\"232\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/>\n    <text x=\"629.0\" y=\"91.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#4c1d95\">血中結合型</text>\n    <text x=\"629.0\" y=\"133.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">與甲狀腺素結合</text>\n    <text x=\"629.0\" y=\"176.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">球蛋白TBG結合</text>\n    <text x=\"629.0\" y=\"218.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">多數為結合態</text>\n  </g>\n  <path d=\"M 452 465 L 474 465\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\"/>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"476\" y=\"306\" width=\"306\" height=\"270\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"629.0\" y=\"378.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">游離態有活性</text>\n    <text x=\"629.0\" y=\"420.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">T4分泌多</text>\n    <text x=\"629.0\" y=\"463.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">T3活性強</text>\n    <text x=\"629.0\" y=\"505.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">組織T4去碘→T3</text>\n  </g>\n</svg>", "figures/thyroid-parathyroid-06.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.48; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 5.5; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"18\" y=\"20\" width=\"370\" height=\"150\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/>\n    <text x=\"203.0\" y=\"53.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#14532d\">低血鈣→副甲狀腺</text>\n    <text x=\"203.0\" y=\"95.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">副甲狀腺素（PTH）↑</text>\n    <text x=\"203.0\" y=\"138.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">使血鈣回升</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"412\" y=\"20\" width=\"370\" height=\"150\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"597.0\" y=\"53.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">高血鈣→C細胞</text>\n    <text x=\"597.0\" y=\"95.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">降鈣素↑、PTH↓</text>\n    <text x=\"597.0\" y=\"138.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">濾泡旁細胞</text>\n  </g>\n  <path d=\"M 203 172 L 203 206\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <path d=\"M 597 172 L 597 190 L 348 190 L 348 206\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"10 6\" marker-end=\"url(#arr-neg)\"/>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"18\" y=\"212\" width=\"370\" height=\"168\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"203.0\" y=\"254.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">骨</text>\n    <text x=\"203.0\" y=\"296.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">PTH促蝕骨釋鈣磷</text>\n    <text x=\"203.0\" y=\"339.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">降鈣素促成骨</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"412\" y=\"212\" width=\"370\" height=\"168\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/>\n    <text x=\"597.0\" y=\"275.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#4c1d95\">活化維生素D</text>\n    <text x=\"597.0\" y=\"318.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">促腸道吸收鈣與磷</text>\n  </g>\n  <path d=\"M 372 172 L 444 208\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <path d=\"M 597 382 L 597 412\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"18\" y=\"418\" width=\"370\" height=\"158\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"203.0\" y=\"455.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">腎小管</text>\n    <text x=\"203.0\" y=\"497.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">PTH回收鈣、排磷</text>\n    <text x=\"203.0\" y=\"540.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">降鈣素抑鈣磷吸收</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"412\" y=\"418\" width=\"370\" height=\"158\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"597.0\" y=\"476.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">腸道</text>\n    <text x=\"597.0\" y=\"519.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">吸收鈣、磷↑</text>\n  </g>\n  <path d=\"M 48 172 L 48 412\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n</svg>", "figures/thyroid-parathyroid-07.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/>\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/>\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/>\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/>\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.48; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 5.5; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"16\" y=\"22\" width=\"246\" height=\"260\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/>\n    <text x=\"139.0\" y=\"89.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#991b1b\">甲狀腺激素不足</text>\n    <text x=\"139.0\" y=\"131.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">兒童：呆小症</text>\n    <text x=\"139.0\" y=\"174.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">成人黏液性水腫</text>\n    <text x=\"139.0\" y=\"216.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">代謝↓心跳慢</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"16\" y=\"304\" width=\"246\" height=\"274\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"139.0\" y=\"378.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">缺碘甲狀腺腫</text>\n    <text x=\"139.0\" y=\"420.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">激素↓負回饋</text>\n    <text x=\"139.0\" y=\"463.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">TSH↑組織增生</text>\n    <text x=\"139.0\" y=\"505.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">甲狀腺腫大</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"277\" y=\"22\" width=\"246\" height=\"260\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/>\n    <text x=\"400.0\" y=\"110.6\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#4c1d95\">格雷氏病</text>\n    <text x=\"400.0\" y=\"152.8\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">自體抗體刺激</text>\n    <text x=\"400.0\" y=\"195.1\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">TSH接受器</text>\n  </g>\n  <path d=\"M 400 284 L 400 300\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\"/>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"277\" y=\"304\" width=\"246\" height=\"274\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/>\n    <text x=\"400.0\" y=\"378.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#4c1d95\">激素↑、TSH↓</text>\n    <text x=\"400.0\" y=\"420.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">壓不住抗體</text>\n    <text x=\"400.0\" y=\"463.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">怕熱手顫突眼</text>\n    <text x=\"400.0\" y=\"505.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">體重下降</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"538\" y=\"22\" width=\"246\" height=\"276\" rx=\"16\" fill=\"#fffbeb\" stroke=\"#d97706\"/>\n    <text x=\"661.0\" y=\"97.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#78350f\">PTH過多</text>\n    <text x=\"661.0\" y=\"139.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">高血鈣低血磷</text>\n    <text x=\"661.0\" y=\"182.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">維生素D不足</text>\n    <text x=\"661.0\" y=\"224.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">→續發性亢進</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"538\" y=\"318\" width=\"246\" height=\"260\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/>\n    <text x=\"661.0\" y=\"385.5\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"700\" fill=\"#0c4a6e\">PTH不足</text>\n    <text x=\"661.0\" y=\"427.7\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">低血鈣高血磷</text>\n    <text x=\"661.0\" y=\"470.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">低尿磷、強直</text>\n    <text x=\"661.0\" y=\"512.2\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,sans-serif\" font-size=\"33\" font-weight=\"600\" fill=\"#0f172a\">手術誤傷所致</text>\n  </g>\n</svg>"};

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
  "figures/thyroid-parathyroid-01.svg": {
    "source": "OpenStax College, 1811 The Thyroid Gland（panel a 前面觀）, https://commons.wikimedia.org/wiki/File:1811_The_Thyroid_Gland.jpg",
    "license": "CC BY 3.0 https://creativecommons.org/licenses/by/3.0/",
    "modified": "已修改：取單一分格、移除英文標示（保留原引線）、加中文編號層與互動"
  },
  "figures/thyroid-parathyroid-02.svg": {
    "source": "OpenStax College, 1811 The Thyroid Gland（panel b 後面觀）, https://commons.wikimedia.org/wiki/File:1811_The_Thyroid_Gland.jpg",
    "license": "CC BY 3.0 https://creativecommons.org/licenses/by/3.0/",
    "modified": "已修改：取單一分格、移除英文標示（保留原引線）、加中文編號層與互動"
  },
  "figures/thyroid-parathyroid-03.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包圖稿說明製作純向量 SVG，編號與引線由外殼動態疊加。"
  },
  "figures/thyroid-parathyroid-04.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/thyroid-parathyroid-04-quiz.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "作答版純向量方框流程 SVG：移除文字名稱，保留方框與外殼動態疊加編號。"
  },
  "figures/thyroid-parathyroid-05.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/thyroid-parathyroid-06.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/thyroid-parathyroid-07.svg": {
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
        const linkStart = line.indexOf('https://');
        if (linkStart === -1) {
          p.textContent = line;
        } else {
          const link = document.createElement('a');
          link.href = line.slice(linkStart);
          link.style.cssText = "display:inline-flex;align-items:center;min-height:44px;";
          link.textContent = line.startsWith('授權') ? '授權條款' : '原圖頁';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          p.append(line.slice(0, linkStart), link);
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
