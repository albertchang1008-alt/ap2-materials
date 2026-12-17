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

/* Mount inline mechanism SVGs with box highlighting and click-to-zoom modal pan. */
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
  "figures/hypothalamus-pituitary-01.svg": [
    {
      "id": "pin-1",
      "num": 1,
      "tip": [
        450,
        185
      ],
      "center": [
        670,
        155
      ]
    },
    {
      "id": "pin-2",
      "num": 2,
      "tip": [
        427,
        298
      ],
      "center": [
        670,
        265
      ]
    },
    {
      "id": "pin-3",
      "num": 3,
      "tip": [
        362,
        402
      ],
      "center": [
        145,
        405
      ]
    },
    {
      "id": "pin-4",
      "num": 4,
      "tip": [
        452,
        405
      ],
      "center": [
        670,
        385
      ]
    },
    {
      "id": "pin-5",
      "num": 5,
      "tip": [
        340,
        268
      ],
      "center": [
        145,
        250
      ]
    },
    {
      "id": "pin-6",
      "num": 6,
      "tip": [
        485,
        478
      ],
      "center": [
        665,
        505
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

    const MECHANISM_SVGS = {"figures/hypothalamus-pituitary-02.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\"><defs><marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker><marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker><marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\"/></marker><style>.mech-box rect.card{stroke-width:3}svg[data-has-hl=\"1\"] .mech-box:not(.is-hl){opacity:.3}svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card{stroke:#0369a1;stroke-width:6}</style></defs><rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/><path d=\"M410 130V584\" stroke=\"#cbd5e1\" stroke-width=\"4\"/><g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"14\" y=\"14\" width=\"772\" height=\"100\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/><text x=\"400.0\" y=\"44.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">下視丘</text><text x=\"400.0\" y=\"84.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">前葉：送調節因子　　後葉：送激素</text></g><path d=\"M 200 118 L 200 142\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-blue)'/><g class=\"mech-box\" data-box=\"2\"><rect class=\"card\" x=\"14\" y=\"150\" width=\"372\" height=\"74\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"200.0\" y=\"187.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">初級微血管叢</text></g><path d=\"M 200 228 L 200 252\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-blue)'/><g class=\"mech-box\" data-box=\"3\"><rect class=\"card\" x=\"14\" y=\"260\" width=\"372\" height=\"74\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"200.0\" y=\"297.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">垂體門靜脈</text></g><path d=\"M 200 338 L 200 362\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-blue)'/><g class=\"mech-box\" data-box=\"4\"><rect class=\"card\" x=\"14\" y=\"370\" width=\"372\" height=\"110\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"200.0\" y=\"405.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">前葉</text><text x=\"200.0\" y=\"445.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">次級微血管叢</text></g><path d=\"M 200 484 L 200 508\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-blue)'/><g class=\"mech-box\" data-box=\"7\"><rect class=\"card\" x=\"14\" y=\"516\" width=\"372\" height=\"70\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/><text x=\"200.0\" y=\"551.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">前葉腺性細胞</text></g><path d=\"M 605 118 L 605 142\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-or)'/><g class=\"mech-box\" data-box=\"8\"><rect class=\"card\" x=\"434\" y=\"150\" width=\"352\" height=\"160\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/><text x=\"610.0\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">視上核、室旁核</text><text x=\"610.0\" y=\"230.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">合成抗利尿激素</text><text x=\"610.0\" y=\"270.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（ADH）、催產素</text></g><path d=\"M 605 314 L 605 346\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-or)'/><g class=\"mech-box\" data-box=\"5\"><rect class=\"card\" x=\"434\" y=\"354\" width=\"352\" height=\"84\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"610.0\" y=\"396.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">神經纖維（軸突）</text></g><path d=\"M 605 442 L 605 474\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-or)'/><g class=\"mech-box\" data-box=\"6\"><rect class=\"card\" x=\"434\" y=\"482\" width=\"352\" height=\"104\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"610.0\" y=\"514.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">後葉</text><text x=\"610.0\" y=\"554.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">只儲存與釋放</text></g></svg>", "figures/hypothalamus-pituitary-02b.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\"><defs><marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker><marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker><marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\"/></marker><style>.mech-box rect.card{stroke-width:3}svg[data-has-hl=\"1\"] .mech-box:not(.is-hl){opacity:.3}svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card{stroke:#0369a1;stroke-width:6}</style></defs><rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/><g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"14\" y=\"14\" width=\"500\" height=\"572\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/><text x=\"264\" y=\"54\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"34\" font-weight=\"700\" fill=\"#14532d\">前葉（腺性）</text><text x=\"264\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">生長激素（GH）</text><text x=\"264\" y=\"208\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">泌乳激素（PRL）</text><text x=\"264\" y=\"280\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">甲狀腺刺激素（TSH）</text><text x=\"264\" y=\"352\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">促腎上腺皮質素（ACTH）</text><text x=\"264\" y=\"392\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">→ 作用於腎上腺皮質</text><text x=\"264\" y=\"464\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">濾泡刺激素（FSH）</text><text x=\"264\" y=\"536\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">黃體生成素（LH）</text></g><g class=\"mech-box\" data-box=\"2\"><rect class=\"card\" x=\"530\" y=\"14\" width=\"256\" height=\"214\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/><text x=\"658.0\" y=\"81.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">中間部</text><text x=\"658.0\" y=\"121.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">黑色素細胞</text><text x=\"658.0\" y=\"161.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">刺激素</text></g><g class=\"mech-box\" data-box=\"3\"><rect class=\"card\" x=\"530\" y=\"244\" width=\"256\" height=\"342\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"658.0\" y=\"315.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">後葉</text><text x=\"658.0\" y=\"355.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（含神經成分）</text><text x=\"658.0\" y=\"395.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">抗利尿激素</text><text x=\"658.0\" y=\"435.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（ADH）</text><text x=\"658.0\" y=\"475.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">催產素</text><text x=\"658.0\" y=\"515.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">下視丘合成</text></g></svg>", "figures/hypothalamus-pituitary-03.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\"><defs><marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker><marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker><marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\"/></marker><style>.mech-box rect.card{stroke-width:3}svg[data-has-hl=\"1\"] .mech-box:not(.is-hl){opacity:.3}svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card{stroke:#0369a1;stroke-width:6}</style></defs><rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/><g class=\"mech-box\" data-box=\"2\"><rect class=\"card\" x=\"14\" y=\"14\" width=\"214\" height=\"344\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/><text x=\"121.0\" y=\"166.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">嗜染細胞</text><text x=\"121.0\" y=\"206.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（嗜色細胞）</text></g><path d=\"M 232 66 L 246 66\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-slate)'/><path d=\"M 232 246 L 246 246\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-slate)'/><g class=\"mech-box\" data-box=\"3\"><rect class=\"card\" x=\"252\" y=\"14\" width=\"168\" height=\"104\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"336.0\" y=\"46.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">嗜酸性</text><text x=\"336.0\" y=\"86.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">細胞</text></g><g class=\"mech-box\" data-box=\"4\"><rect class=\"card\" x=\"252\" y=\"134\" width=\"168\" height=\"224\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/><text x=\"336.0\" y=\"226.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">嗜鹼性</text><text x=\"336.0\" y=\"266.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">細胞</text></g><path d=\"M 422 66 L 438 66\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-slate)'/><path d=\"M 422 246 L 438 246\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-slate)'/><g class=\"mech-box\" data-box=\"6\"><rect class=\"card\" x=\"444\" y=\"14\" width=\"342\" height=\"104\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"615.0\" y=\"46.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">生長激素（GH）</text><text x=\"615.0\" y=\"86.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">泌乳激素（PRL）</text></g><g class=\"mech-box\" data-box=\"7\"><rect class=\"card\" x=\"444\" y=\"134\" width=\"342\" height=\"224\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/><text x=\"615.0\" y=\"166.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">甲狀腺刺激素（TSH）</text><text x=\"615.0\" y=\"206.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">濾泡刺激素（FSH）</text><text x=\"615.0\" y=\"246.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">黃體生成素（LH）</text><text x=\"615.0\" y=\"286.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">促腎上腺皮質素</text><text x=\"615.0\" y=\"326.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（ACTH）</text></g><g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"14\" y=\"390\" width=\"214\" height=\"104\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\"/><text x=\"121.0\" y=\"422.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">難染細胞</text><text x=\"121.0\" y=\"462.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（厭色細胞）</text></g><path d=\"M 232 442 L 436 442\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-slate)'/><g class=\"mech-box\" data-box=\"8\"><rect class=\"card\" x=\"444\" y=\"390\" width=\"342\" height=\"104\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\"/><text x=\"615.0\" y=\"422.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">促腎上腺皮質素</text><text x=\"615.0\" y=\"462.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（ACTH）</text></g><text x=\"400\" y=\"548\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">促腎上腺皮質素（ACTH）：兩類都列入</text></svg>", "figures/hypothalamus-pituitary-04.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\"><defs><marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker><marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker><marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\"/></marker><style>.mech-box rect.card{stroke-width:3}svg[data-has-hl=\"1\"] .mech-box:not(.is-hl){opacity:.3}svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card{stroke:#0369a1;stroke-width:6}</style></defs><rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/><g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"180\" y=\"14\" width=\"440\" height=\"104\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"400.0\" y=\"46.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">前葉促生長細胞</text><text x=\"400.0\" y=\"86.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">分泌生長激素（GH）</text></g><path d=\"M 270 122 L 160 222\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-pos)'/><text x=\"30\" y=\"168\" text-anchor=\"start\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">直接作用</text><path d=\"M 530 122 L 620 182\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray='14 10' marker-end='url(#arr-blue)'/><text x=\"784\" y=\"152\" text-anchor=\"end\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">部分作用</text><g class=\"mech-box\" data-box=\"5\"><rect class=\"card\" x=\"474\" y=\"190\" width=\"312\" height=\"84\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"630.0\" y=\"232.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">肝臟等器官</text></g><path d=\"M 630 278 L 630 314\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray='14 10' marker-end='url(#arr-blue)'/><g class=\"mech-box\" data-box=\"3\"><rect class=\"card\" x=\"474\" y=\"322\" width=\"312\" height=\"104\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/><text x=\"630.0\" y=\"354.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">生長介質素</text><text x=\"630.0\" y=\"394.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（IGF）</text></g><g class=\"mech-box\" data-box=\"2\"><rect class=\"card\" x=\"14\" y=\"230\" width=\"330\" height=\"120\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/><text x=\"179.0\" y=\"270.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">骨骼與骨骼肌</text><text x=\"179.0\" y=\"310.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">生長↑</text></g><path d=\"M 470 374 L 420 374 L 420 300 L 352 300\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray='14 10' marker-end='url(#arr-blue)'/><rect x=\"14\" y=\"470\" width=\"772\" height=\"104\" rx=\"16\" fill=\"#f1f5f9\"/><text x=\"400\" y=\"502\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">實線：生長激素（GH）直接作用</text><text x=\"400\" y=\"544\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">虛線：經生長介質素（IGF）接手</text></svg>", "figures/hypothalamus-pituitary-04b.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\"><defs><marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker><marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker><marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\"/></marker><style>.mech-box rect.card{stroke-width:3}svg[data-has-hl=\"1\"] .mech-box:not(.is-hl){opacity:.3}svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card{stroke:#0369a1;stroke-width:6}</style></defs><rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/><g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"200\" y=\"14\" width=\"400\" height=\"74\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"400.0\" y=\"51.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">生長激素（GH）</text></g><path d=\"M 260 92 L 134 140\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-pos)'/><path d=\"M 400 92 L 400 140\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-pos)'/><path d=\"M 540 92 L 662 140\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray='14 10' marker-end='url(#arr-neg)'/><g class=\"mech-box\" data-box=\"2\"><rect class=\"card\" x=\"14\" y=\"148\" width=\"242\" height=\"190\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/><text x=\"135.0\" y=\"203.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">蛋白質</text><text x=\"135.0\" y=\"243.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">合成↑</text><text x=\"135.0\" y=\"283.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（同化）</text></g><g class=\"mech-box\" data-box=\"3\"><rect class=\"card\" x=\"276\" y=\"148\" width=\"242\" height=\"190\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"397.0\" y=\"203.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">脂肪</text><text x=\"397.0\" y=\"243.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">分解↑</text><text x=\"397.0\" y=\"283.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（異化）</text></g><g class=\"mech-box\" data-box=\"4\"><rect class=\"card\" x=\"538\" y=\"148\" width=\"248\" height=\"190\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/><text x=\"662.0\" y=\"203.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">細胞膜上</text><text x=\"662.0\" y=\"243.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">胰島素</text><text x=\"662.0\" y=\"283.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">接受器↓</text></g><path d=\"M 662 342 L 662 376\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray='14 10' marker-end='url(#arr-neg)'/><g class=\"mech-box\" data-box=\"5\"><rect class=\"card\" x=\"538\" y=\"384\" width=\"248\" height=\"84\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/><text x=\"662.0\" y=\"426.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">細胞攝糖↓</text></g><path d=\"M 662 472 L 662 504\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray='14 10' marker-end='url(#arr-neg)'/><g class=\"mech-box\" data-box=\"6\"><rect class=\"card\" x=\"460\" y=\"512\" width=\"326\" height=\"74\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\"/><text x=\"623.0\" y=\"549.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">抗胰島素作用</text></g></svg>", "figures/hypothalamus-pituitary-04c.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\"><defs><marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker><marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker><marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\"/></marker><style>.mech-box rect.card{stroke-width:3}svg[data-has-hl=\"1\"] .mech-box:not(.is-hl){opacity:.3}svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card{stroke:#0369a1;stroke-width:6}</style></defs><rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/><text x=\"196\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">促進分泌</text><text x=\"606\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">抑制分泌</text><g class=\"mech-box\" data-box=\"2\"><rect class=\"card\" x=\"14\" y=\"62\" width=\"372\" height=\"110\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/><text x=\"200.0\" y=\"97.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">生長激素釋放因子</text><text x=\"200.0\" y=\"137.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（GHRF）</text></g><g class=\"mech-box\" data-box=\"3\"><rect class=\"card\" x=\"14\" y=\"186\" width=\"372\" height=\"160\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/><text x=\"200.0\" y=\"226.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">低血糖、運動</text><text x=\"200.0\" y=\"266.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">禁食、壓力</text><text x=\"200.0\" y=\"306.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">熟睡</text></g><g class=\"mech-box\" data-box=\"4\"><rect class=\"card\" x=\"414\" y=\"62\" width=\"372\" height=\"160\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"600.0\" y=\"102.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">生長激素釋放抑制</text><text x=\"600.0\" y=\"142.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">因子（GHIF）</text><text x=\"600.0\" y=\"182.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">＝體制素</text></g><g class=\"mech-box\" data-box=\"5\"><rect class=\"card\" x=\"414\" y=\"236\" width=\"372\" height=\"70\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"600.0\" y=\"271.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">皮質醇</text></g><g class=\"mech-box\" data-box=\"6\"><rect class=\"card\" x=\"414\" y=\"320\" width=\"372\" height=\"110\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"600.0\" y=\"355.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">生長介質素（IGF）</text><text x=\"600.0\" y=\"395.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">負回饋</text></g><path d=\"M 200 350 L 200 486\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-pos)'/><path d=\"M 600 434 L 600 474\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray='14 10' /><path d=\"M 566 480 L 634 480\" stroke=\"#dc2626\" stroke-width=\"9\" stroke-linecap=\"round\"/><g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"14\" y=\"494\" width=\"772\" height=\"92\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/><text x=\"400.0\" y=\"540.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">前葉分泌生長激素（GH）</text></g></svg>", "figures/hypothalamus-pituitary-05.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\"><defs><marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker><marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker><marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\"/></marker><style>.mech-box rect.card{stroke-width:3}svg[data-has-hl=\"1\"] .mech-box:not(.is-hl){opacity:.3}svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card{stroke:#0369a1;stroke-width:6}</style></defs><rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/><path d=\"M400 16V584\" stroke=\"#cbd5e1\" stroke-width=\"4\"/><text x=\"196\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">平時</text><text x=\"604\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">嬰兒吸吮時</text><g class=\"mech-box\" data-box=\"2\"><rect class=\"card\" x=\"14\" y=\"62\" width=\"372\" height=\"150\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/><text x=\"200.0\" y=\"97.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">泌乳激素抑制因子</text><text x=\"200.0\" y=\"137.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（PIF）＝多巴胺</text><text x=\"200.0\" y=\"177.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">下視丘放出</text></g><path d=\"M 200 216 L 200 258\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray='14 10' /><path d=\"M 160 264 L 240 264\" stroke=\"#dc2626\" stroke-width=\"9\" stroke-linecap=\"round\"/><g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"14\" y=\"276\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"200.0\" y=\"308.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">泌乳激素（PRL）</text><text x=\"200.0\" y=\"348.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">分泌被壓住</text></g><g class=\"mech-box\" data-box=\"3\"><rect class=\"card\" x=\"414\" y=\"62\" width=\"372\" height=\"150\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/><text x=\"600.0\" y=\"97.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">多巴胺的抑制</text><text x=\"600.0\" y=\"137.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">減少</text><text x=\"600.0\" y=\"177.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">煞車鬆開</text></g><path d=\"M 600 216 L 600 268\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-pos)'/><g class=\"mech-box\" data-box=\"4\"><rect class=\"card\" x=\"414\" y=\"276\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"600.0\" y=\"308.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">泌乳激素（PRL）↑</text><text x=\"600.0\" y=\"348.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">前葉分泌增加</text></g><path d=\"M 600 384 L 600 462\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-pos)'/><g class=\"mech-box\" data-box=\"6\"><rect class=\"card\" x=\"414\" y=\"470\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/><text x=\"600.0\" y=\"502.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">乳腺</text><text x=\"600.0\" y=\"542.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">製造乳汁↑</text></g></svg>", "figures/hypothalamus-pituitary-05b.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\"><defs><marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker><marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker><marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\"/></marker><style>.mech-box rect.card{stroke-width:3}svg[data-has-hl=\"1\"] .mech-box:not(.is-hl){opacity:.3}svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card{stroke:#0369a1;stroke-width:6}</style></defs><rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/><g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"14\" y=\"14\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"200.0\" y=\"46.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">泌乳激素（PRL）</text><text x=\"200.0\" y=\"86.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">前葉分泌</text></g><path d=\"M 200 122 L 200 172\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-pos)'/><g class=\"mech-box\" data-box=\"2\"><rect class=\"card\" x=\"14\" y=\"180\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/><text x=\"200.0\" y=\"212.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">製乳</text><text x=\"200.0\" y=\"252.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">做出乳汁</text></g><g class=\"mech-box\" data-box=\"3\"><rect class=\"card\" x=\"414\" y=\"14\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"600.0\" y=\"46.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">催產素</text><text x=\"600.0\" y=\"86.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">後葉放出</text></g><path d=\"M 600 122 L 600 172\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-pos)'/><g class=\"mech-box\" data-box=\"4\"><rect class=\"card\" x=\"414\" y=\"180\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/><text x=\"600.0\" y=\"212.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">射乳</text><text x=\"600.0\" y=\"252.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">把乳汁推出去</text></g><path d=\"M0 312H800\" stroke=\"#cbd5e1\" stroke-width=\"4\"/><text x=\"16\" y=\"346\" text-anchor=\"start\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">懷孕時</text><g class=\"mech-box\" data-box=\"5\"><rect class=\"card\" x=\"14\" y=\"372\" width=\"330\" height=\"98\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"179.0\" y=\"421.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">泌乳激素（PRL）↑</text></g><path d=\"M 348 421 L 470 421\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-slate)'/><g class=\"mech-box\" data-box=\"7\"><rect class=\"card\" x=\"478\" y=\"372\" width=\"308\" height=\"98\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\"/><text x=\"632.0\" y=\"401.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">泌乳</text><text x=\"632.0\" y=\"441.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">先被壓住</text></g><path d=\"M 409 384 L 409 458\" stroke=\"#dc2626\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M 409 492 L 409 466\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray='14 10' /><g class=\"mech-box\" data-box=\"6\"><rect class=\"card\" x=\"114\" y=\"496\" width=\"590\" height=\"90\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\"/><text x=\"409.0\" y=\"541.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">高濃度動情激素、黃體激素：抑制</text></g></svg>", "figures/hypothalamus-pituitary-05c.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\"><defs><marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker><marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker><marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\"/></marker><style>.mech-box rect.card{stroke-width:3}svg[data-has-hl=\"1\"] .mech-box:not(.is-hl){opacity:.3}svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card{stroke:#0369a1;stroke-width:6}</style></defs><rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/><g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"14\" y=\"14\" width=\"320\" height=\"74\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\"/><text x=\"174.0\" y=\"51.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">失血</text></g><path d=\"M 338 51 L 400 51\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-pos)'/><g class=\"mech-box\" data-box=\"2\"><rect class=\"card\" x=\"408\" y=\"14\" width=\"378\" height=\"74\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"597.0\" y=\"51.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">抗利尿激素（ADH）↑</text></g><path d=\"M 500 92 L 300 148\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-pos)'/><path d=\"M 600 92 L 600 148\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-pos)'/><g class=\"mech-box\" data-box=\"3\"><rect class=\"card\" x=\"14\" y=\"156\" width=\"372\" height=\"150\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"200.0\" y=\"211.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">小動脈</text><text x=\"200.0\" y=\"251.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">收縮</text></g><g class=\"mech-box\" data-box=\"4\"><rect class=\"card\" x=\"414\" y=\"156\" width=\"372\" height=\"150\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/><text x=\"600.0\" y=\"191.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">腎臟集尿管</text><text x=\"600.0\" y=\"231.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">對水通透性↑</text><text x=\"600.0\" y=\"271.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">→ 把水留住</text></g><path d=\"M0 338H800\" stroke=\"#cbd5e1\" stroke-width=\"4\"/><g class=\"mech-box\" data-box=\"5\"><rect class=\"card\" x=\"14\" y=\"366\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\"/><text x=\"200.0\" y=\"398.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">抗利尿激素</text><text x=\"200.0\" y=\"438.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（ADH）不足</text></g><path d=\"M 390 418 L 444 418\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray='14 10' marker-end='url(#arr-neg)'/><g class=\"mech-box\" data-box=\"6\"><rect class=\"card\" x=\"452\" y=\"366\" width=\"334\" height=\"104\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"619.0\" y=\"418.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">尿崩症</text></g><path d=\"M 600 474 L 600 494\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-neg)'/><g class=\"mech-box\" data-box=\"7\"><rect class=\"card\" x=\"114\" y=\"502\" width=\"672\" height=\"84\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\"/><text x=\"450.0\" y=\"544.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">多尿、口渴、喝水過多</text></g></svg>", "figures/hypothalamus-pituitary-06.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\"><defs><marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\"/></marker><marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\"/></marker><marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\"/></marker><style>.mech-box rect.card{stroke-width:3}svg[data-has-hl=\"1\"] .mech-box:not(.is-hl){opacity:.3}svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card{stroke:#0369a1;stroke-width:6}</style></defs><rect width=\"800\" height=\"600\" fill=\"#f8fafc\"/><g class=\"mech-box\" data-box=\"1\"><rect class=\"card\" x=\"114\" y=\"14\" width=\"572\" height=\"104\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\"/><text x=\"400.0\" y=\"46.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">正常：生長激素（GH）</text><text x=\"400.0\" y=\"86.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">促進骨骼與骨骼肌生長</text></g><text x=\"400\" y=\"152\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">分泌過多時</text><g class=\"mech-box\" data-box=\"2\"><rect class=\"card\" x=\"14\" y=\"178\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/><text x=\"200.0\" y=\"210.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">兒童</text><text x=\"200.0\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">骨骺板未閉合</text></g><path d=\"M 200 286 L 200 318\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-slate)'/><g class=\"mech-box\" data-box=\"4\"><rect class=\"card\" x=\"14\" y=\"326\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/><text x=\"200.0\" y=\"378.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">長骨繼續變長</text></g><path d=\"M 200 434 L 200 466\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-slate)'/><g class=\"mech-box\" data-box=\"5\"><rect class=\"card\" x=\"14\" y=\"474\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\"/><text x=\"200.0\" y=\"526.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">巨人症</text></g><g class=\"mech-box\" data-box=\"3\"><rect class=\"card\" x=\"414\" y=\"178\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"600.0\" y=\"210.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">成人</text><text x=\"600.0\" y=\"250.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">骨骺板已閉合</text></g><path d=\"M 600 286 L 600 318\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-slate)'/><g class=\"mech-box\" data-box=\"6\"><rect class=\"card\" x=\"414\" y=\"326\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"600.0\" y=\"358.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">手、腳、臉頰、顎</text><text x=\"600.0\" y=\"398.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">骨頭變厚</text></g><path d=\"M 600 434 L 600 466\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\"  marker-end='url(#arr-slate)'/><g class=\"mech-box\" data-box=\"7\"><rect class=\"card\" x=\"414\" y=\"474\" width=\"372\" height=\"104\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\"/><text x=\"600.0\" y=\"526.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">肢端肥大症</text></g></svg>"};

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
    const next = phase === 'TEACH' ? `teach-${levelIdx}` :
      phase === 'QUIZ' ? `quiz-${levelIdx}-${questionIdx}` :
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
  "figures/hypothalamus-pituitary-01.svg": {
    "source": "參照重繪：Henry Gray, Anatomy of the Human Body (1918), Fig. 1180 https://commons.wikimedia.org/wiki/File:Gray1180.png；Fig. 715 https://commons.wikimedia.org/wiki/File:Gray715.png；OpenStax / Connexions, Anatomy and Physiology (1e), 1806 The Hypothalamus-Pituitary Complex https://commons.wikimedia.org/wiki/File:1806_The_Hypothalamus-Pituitary_Complex.jpg",
    "license": "Public Domain（Gray 1918 原版畫）；CC BY 3.0（OpenStax 1e 參考圖） https://creativecommons.org/licenses/by/3.0/",
    "modified": "參照上述圖源重繪無字彩色正中矢狀切面特寫插畫（Antigravity Hydrogen / Nano Banana 影像生成並局部重繪右側腦幹前緣，1152×864 JPEG 品質 90 嵌入 SVG）；編號與引線由外殼動態疊加。"
  },
  "figures/hypothalamus-pituitary-02.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hypothalamus-pituitary-02b.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hypothalamus-pituitary-03.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hypothalamus-pituitary-04.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hypothalamus-pituitary-04b.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hypothalamus-pituitary-04c.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hypothalamus-pituitary-05.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hypothalamus-pituitary-05b.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hypothalamus-pituitary-05c.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hypothalamus-pituitary-06.svg": {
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
