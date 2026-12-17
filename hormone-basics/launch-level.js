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

  const FIGURE_OVERLAYS = {};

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

    const MECHANISM_SVGS = {"figures/hormone-basics-01.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\" />\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\" />\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\" />\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\" />\n    </marker>\n    <marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\" />\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\" />\n  <text x=\"16\" y=\"30\" text-anchor=\"start\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">內分泌：沒有導管，靠血液運送</text>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"14\" y=\"62\" width=\"210\" height=\"130\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\" />\n    <text x=\"119.0\" y=\"107.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">內分泌腺</text>\n    <text x=\"119.0\" y=\"147.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">放出激素</text>\n  </g>\n  <path d=\"M 228 127 L 282 127\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\" />\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"290\" y=\"62\" width=\"190\" height=\"130\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\" />\n    <text x=\"385.0\" y=\"107.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">血液</text>\n    <text x=\"385.0\" y=\"147.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">帶往全身</text>\n  </g>\n  <path d=\"M 484 100 L 542 100\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\" />\n  <path d=\"M 484 160 L 500 160 L 500 262 L 542 262\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray=\"14 10\" marker-end=\"url(#arr-slate)\" />\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"550\" y=\"54\" width=\"236\" height=\"146\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\" />\n    <text x=\"668.0\" y=\"87.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">標的細胞</text>\n    <text x=\"668.0\" y=\"127.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">有專一接受器</text>\n    <text x=\"668.0\" y=\"167.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">→ 起反應</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"550\" y=\"214\" width=\"236\" height=\"104\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\" />\n    <text x=\"668.0\" y=\"246.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">沒有接受器</text>\n    <text x=\"668.0\" y=\"286.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">→ 收不到訊息</text>\n  </g>\n  <path d=\"M0 346H800\" stroke=\"#cbd5e1\" stroke-width=\"4\" />\n  <text x=\"16\" y=\"384\" text-anchor=\"start\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">外分泌：有導管，直接送到出口</text>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"14\" y=\"424\" width=\"210\" height=\"130\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\" />\n    <text x=\"119.0\" y=\"469.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">外分泌腺</text>\n    <text x=\"119.0\" y=\"509.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">例：汗腺</text>\n  </g>\n  <path d=\"M 228 489 L 282 489\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\" />\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"290\" y=\"424\" width=\"190\" height=\"130\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\" />\n    <text x=\"385.0\" y=\"489.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">導管</text>\n  </g>\n  <path d=\"M 484 489 L 542 489\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\" />\n  <g class=\"mech-box\" data-box=\"7\">\n    <rect class=\"card\" x=\"550\" y=\"424\" width=\"236\" height=\"130\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\" />\n    <text x=\"668.0\" y=\"469.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">皮膚表面</text>\n    <text x=\"668.0\" y=\"509.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">汗</text>\n  </g>\n</svg>", "figures/hormone-basics-02.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\" />\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\" />\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\" />\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\" />\n    </marker>\n    <marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\" />\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\" />\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"262\" y=\"14\" width=\"524\" height=\"70\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\" />\n    <text x=\"390\" y=\"49\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"34\" font-weight=\"700\" fill=\"#0c4a6e\">水溶性</text>\n    <text x=\"656\" y=\"49\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"34\" font-weight=\"700\" fill=\"#92400e\">脂溶性</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"14\" y=\"98\" width=\"236\" height=\"150\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\" />\n    <text x=\"132.0\" y=\"173.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">胺類</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"14\" y=\"262\" width=\"236\" height=\"150\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\" />\n    <text x=\"132.0\" y=\"317.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">胜肽與</text>\n    <text x=\"132.0\" y=\"357.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">蛋白質類</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"14\" y=\"426\" width=\"236\" height=\"160\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\" />\n    <text x=\"132.0\" y=\"486.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">類固醇類</text>\n    <text x=\"132.0\" y=\"526.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">膽固醇衍生</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"262\" y=\"98\" width=\"256\" height=\"150\" rx=\"16\" fill=\"#dbeafe\" stroke=\"#0284c7\" />\n    <text x=\"390\" y=\"173\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">兒茶酚胺</text>\n    <rect class=\"card\" x=\"530\" y=\"98\" width=\"256\" height=\"150\" rx=\"16\" fill=\"#fef3c7\" stroke=\"#d97706\" />\n    <text x=\"658\" y=\"173\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">甲狀腺素</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"262\" y=\"262\" width=\"256\" height=\"150\" rx=\"16\" fill=\"#dbeafe\" stroke=\"#0284c7\" />\n    <text x=\"390\" y=\"297\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">生長激素</text>\n    <text x=\"390\" y=\"337\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">（GH）</text>\n    <text x=\"390\" y=\"377\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">胰島素</text>\n    <text x=\"658\" y=\"337\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"34\" font-weight=\"700\" fill=\"#94a3b8\">－</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"7\">\n    <text x=\"390\" y=\"506\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"34\" font-weight=\"700\" fill=\"#94a3b8\">－</text>\n    <rect class=\"card\" x=\"530\" y=\"426\" width=\"256\" height=\"160\" rx=\"16\" fill=\"#fef3c7\" stroke=\"#d97706\" />\n    <text x=\"658\" y=\"486\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">醛固酮</text>\n    <text x=\"658\" y=\"526\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">性激素</text>\n  </g>\n</svg>", "figures/hormone-basics-03.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\" />\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\" />\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\" />\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\" />\n    </marker>\n    <marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\" />\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\" />\n  <text x=\"784\" y=\"60\" text-anchor=\"end\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#475569\">細胞外</text>\n  <rect x=\"0\" y=\"142\" width=\"800\" height=\"96\" fill=\"#e2e8f0\" />\n  <path d=\"M0 142H800M0 238H800\" stroke=\"#94a3b8\" stroke-width=\"4\" />\n  <text x=\"784\" y=\"268\" text-anchor=\"end\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#475569\">細胞內</text>\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"14\" y=\"10\" width=\"330\" height=\"96\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\" />\n    <text x=\"179.0\" y=\"38.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">水溶性激素</text>\n    <text x=\"179.0\" y=\"78.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">第一傳訊者</text>\n  </g>\n  <path d=\"M 150 110 L 150 138\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\" />\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"14\" y=\"146\" width=\"272\" height=\"88\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\" />\n    <text x=\"150.0\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">膜接受器</text>\n  </g>\n  <path d=\"M 290 190 L 402 190\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\" />\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"410\" y=\"146\" width=\"272\" height=\"88\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\" />\n    <text x=\"546.0\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">環腺苷酶</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"14\" y=\"306\" width=\"318\" height=\"104\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\" />\n    <text x=\"173.0\" y=\"338.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">腺嘌呤核苷</text>\n    <text x=\"173.0\" y=\"378.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">三磷酸（ATP）</text>\n  </g>\n  <path d=\"M 336 358 L 426 358\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\" />\n  <path d=\"M 546 238 L 546 262 L 381 262 L 381 344\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\" />\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"434\" y=\"306\" width=\"352\" height=\"104\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\" />\n    <text x=\"610.0\" y=\"338.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">環腺苷酸（cAMP）</text>\n    <text x=\"610.0\" y=\"378.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">第二傳訊者</text>\n  </g>\n  <path d=\"M 610 414 L 610 464\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\" />\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"434\" y=\"474\" width=\"352\" height=\"112\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\" />\n    <text x=\"610.0\" y=\"510.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">蛋白質激酶 A</text>\n    <text x=\"610.0\" y=\"550.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（PKA）</text>\n  </g>\n  <path d=\"M 430 530 L 342 530\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\" />\n  <g class=\"mech-box\" data-box=\"7\">\n    <rect class=\"card\" x=\"14\" y=\"474\" width=\"318\" height=\"112\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\" />\n    <text x=\"173.0\" y=\"510.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">改變：酶、分泌、</text>\n    <text x=\"173.0\" y=\"550.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">肌肉活動</text>\n  </g>\n</svg>", "figures/hormone-basics-04.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\" />\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\" />\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\" />\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\" />\n    </marker>\n    <marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\" />\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\" />\n  <text x=\"784\" y=\"60\" text-anchor=\"end\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#475569\">細胞外</text>\n  <rect x=\"0\" y=\"142\" width=\"800\" height=\"96\" fill=\"#e2e8f0\" />\n  <path d=\"M0 142H800M0 238H800\" stroke=\"#94a3b8\" stroke-width=\"4\" />\n  <text x=\"784\" y=\"272\" text-anchor=\"end\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#475569\">細胞內</text>\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"14\" y=\"10\" width=\"330\" height=\"96\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\" />\n    <text x=\"179.0\" y=\"38.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">水溶性激素</text>\n    <text x=\"179.0\" y=\"78.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">第一傳訊者</text>\n  </g>\n  <path d=\"M 150 110 L 150 138\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\" />\n  <g class=\"mech-box\" data-box=\"8\">\n    <rect class=\"card\" x=\"14\" y=\"146\" width=\"250\" height=\"88\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\" />\n    <text x=\"139.0\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">膜接受器</text>\n  </g>\n  <path d=\"M 268 190 L 342 190\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\" />\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"350\" y=\"146\" width=\"320\" height=\"88\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\" />\n    <text x=\"510.0\" y=\"190.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">磷脂酶 C（PLC）</text>\n  </g>\n  <path d=\"M 440 238 L 440 270 L 200 270 L 200 302\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\" />\n  <path d=\"M 580 238 L 580 302\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\" />\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"14\" y=\"310\" width=\"376\" height=\"104\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\" />\n    <text x=\"202.0\" y=\"342.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">纖維醇三磷酸</text>\n    <text x=\"202.0\" y=\"382.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（IP3）</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"410\" y=\"310\" width=\"376\" height=\"104\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\" />\n    <text x=\"598.0\" y=\"342.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">二乙醯甘油</text>\n    <text x=\"598.0\" y=\"382.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（DAG）</text>\n  </g>\n  <path d=\"M 200 418 L 200 466\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\" />\n  <path d=\"M 598 418 L 598 466\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\" />\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"14\" y=\"474\" width=\"376\" height=\"112\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\" />\n    <text x=\"202.0\" y=\"510.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">促鈣動員</text>\n    <text x=\"202.0\" y=\"550.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">細胞內可用鈣↑</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"410\" y=\"474\" width=\"376\" height=\"112\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\" />\n    <text x=\"598.0\" y=\"510.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">活化蛋白質激酶 C</text>\n    <text x=\"598.0\" y=\"550.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（PKC）</text>\n  </g>\n</svg>", "figures/hormone-basics-05.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\" />\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\" />\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\" />\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\" />\n    </marker>\n    <marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\" />\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\" />\n  <rect x=\"0\" y=\"130\" width=\"800\" height=\"82\" fill=\"#e2e8f0\" />\n  <path d=\"M0 130H800M0 212H800\" stroke=\"#94a3b8\" stroke-width=\"4\" />\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"14\" y=\"10\" width=\"440\" height=\"96\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\" />\n    <text x=\"234.0\" y=\"38.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">脂溶性激素</text>\n    <text x=\"234.0\" y=\"78.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">類固醇、甲狀腺激素</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"480\" y=\"10\" width=\"306\" height=\"96\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\" />\n    <text x=\"633.0\" y=\"38.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">兒茶酚胺</text>\n    <text x=\"633.0\" y=\"78.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">水溶性</text>\n  </g>\n  <path d=\"M 120 110 L 120 236\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\" />\n  <text x=\"262\" y=\"171\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">可穿過細胞膜</text>\n  <path d=\"M 633 110 L 633 128\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-blue)\" />\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"480\" y=\"134\" width=\"306\" height=\"74\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\" />\n    <text x=\"633.0\" y=\"171.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">膜表面接受器</text>\n  </g>\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"14\" y=\"244\" width=\"330\" height=\"86\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\" />\n    <text x=\"179.0\" y=\"287.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">細胞內接受器</text>\n  </g>\n  <path d=\"M 348 287 L 412 287\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\" />\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"420\" y=\"232\" width=\"366\" height=\"204\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\" />\n    <text x=\"603.0\" y=\"274.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">去氧核糖核酸</text>\n    <text x=\"603.0\" y=\"314.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（DNA）轉錄</text>\n    <text x=\"603.0\" y=\"354.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">→ 傳訊核糖核酸</text>\n    <text x=\"603.0\" y=\"394.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">（mRNA）</text>\n  </g>\n  <path d=\"M 600 440 L 600 482\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\" />\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"420\" y=\"490\" width=\"366\" height=\"96\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\" />\n    <text x=\"603.0\" y=\"538.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">新蛋白質</text>\n  </g>\n  <path d=\"M 416 538 L 352 538\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-pos)\" />\n  <g class=\"mech-box\" data-box=\"7\">\n    <rect class=\"card\" x=\"14\" y=\"490\" width=\"330\" height=\"96\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\" />\n    <text x=\"179.0\" y=\"538.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">改變細胞功能</text>\n  </g>\n</svg>", "figures/hormone-basics-06.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\" />\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\" />\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\" />\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\" />\n    </marker>\n    <marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\" />\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\" />\n  <text x=\"200\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">負回饋：減弱原刺激</text>\n  <text x=\"600\" y=\"34\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">正回饋：加強原刺激</text>\n  <path d=\"M400 16V584\" stroke=\"#cbd5e1\" stroke-width=\"4\" />\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"84\" y=\"72\" width=\"300\" height=\"112\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\" />\n    <text x=\"234.0\" y=\"108.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">血糖太高</text>\n    <text x=\"234.0\" y=\"148.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">原刺激</text>\n  </g>\n  <path d=\"M 234 188 L 234 250\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\" />\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"84\" y=\"258\" width=\"300\" height=\"104\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\" />\n    <text x=\"234.0\" y=\"290.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">胰島素↑</text>\n    <text x=\"234.0\" y=\"330.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">反應</text>\n  </g>\n  <path d=\"M 234 366 L 234 428\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\" />\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"84\" y=\"436\" width=\"300\" height=\"112\" rx=\"16\" fill=\"#fef2f2\" stroke=\"#dc2626\" />\n    <text x=\"234.0\" y=\"472.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#991b1b\">血糖下降</text>\n    <text x=\"234.0\" y=\"512.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">負回饋（－）</text>\n  </g>\n  <path d=\"M 80 492 L 40 492 L 40 128 L 66 128\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray=\"14 10\" />\n  <path d=\"M 70 104 L 70 152\" stroke=\"#dc2626\" stroke-width=\"9\" stroke-linecap=\"round\" />\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"416\" y=\"72\" width=\"300\" height=\"112\" rx=\"16\" fill=\"#ffffff\" stroke=\"#475569\" />\n    <text x=\"566.0\" y=\"108.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0f172a\">子宮壁受牽扯</text>\n    <text x=\"566.0\" y=\"148.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">原刺激</text>\n  </g>\n  <path d=\"M 566 188 L 566 250\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\" />\n  <g class=\"mech-box\" data-box=\"6\">\n    <rect class=\"card\" x=\"416\" y=\"258\" width=\"300\" height=\"104\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\" />\n    <text x=\"566.0\" y=\"290.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">催產素↑</text>\n    <text x=\"566.0\" y=\"330.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">反應</text>\n  </g>\n  <path d=\"M 566 366 L 566 428\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\" />\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"416\" y=\"436\" width=\"300\" height=\"112\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\" />\n    <text x=\"566.0\" y=\"472.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">子宮收縮更強</text>\n    <text x=\"566.0\" y=\"512.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"600\" fill=\"#0f172a\">正回饋（＋）</text>\n  </g>\n  <path d=\"M 720 492 L 762 492 L 762 128 L 726 128\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray=\"14 10\" marker-end=\"url(#arr-pos)\" />\n</svg>", "figures/hormone-basics-06b.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 600\" width=\"100%\" height=\"100%\">\n  <defs>\n    <marker id=\"arr-pos\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#16a34a\" />\n    </marker>\n    <marker id=\"arr-neg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#dc2626\" />\n    </marker>\n    <marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#0284c7\" />\n    </marker>\n    <marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#475569\" />\n    </marker>\n    <marker id=\"arr-or\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#ea580c\" />\n    </marker>\n    <style>\n      .mech-box { transition: opacity 0.18s ease; }\n      .mech-box rect.card { stroke-width: 3; }\n      svg[data-has-hl=\"1\"] .mech-box:not(.is-hl) { opacity: 0.30; }\n      svg[data-has-hl=\"1\"] .mech-box.is-hl rect.card { stroke: #0369a1; stroke-width: 6; }\n    </style>\n  </defs>\n  <rect width=\"800\" height=\"600\" fill=\"#f8fafc\" />\n  <g class=\"mech-box\" data-box=\"1\">\n    <rect class=\"card\" x=\"200\" y=\"24\" width=\"340\" height=\"96\" rx=\"16\" fill=\"#faf5ff\" stroke=\"#7c3aed\" />\n    <text x=\"370.0\" y=\"72.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#4c1d95\">下視丘</text>\n  </g>\n  <path d=\"M 370 124 L 370 238\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\" />\n  <g class=\"mech-box\" data-box=\"2\">\n    <rect class=\"card\" x=\"200\" y=\"246\" width=\"340\" height=\"96\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\" />\n    <text x=\"370.0\" y=\"294.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">腦下垂體</text>\n  </g>\n  <path d=\"M 370 346 L 370 468\" fill=\"none\" stroke=\"#475569\" stroke-width=\"5\" stroke-linecap=\"round\" marker-end=\"url(#arr-slate)\" />\n  <g class=\"mech-box\" data-box=\"3\">\n    <rect class=\"card\" x=\"200\" y=\"476\" width=\"340\" height=\"96\" rx=\"16\" fill=\"#f0fdf4\" stroke=\"#16a34a\" />\n    <text x=\"370.0\" y=\"524.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#14532d\">周邊腺體</text>\n  </g>\n  <path d=\"M 196 294 L 110 294 L 110 72 L 190 72\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray=\"14 10\" marker-end=\"url(#arr-blue)\" />\n  <g class=\"mech-box\" data-box=\"4\">\n    <rect class=\"card\" x=\"14\" y=\"146\" width=\"178\" height=\"82\" rx=\"16\" fill=\"#eff6ff\" stroke=\"#0284c7\" />\n    <text x=\"103.0\" y=\"187.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#0c4a6e\">短路徑</text>\n  </g>\n  <path d=\"M 544 524 L 690 524 L 690 72 L 550 72\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray=\"14 10\" marker-end=\"url(#arr-or)\" />\n  <path d=\"M 690 294 L 550 294\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray=\"14 10\" marker-end=\"url(#arr-or)\" />\n  <g class=\"mech-box\" data-box=\"5\">\n    <rect class=\"card\" x=\"600\" y=\"366\" width=\"186\" height=\"82\" rx=\"16\" fill=\"#fff7ed\" stroke=\"#ea580c\" />\n    <text x=\"693.0\" y=\"407.0\" text-anchor=\"middle\" dominant-baseline=\"central\" data-diagram-text=\"\" font-family=\"system-ui,-apple-system,'PingFang TC','Noto Sans TC','Noto Sans CJK TC',sans-serif\" font-size=\"32\" font-weight=\"700\" fill=\"#7c2d12\">長路徑</text>\n  </g>\n</svg>"};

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
  "figures/hormone-basics-01.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hormone-basics-02.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hormone-basics-03.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hormone-basics-04.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hormone-basics-05.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hormone-basics-06.svg": {
    "source": "Antigravity 內分泌教案包｜原創純向量教學示意圖（教案用途）",
    "license": "教案包教學用",
    "modified": "依教案包改版重繪純向量機制方框與箭頭流程 SVG，名稱與方向直接標示於圖上。"
  },
  "figures/hormone-basics-06b.svg": {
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
